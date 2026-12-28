import { IconChevronDown, IconClose, IconCopy, IconRefresh } from './icons.tsx'
import {
  IconBrandTomato,
  IconCalendar,
  IconClearX,
  IconEye,
  IconEyeOff,
  IconGitPullRequest,
  IconKanban,
  IconSearch,
  IconSliders,
  IconTomatoBadge,
  IconUsers,
} from './apple-icons.tsx'
import { typeTone } from './item-type-colors.ts'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import type {} from '@deepseek-ai/dsh-api-session-controller/client'
import type { WorkspaceView } from '@deepseek-ai/dsh-api-workspace-controller/client'
import type {} from '@deepseek-ai/dsh-api-workspace-controller/client'
import type {} from '@deepseek-ai/dsh-client-ui-layout/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-ui-sidebar/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import {
  Button, Menu, Modal, Toast, writeClipboard,
} from '@deepseek-ai/dsh-client-ui-primitives'
import type { MenuEntry } from '@deepseek-ai/dsh-client-ui-primitives'
import type { PropsRuntime } from '@deepseek-ai/dsh-client-ui-slots'
import type { SessionId } from '@deepseek-ai/dsh-session/types'
import { TomatoLinkButton } from './TomatoLinkButton.tsx'
import css from './tomato-board.module.css'
import { PrAssistant } from './PrAssistant.tsx'
import type { PrAntigravityAction } from './PrAssistant.tsx'
import { TeamManagement } from './TeamManagement.tsx'
import { Worktime } from './Worktime.tsx'
import { AssigneePicker } from './AssigneePicker.tsx'
import { worktimeText } from './worktime-locale.ts'
import { Tag } from './Tag'
import { readBoardCache, writeBoardCache } from './board-cache.ts'

export interface TomatoItem {
  itemKey: string
  title: string
  status: string
  itemType: string
  workspace: string
  workspaceKey: string
  workspaceName: string
  creator: string
  createdAt: string
  assignees: string[]
  priority: string
  tomatoUrl: string
}

interface FilterDirectory {
  users: Array<{ username: string; name: string }>
  workspaces: Array<{ key: string; name: string }>
}

interface LaneOrder {
  head: string | null
  next: Record<string, string | null>
}

interface TomatoTransition {
  transition: string
  targetStatus: string
  disabled: boolean
  disabledReason?: string
}

interface TomatoTransitionState {
  currentStatus: string
  tomatoUrl: string
  transitions: TomatoTransition[]
}

interface BoardState {
  open: boolean
  loading: boolean
  // 本次打开期间已成功加载过一次的标记：空列表也算加载完成，
  // 用来区分「还没加载」和「加载了但结果为空」。
  loaded: boolean
  items: TomatoItem[]
  error: string | null
  successMessage: string | null
  selectedItem: TomatoItem | null
  truncated: boolean
  assignee: string
  showingCache: boolean
}

const initialCache = readBoardCache('currentUser()')
let state: BoardState = { open: false, loading: false, loaded: false, items: initialCache?.items ?? [], error: null, successMessage: null, selectedItem: null,
  truncated: initialCache?.truncated ?? false, assignee: 'currentUser()', showingCache: initialCache !== null }
let refreshSequence = 0
let refreshController: AbortController | null = null
const listeners = new Set<() => void>()
const emit = (patch: Partial<BoardState>) => {
  state = { ...state, ...patch }
  for (const listener of listeners) listener()
}
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
const snapshot = () => state

// 真实番茄事项 itemKey 形如 `Gitee-Test-2026-737`、`Proxima-1116`：字母前缀（可含连字符分段）+ 数字结尾。
// 只匹配该格式可避免把任意 `[xxx]` 开头的普通对话标题（如 `[分析]`、`[每日复盘]`）误判为番茄事项，
// 进而错误地在对话头上渲染出状态流转按钮并触发无意义的 CLI 调用。
const TOMATO_ITEM_KEY_PATTERN = /^\[([A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*-\d+)\]/u

const TOMATO_STATUS_ORDER = [
  '新建', 'Bugfix', '修复中', '开发中', '待测试', '测试中', '测试通过', '已完成',
  '已取消', '延期解决', '测试完成', '待开发', '不修复', '已挂起',
]
const TOMATO_FILTER_BLACKLIST_KEY = 'taskboard.tomatoFilterBlacklist.v1'
const TOMATO_SEARCH_KEY = 'taskboard.tomatoSearch.v1'
const TOMATO_SESSION_LINKS_KEY = 'taskboard.tomatoSessionLinks.v1'
const TOMATO_MUTED_ITEMS_KEY = 'taskboard.tomatoMutedItems.v1'
const TOMATO_LANE_ORDER_KEY = 'taskboard.tomatoLaneOrder.v1'

function readLaneOrder(): LaneOrder {
  try {
    const value = JSON.parse(window.localStorage.getItem(TOMATO_LANE_ORDER_KEY) ?? '{}')
    return {
      head: typeof value?.head === 'string' ? value.head : null,
      next: value?.next && typeof value.next === 'object' ? value.next as Record<string, string | null> : {},
    }
  } catch {
    return { head: null, next: {} }
  }
}

function laneOrderValues(order: LaneOrder): string[] {
  const values: string[] = []
  const seen = new Set<string>()
  let current = order.head
  while (current && !seen.has(current) && values.length < 1000) {
    values.push(current)
    seen.add(current)
    current = order.next[current] ?? null
  }
  return values
}

function createLaneOrder(values: string[]): LaneOrder {
  const next: Record<string, string | null> = {}
  values.forEach((value, index) => { next[value] = values[index + 1] ?? null })
  return { head: values[0] ?? null, next }
}

function applyLaneOrder(statuses: string[], order: LaneOrder): string[] {
  const available = new Set(statuses)
  const tracked = laneOrderValues(order).filter(status => available.has(status))
  const trackedSet = new Set(tracked)
  return [...tracked, ...statuses.filter(status => !trackedSet.has(status))]
}

function readSessionLinks(): Record<string, string> {
  try {
    const value = JSON.parse(window.localStorage.getItem(TOMATO_SESSION_LINKS_KEY) ?? '{}')
    return value && typeof value === 'object' ? value as Record<string, string> : {}
  } catch {
    return {}
  }
}

function linkedSessionId(itemKey: string): SessionId | '' {
  const value = readSessionLinks()[itemKey]
  return typeof value === 'string' && value ? value as SessionId : ''
}

function saveSessionLink(itemKey: string, sessionId: SessionId) {
  const links = readSessionLinks()
  links[itemKey] = sessionId
  window.localStorage.setItem(TOMATO_SESSION_LINKS_KEY, JSON.stringify(links))
}

function readFilterBlacklist(): { types: Set<string>; statuses: Set<string>; workspaces: Set<string> } {
  try {
    const value = JSON.parse(window.localStorage.getItem(TOMATO_FILTER_BLACKLIST_KEY) ?? '{}')
    return {
      types: new Set(Array.isArray(value?.types) ? value.types.filter((item: unknown): item is string => typeof item === 'string') : []),
      statuses: new Set(Array.isArray(value?.statuses) ? value.statuses.filter((item: unknown): item is string => typeof item === 'string') : []),
      workspaces: new Set(Array.isArray(value?.workspaces) ? value.workspaces.filter((item: unknown): item is string => typeof item === 'string') : []),
    }
  } catch {
    return { types: new Set(), statuses: new Set(), workspaces: new Set() }
  }
}

function readMutedItems(): Set<string> {
  try {
    const value = JSON.parse(window.localStorage.getItem(TOMATO_MUTED_ITEMS_KEY) ?? '[]')
    return new Set(Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [])
  } catch {
    return new Set()
  }
}

function readSearch(): string {
  try {
    return window.localStorage.getItem(TOMATO_SEARCH_KEY) ?? ''
  } catch {
    return ''
  }
}

function saveSearch(value: string) {
  try {
    if (value) window.localStorage.setItem(TOMATO_SEARCH_KEY, value)
    else window.localStorage.removeItem(TOMATO_SEARCH_KEY)
  } catch {
    // localStorage may be unavailable in restricted browser contexts; the in-memory search still works.
  }
}

async function refresh(assignee = 'currentUser()') {
  const sequence = ++refreshSequence
  refreshController?.abort()
  const controller = new AbortController()
  refreshController = controller
  const cached = readBoardCache(assignee)
  const changedOwner = state.assignee !== assignee
  emit({ loading: true, error: null, successMessage: null, assignee, selectedItem: null,
    showingCache: changedOwner ? cached !== null : state.items.length > 0 || cached !== null,
    ...(changedOwner || !state.items.length ? { items: cached?.items ?? [], truncated: cached?.truncated ?? false, showingCache: cached !== null } : {}),
  })
  try {
    const query = new URLSearchParams({ assignee })
    const response = await fetch(`/api/tomato-board/items?${query}`, { signal: controller.signal, headers: { accept: 'application/json' } })
    const body = await response.json() as { items?: TomatoItem[]; truncated?: boolean; error?: string }
    if (!response.ok) throw new Error(body.error || `请求失败 (${response.status})`)
    if (sequence !== refreshSequence || controller.signal.aborted) return
    if (!Array.isArray(body.items)) throw new Error('番茄事项返回格式异常')
    writeBoardCache(assignee, { items: body.items, truncated: body.truncated === true })
    emit({ items: body.items, truncated: body.truncated === true, loaded: true, showingCache: false, successMessage: `已刷新 ${body.items.length} 条事项` })
  } catch (error) {
    if (sequence === refreshSequence && !controller.signal.aborted) emit({ error: error instanceof Error ? error.message : '番茄事项读取失败' })
  } finally {
    if (sequence === refreshSequence) { emit({ loading: false }); refreshController = null }
  }
}

function dismissSuccessMessage() {
  emit({ successMessage: null })
}

function closeWorkbench(ctx: Context) {
  refreshSequence += 1
  refreshController?.abort(); refreshController = null
  // 关闭时清掉 loaded 和 error：下次打开工作台会重新拉取一次最新数据。
  emit({ open: false, loading: false, selectedItem: null, loaded: false, error: null, successMessage: null })
  ctx.layout.selectPanel(null)
}

function TomatoBoardSidebarIcon({ size = 18 }: Partial<PropsRuntime<'sidebar.panellist'>>) {
  return <IconTomatoBadge size={size} />
}

function TomatoBoardTopbarAction({ openWorkbench }: { openWorkbench: () => void }) {
  return (
    <button className={css.topbarAction} type="button" title="打开番茄工作台" onClick={openWorkbench}>
      <span className={css.tomatoIcon} aria-hidden="true">T</span>
      <span>番茄工作台</span>
    </button>
  )
}

function CreateConversationDialog({ ctx, item }: { ctx: Context; item: TomatoItem }) {
  const [workspaceId, setWorkspaceId] = useState('')
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const workspaces = useSyncExternalStore(
    listener => ctx.workspaces.list.subscribe(listener),
    () => ctx.workspaces.list.getSnapshot(),
    () => ctx.workspaces.list.getSnapshot(),
  )
  const selectedWorkspace = workspaces.items.find(workspace => workspace.workspaceId === workspaceId)

  async function createConversation() {
    if (!selectedWorkspace || creating) return
    setCreating(true)
    setError(null)
    try {
      const createdSessionId = await ctx.sessions.create({ workspaceId: selectedWorkspace.workspaceId })
      const session = ctx.sessions.binding(createdSessionId)?.session
      if (!session) throw new Error('新建对话未能在 Harness 中加载')
      const title = `[${item.itemKey}] ${item.title}`
      const renamed = await session.rename(title)
      if (!renamed.ok) throw new Error(`对话标题设置失败：${renamed.error.message}`)
      const prompt = [
        `请处理番茄事项 ${item.itemKey}。`,
        `标题：${item.title}`,
        `类型：${item.itemType || '未设置'}`,
        `状态：${item.status || '未设置'}`,
        `优先级：${item.priority || '未设置'}`,
      ].join('\n')
      const prompted = await session.prompt([{ type: 'text', text: prompt }], 'queue')
      if (!prompted.ok) throw new Error(`事项上下文写入失败：${prompted.error.message}`)
      saveSessionLink(item.itemKey, createdSessionId)
      ctx.sessions.open(createdSessionId)
      closeWorkbench(ctx)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Harness 对话创建失败')
    } finally {
      setCreating(false)
    }
  }

  return (
    <Modal
      open
      onClose={() => emit({ selectedItem: null })}
      title="选择处理该事项的仓库"
      closeLabel="关闭"
      description={item.title}
      className={css.createDialog!}
      footer={(
        <>
          <Button variant="ghost" onClick={() => emit({ selectedItem: null })}>取消</Button>
          <Button variant="primary" disabled={!selectedWorkspace || creating} onClick={() => void createConversation()}>
            {creating ? '正在创建…' : '创建并进入对话'}
          </Button>
        </>
      )}
    >
      <div className={css.dialogBody}>
        <span>{item.itemKey}</span>
        {error ? <div className={css.error} role="alert">{error}</div> : null}
        <Menu
          open={workspaceMenuOpen}
          portal
          items={workspaces.items.map((workspace: WorkspaceView) => ({
            id: workspace.workspaceId,
            label: workspace.title,
          }))}
          selectedId={workspaceId || undefined}
          onSelect={id => {
            setWorkspaceId(id)
            setWorkspaceMenuOpen(false)
          }}
          onClose={() => setWorkspaceMenuOpen(false)}
          anchor={(
            <Button
              className={css.workspaceTrigger}
              variant="outline"
              aria-haspopup="menu"
              aria-expanded={workspaceMenuOpen}
              onClick={() => setWorkspaceMenuOpen(open => !open)}
            >
              <span>{selectedWorkspace?.title ?? '选择 Harness 项目…'}</span>
              <span aria-hidden="true">⌄</span>
            </Button>
          )}
        />
        {selectedWorkspace ? <code>{selectedWorkspace.path}</code> : null}
      </div>
    </Modal>
  )
}

export type TomatoBoardTab = 'board' | 'worktime' | 'pr' | 'team'

export interface TomatoBoardExternalControl {
  tab?: TomatoBoardTab
  assignee?: string
  search?: string
  refresh?: boolean
  seq: number
}

function displayCreatorName(raw: string): string {
  const trimmed = raw.trim()
  const match = /^(.+?)\([^)]+\)$/u.exec(trimmed)
  return match ? match[1]!.trim() : trimmed
}

function statusDotColor(status: string): string {
  if (/已完成|测试通过|测试完成|已关闭|已上线/u.test(status)) return '#34c759'
  if (/开发中|修复中|Bugfix|进行中/u.test(status)) return '#ff9500'
  if (/待测试|测试中|核对/u.test(status)) return '#5856d6'
  if (/新建|待开发|待处理/u.test(status)) return '#007aff'
  return '#8e8e93'
}

function priorityTone(label: string): string | undefined {
  if (label === 'P0') return '#ff3b30'
  if (label === 'P1') return '#ff9500'
  if (label === 'P2') return '#007aff'
  return undefined
}

const TAB_META: Record<TomatoBoardTab, { label: string; subtitle: string }> = {
  board: { label: '事项看板', subtitle: '按状态泳道管理事项与对话联动' },
  worktime: { label: worktimeText.title, subtitle: '需求排期、工时分配与每周报工' },
  pr: { label: 'PR 助手', subtitle: '多仓库评审、升级文档与冲突处理' },
  team: { label: '团队管理', subtitle: '迭代故事点与 Task 人天分布' },
}

export function TomatoBoardPanel({
  ctx,
  hostMode = 'harness',
  initialTab = 'board',
  externalControl,
  onItemSelect,
  onManageWorkspaces,
  onPrAntigravityAction,
}: {
  ctx: Context
  hostMode?: 'harness' | 'antigravity'
  initialTab?: TomatoBoardTab
  externalControl?: TomatoBoardExternalControl
  onItemSelect?: (item: TomatoItem) => void
  onManageWorkspaces?: () => void
  onPrAntigravityAction?: (action: PrAntigravityAction) => void
}) {
  const isAntigravity = hostMode === 'antigravity'
  const board = useSyncExternalStore(subscribe, snapshot, snapshot)
  const workbenchRef = useRef<HTMLElement>(null)
  const filterMenuRef = useRef<HTMLDetailsElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const [page, setPage] = useState<TomatoBoardTab>(initialTab)
  const [visitedTabs, setVisitedTabs] = useState({
    pr: initialTab === 'pr',
    team: initialTab === 'team',
    worktime: initialTab === 'worktime',
  })
  const [teamToolbar, setTeamToolbar] = useState<React.ReactNode>(null)
  const [search, setSearch] = useState(readSearch)
  const [blacklist, setBlacklist] = useState(readFilterBlacklist)
  const [mutedItems, setMutedItems] = useState(readMutedItems)
  const [copyNotice, setCopyNotice] = useState<{ id: number; text: string } | null>(null)
  const [selectedAssignee, setSelectedAssignee] = useState(() => state.assignee)
  const [filterDirectory, setFilterDirectory] = useState<FilterDirectory>({ users: [], workspaces: [] })
  const [directoryVersion, setDirectoryVersion] = useState(0)
  const [laneOrder, setLaneOrder] = useState(readLaneOrder)
  const [draggedLane, setDraggedLane] = useState<string | null>(null)
  const [dropLane, setDropLane] = useState<{ status: string; after: boolean } | null>(null)
  const laneElements = useRef(new Map<string, HTMLElement>())
  const previousLanePositions = useRef(new Map<string, DOMRect>())
  const sessions = useSyncExternalStore(
    listener => ctx.sessions.list.subscribe(listener),
    () => ctx.sessions.list.getSnapshot(),
    () => ctx.sessions.list.getSnapshot(),
  )
  const lastControlSeq = useRef(0)

  useEffect(() => {
    emit({ open: true, loaded: false, error: null })
    return () => {
      refreshSequence += 1
      refreshController?.abort(); refreshController = null
      emit({ open: false, loading: false, selectedItem: null, loaded: false, error: null, successMessage: null })
    }
  }, [])

  useEffect(() => {
    if (!externalControl || externalControl.seq === lastControlSeq.current) return
    lastControlSeq.current = externalControl.seq
    if (externalControl.tab) {
      const nextTab = externalControl.tab
      setPage(nextTab)
      if (nextTab !== 'board') {
        setVisitedTabs(current => ({ ...current, [nextTab]: true }))
      }
    }
    if (typeof externalControl.search === 'string') {
      setSearch(externalControl.search)
      saveSearch(externalControl.search)
    }
    if (externalControl.assignee) {
      const nextAssignee = externalControl.assignee
      setSelectedAssignee(nextAssignee)
      void refresh(nextAssignee)
    } else if (externalControl.refresh) {
      void refresh(selectedAssignee)
    }
  }, [externalControl, selectedAssignee])

  useEffect(() => {
    // 用 loaded 而不是 items.length 判断：成功返回空列表时也算加载完成，
    // 否则 loading 变回 false 会再次命中本 effect，形成无限请求循环。
    if (board.open && !board.loaded && !board.loading && !board.error) void refresh(selectedAssignee)
  }, [board.error, board.loaded, board.loading, board.open, selectedAssignee])
  useEffect(() => {
    if (!board.open) return
    void fetch('/api/tomato-board/filters', { headers: { accept: 'application/json' } })
      .then(response => response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`)))
      .then(value => setFilterDirectory(value as FilterDirectory))
      .catch(() => {})
  }, [board.open, directoryVersion])
  useEffect(() => {
    if (isAntigravity) return
    // Selection changes cover new sessions and navigation from other entry points.
    // Metadata updates (streaming, titles, unread status) must not dismiss the board.
    let currentSession = ctx.sessions.list.getSnapshot().current
    const unsubscribe = ctx.sessions.list.subscribe(() => {
      const nextSession = ctx.sessions.list.getSnapshot().current
      if (nextSession === currentSession) return
      currentSession = nextSession
      closeWorkbench(ctx)
    })
    const closeOnSessionClick = (event: MouseEvent) => {
      if (event.button !== 0 || !(event.target instanceof Element)) return
      if (workbenchRef.current?.contains(event.target)) return
      if (event.target.closest('[role="dialog"], [role="menu"]')) return
      // Harness marks session rows (including search results) with aria-selected;
      // project rows only have aria-expanded. Clicking the already selected session
      // must also return to the conversation, even though its ID stays unchanged.
      const row = event.target.closest('[role="treeitem"][aria-selected]')
      if (!row) return
      const control = event.target.closest('button, a, input, select, textarea, [role="button"]')
      if (control && control !== row) return
      closeWorkbench(ctx)
    }
    // Bubble after the row's navigation handler; menus can stop propagation and
    // dragging a row never counts as a navigation click.
    document.addEventListener('click', closeOnSessionClick)
    return () => {
      unsubscribe()
      document.removeEventListener('click', closeOnSessionClick)
    }
  }, [isAntigravity])
  useEffect(() => {
    const closeFilterMenu = (event: PointerEvent) => {
      const menu = filterMenuRef.current
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false
    }
    const closeFilterMenuOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && filterMenuRef.current?.open) filterMenuRef.current.open = false
    }
    document.addEventListener('pointerdown', closeFilterMenu, true)
    document.addEventListener('keydown', closeFilterMenuOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeFilterMenu, true)
      document.removeEventListener('keydown', closeFilterMenuOnEscape)
    }
  }, [])
  useLayoutEffect(() => {
    const previous = previousLanePositions.current
    if (previous.size === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      previous.clear()
      return
    }
    for (const [status, element] of laneElements.current) {
      const before = previous.get(status)
      if (!before) continue
      const after = element.getBoundingClientRect()
      const deltaX = before.left - after.left
      const deltaY = before.top - after.top
      if (deltaX || deltaY) {
        element.animate(
          [{ transform: `translate(${deltaX}px, ${deltaY}px)` }, { transform: 'translate(0, 0)' }],
          { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' },
        )
      }
    }
    previous.clear()
  }, [laneOrder])

  function openItem(item: TomatoItem) {
    if (onItemSelect) {
      onItemSelect(item)
      return
    }
    const stored = linkedSessionId(item.itemKey)
    const titlePrefix = `[${item.itemKey}]`
    // 只有至少跑过一轮对话的会话才算「已关联」：blank 会话（创建后没跑起来、
    // 流程失败留下的空壳等）不拦截点击，让它走选项目的新建流程。
    const hasConversation = (id: SessionId) => sessions.byId[id]?.blank === false
    const discovered = sessions.ids.find(id => {
      const summary = sessions.byId[id]
      const matched = summary?.title?.startsWith(titlePrefix) === true || summary?.displayTitle?.startsWith(titlePrefix) === true
      return matched && hasConversation(id)
    })
    const associated = stored && hasConversation(stored) ? stored : discovered
    if (associated) {
      saveSessionLink(item.itemKey, associated)
      ctx.sessions.open(associated)
      closeWorkbench(ctx)
      return
    }
    emit({ selectedItem: item })
  }

  const normalizedSearch = search.trim().toLowerCase()
  const filteredItems = board.items.filter(item => (
    !blacklist.types.has(item.itemType)
    && !blacklist.statuses.has(item.status)
    && !blacklist.workspaces.has(item.workspaceKey)
    && !blacklist.workspaces.has(item.workspaceName)
    && (!normalizedSearch || [
      item.itemKey, item.title, item.itemType, item.status, item.workspaceKey, item.workspaceName, item.creator, item.assignees.join(' '), item.priority,
    ].join(' ').toLowerCase().includes(normalizedSearch))
  ))
  const typeOptions = [...new Set(board.items.map(item => item.itemType).filter(Boolean))].sort((left, right) => left.localeCompare(right))
  const statusOptions = applyLaneOrder([...new Set([
    ...TOMATO_STATUS_ORDER,
    ...board.items.map(item => item.status).filter(status => !TOMATO_STATUS_ORDER.includes(status)),
  ])], laneOrder)
  // Workspace options derive purely from the current assignee's items (the
  // board query is already assignee-scoped server-side), so the count is
  // however many workspaces that assignee actually spans — never the logged-in
  // account's full directory. The item filter checks key AND name so both
  // identity forms hide correctly.
  const workspaceOptions = (() => {
    const entries = new Map<string, { value: string; label: string }>()
    for (const item of board.items) {
      const value = item.workspaceKey || item.workspaceName || item.workspace
      if (!value) continue
      const label = item.workspaceName && item.workspaceKey && item.workspaceName !== item.workspaceKey ? `${item.workspaceName} (${item.workspaceKey})` : value
      if (!entries.has(value)) entries.set(value, { value, label })
    }
    return [...entries.values()]
  })()
  const defaultStatuses = [...new Set([
    ...TOMATO_STATUS_ORDER.filter(status => filteredItems.some(item => item.status === status)),
    ...filteredItems.map(item => item.status).filter(status => !TOMATO_STATUS_ORDER.includes(status)),
  ])]
  const statuses = applyLaneOrder(defaultStatuses, laneOrder)

  const persistBlacklist = (next: typeof blacklist) => {
    window.localStorage.setItem(TOMATO_FILTER_BLACKLIST_KEY, JSON.stringify({
      types: [...next.types],
      statuses: [...next.statuses],
      workspaces: [...next.workspaces],
    }))
    return next
  }
  const toggleBlacklist = (kind: 'types' | 'statuses' | 'workspaces', value: string) => setBlacklist(current => {
    const nextValues = new Set(current[kind])
    if (nextValues.has(value)) nextValues.delete(value)
    else nextValues.add(value)
    return persistBlacklist({ ...current, [kind]: nextValues })
  })
  const setWorkspaceFilterAll = (visible: boolean) => setBlacklist(current => persistBlacklist({
    ...current,
    workspaces: visible ? new Set<string>() : new Set(workspaceOptions.map(option => option.value)),
  }))

  const toggleMutedItem = (itemKey: string) => setMutedItems(current => {
    const next = new Set(current)
    if (next.has(itemKey)) next.delete(itemKey)
    else next.add(itemKey)
    window.localStorage.setItem(TOMATO_MUTED_ITEMS_KEY, JSON.stringify([...next]))
    return next
  })

  const moveLane = (dragged: string, target: string, after: boolean) => {
    if (dragged === target) return
    previousLanePositions.current = new Map([...laneElements.current].map(([status, element]) => [status, element.getBoundingClientRect()]))
    setLaneOrder(current => {
      const visible = applyLaneOrder(defaultStatuses, current).filter(status => status !== dragged)
      const targetIndex = visible.indexOf(target)
      visible.splice(targetIndex + (after ? 1 : 0), 0, dragged)
      const previousTracked = laneOrderValues(current)
      const trackedSet = new Set([...previousTracked, dragged, target])
      const hiddenTracked = previousTracked.filter(status => !visible.includes(status))
      const next = createLaneOrder([...visible.filter(status => trackedSet.has(status)), ...hiddenTracked])
      window.localStorage.setItem(TOMATO_LANE_ORDER_KEY, JSON.stringify(next))
      return next
    })
  }

  useEffect(() => {
    if (!board.open && !isAntigravity) return
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        if (page === 'board') {
          event.preventDefault()
          searchInputRef.current?.focus()
          searchInputRef.current?.select()
        }
      }
    }
    window.addEventListener('keydown', onShortcut)
    return () => window.removeEventListener('keydown', onShortcut)
  }, [board.open, isAntigravity, page])
  return (() => {
    const activeFilterCount =
      (blacklist.types.size > 0 ? 1 : 0)
      + (blacklist.statuses.size > 0 ? 1 : 0)
      + (blacklist.workspaces.size > 0 ? 1 : 0)
      + (selectedAssignee !== 'currentUser()' ? 1 : 0)
    const hasAnyFilter = activeFilterCount > 0 || search.trim().length > 0
    const selectedAssigneeName = selectedAssignee === 'currentUser()'
      ? '我负责的'
      : filterDirectory.users.find(user => user.username === selectedAssignee)?.name ?? selectedAssignee
    const switchTab = (next: TomatoBoardTab) => {
      setPage(next)
      if (next !== 'board') setVisitedTabs(current => ({ ...current, [next]: true }))
    }
    const resetAllFilters = () => {
      setSearch('')
      saveSearch('')
      setBlacklist(persistBlacklist({ types: new Set(), statuses: new Set(), workspaces: new Set() }))
      if (selectedAssignee !== 'currentUser()') {
        setSelectedAssignee('currentUser()')
        void refresh('currentUser()')
      }
    }
    const navItems: Array<{ id: TomatoBoardTab; label: string; icon: React.ReactNode; badge?: number }> = [
      { id: 'board', label: '事项看板', icon: <IconKanban size={16} />, badge: filteredItems.length },
      { id: 'worktime', label: worktimeText.title, icon: <IconCalendar size={16} /> },
      { id: 'pr', label: 'PR 助手', icon: <IconGitPullRequest size={16} /> },
      { id: 'team', label: '团队管理', icon: <IconUsers size={16} /> },
    ]
    const tabSubtitle = page === 'board'
      ? `${filteredItems.length} 项 · ${statuses.length} 个状态列${selectedAssignee !== 'currentUser()' ? ` · ${selectedAssigneeName}` : ''}`
      : TAB_META[page].subtitle

    const boardControls = (
      <>
        <label className={css.searchField}>
          <IconSearch size={14} className={css.searchIcon} />
          <input
            ref={searchInputRef}
            type="search"
            value={search}
            onChange={event => { const value = event.target.value; setSearch(value); saveSearch(value) }}
            placeholder="搜索标题、编号或类型…"
            aria-label="搜索标题或 tag"
          />
          {search ? (
            <button
              type="button"
              className={css.searchClear}
              aria-label="清除搜索"
              onClick={() => { setSearch(''); saveSearch(''); searchInputRef.current?.focus() }}
            >
              <IconClearX size={12} />
            </button>
          ) : (
            <kbd className={css.kbd}>⌘K</kbd>
          )}
        </label>
        <details ref={filterMenuRef} className={css.filterMenu}>
          <summary
            className={activeFilterCount > 0 ? css.filterTriggerActive : undefined}
            aria-label="空间、负责人、类型和状态筛选"
            title="空间、负责人、类型和状态筛选"
          >
            <IconSliders size={14} />
            <span className={css.filterLabel}>筛选</span>
            {activeFilterCount > 0 && <b className={css.filterBadge}>{activeFilterCount}</b>}
          </summary>
          <div className={css.filterPopover}>
            <WorkspaceFilterRow options={workspaceOptions} hidden={blacklist.workspaces} onToggle={value => toggleBlacklist('workspaces', value)} onSetAll={setWorkspaceFilterAll} />
            <AssigneePicker users={filterDirectory.users} value={selectedAssignee} onChange={value => { setSelectedAssignee(value); void refresh(value) }} />
            <FilterRow label="类型" options={typeOptions} hidden={blacklist.types} onToggle={value => toggleBlacklist('types', value)} />
            <FilterRow label="状态" options={statusOptions} hidden={blacklist.statuses} onToggle={value => toggleBlacklist('statuses', value)} />
          </div>
        </details>
        <Button
          variant="toolbar"
          size="sm"
          className={css.headerIconButton}
          icon={<IconRefresh size={14} />}
          title="刷新番茄事项"
          aria-label="刷新番茄事项"
          disabled={board.loading}
          onClick={() => { void refresh(selectedAssignee); setDirectoryVersion(value => value + 1) }}
        />
      </>
    )

    const antigravityTopbarControls = (
      <>
        {page === 'team' && teamToolbar}
        {page === 'board' && boardControls}
      </>
    )

    const harnessHeaderControls = (
      <Button
        variant="toolbar"
        size="sm"
        className={css.headerIconButton}
        icon={<IconClose size={14} />}
        title="关闭番茄工作台"
        aria-label="关闭番茄工作台"
        onClick={() => closeWorkbench(ctx)}
      />
    )

    const contentArea = (
      <>
        {visitedTabs.pr && (
          <div className={css.tabPanel} hidden={page !== 'pr'}>
            <PrAssistant
              active={page === 'pr'}
              ctx={ctx}
              close={() => closeWorkbench(ctx)}
              hostMode={hostMode}
              {...(onManageWorkspaces ? { onManageWorkspaces } : {})}
              {...(onPrAntigravityAction ? { onAntigravityAction: onPrAntigravityAction } : {})}
            />
          </div>
        )}
        {visitedTabs.team && (
          <div className={`${css.tabPanel} ${!isAntigravity ? css.teamTabPanel : ''}`} hidden={page !== 'team'}>
            {!isAntigravity && teamToolbar ? (
              <div className={css.boardSubbar}>
                <span className={css.boardSubbarSummary}>{TAB_META.team.subtitle}</span>
                <div className={css.actions}>{teamToolbar}</div>
              </div>
            ) : null}
            <TeamManagement active={page === 'team'} toolbarTarget={setTeamToolbar} onOpenItem={openItem} />
          </div>
        )}
        {visitedTabs.worktime && <div className={css.tabPanel} hidden={page !== 'worktime'}><Worktime active={page === 'worktime'} key={selectedAssignee} assignee={selectedAssignee} users={filterDirectory.users} onAssigneeChange={value => { setSelectedAssignee(value); void refresh(value) }} onRefresh={() => { void refresh(selectedAssignee) }} /></div>}
        {page === 'board' ? (
          <>
            {!isAntigravity && (
              <div className={css.boardSubbar}>
                <span className={css.boardSubbarSummary}>{tabSubtitle}</span>
                <div className={css.actions}>{boardControls}</div>
              </div>
            )}
            {board.successMessage && <Toast
              text={board.successMessage}
              anchor={workbenchRef.current}
              holdMs={1500}
              onDone={dismissSuccessMessage}
            />}
            {copyNotice && <Toast key={copyNotice.id} text={copyNotice.text} anchor={workbenchRef.current} holdMs={1800} onDone={() => setCopyNotice(null)} />}
            {hasAnyFilter && (
              <div className={css.activeFilterBar} role="status">
                {selectedAssignee !== 'currentUser()' && (
                  <button type="button" className={css.activeChip} onClick={() => { setSelectedAssignee('currentUser()'); void refresh('currentUser()') }}>
                    负责人：{selectedAssigneeName} <IconClearX size={11} />
                  </button>
                )}
                {search.trim() && (
                  <button type="button" className={css.activeChip} onClick={() => { setSearch(''); saveSearch('') }}>
                    关键词：{search.trim()} <IconClearX size={11} />
                  </button>
                )}
                {blacklist.types.size > 0 && (
                  <button type="button" className={css.activeChip} onClick={() => setBlacklist(c => persistBlacklist({ ...c, types: new Set() }))}>
                    已隐藏类型 {blacklist.types.size} 项 <IconClearX size={11} />
                  </button>
                )}
                {blacklist.statuses.size > 0 && (
                  <button type="button" className={css.activeChip} onClick={() => setBlacklist(c => persistBlacklist({ ...c, statuses: new Set() }))}>
                    已隐藏状态 {blacklist.statuses.size} 项 <IconClearX size={11} />
                  </button>
                )}
                {blacklist.workspaces.size > 0 && (
                  <button type="button" className={css.activeChip} onClick={() => setWorkspaceFilterAll(true)}>
                    空间 {workspaceOptions.length - blacklist.workspaces.size}/{workspaceOptions.length} <IconClearX size={11} />
                  </button>
                )}
                <button type="button" className={css.resetFilterBtn} onClick={resetAllFilters}>重置全部</button>
              </div>
            )}
            {board.error && <div className={css.error} role="alert">{board.error}</div>}
            {board.showingCache && (
              <p className={css.notice} role="status">
                <span className={`${css.statusDot} ${board.loading ? css.statusDotPulse : css.statusDotWarn}`} />
                {board.loading ? '正在显示上次缓存，后台同步最新事项中…' : '当前显示上次缓存，刷新成功后会自动更新。'}
              </p>
            )}
            {board.loading && board.items.length === 0 && (
              <div className={css.emptyState} role="status">
                <div className={css.spinner} />
                <p>正在读取番茄事项…</p>
              </div>
            )}
            {board.truncated && <p className={css.notice} role="status">事项数量已达配置上限，当前仅展示前 {board.items.length} 条。</p>}
            <div className={css.board}>
              {statuses.map(status => {
                const items = filteredItems
                  .filter(item => item.status === status)
                  .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
                return (
                  <section
                    ref={element => { if (element) laneElements.current.set(status, element); else laneElements.current.delete(status) }}
                    className={`${css.lane} ${draggedLane === status ? css.laneDragging : ''} ${dropLane?.status === status ? (dropLane.after ? css.laneDropAfter : css.laneDropBefore) : ''}`}
                    key={status}
                    aria-labelledby={`tomato-lane-${status}`}
                    onDragOver={event => {
                      if (!draggedLane || draggedLane === status) return
                      event.preventDefault()
                      const bounds = event.currentTarget.getBoundingClientRect()
                      setDropLane({ status, after: event.clientX >= bounds.left + bounds.width / 2 })
                    }}
                    onDrop={event => {
                      event.preventDefault()
                      if (draggedLane && dropLane?.status === status) moveLane(draggedLane, status, dropLane.after)
                      setDraggedLane(null)
                      setDropLane(null)
                    }}
                  >
                    <header
                      className={css.laneHeader}
                      draggable
                      title="拖拽调整泳道顺序"
                      onDragStart={event => {
                        event.dataTransfer.effectAllowed = 'move'
                        event.dataTransfer.setData('text/plain', status)
                        const lane = event.currentTarget.parentElement
                        if (lane) {
                          const bounds = lane.getBoundingClientRect()
                          event.dataTransfer.setDragImage(
                            lane,
                            Math.min(Math.max(event.clientX - bounds.left, 0), bounds.width),
                            Math.min(Math.max(event.clientY - bounds.top, 0), bounds.height),
                          )
                        }
                        setDraggedLane(status)
                      }}
                      onDragEnd={() => { setDraggedLane(null); setDropLane(null) }}
                    >
                      <div className={css.laneTitleWrap}>
                        <span className={css.laneStatusDot} style={{ background: statusDotColor(status) }} />
                        <h2 id={`tomato-lane-${status}`}>{status}</h2>
                      </div>
                      <span className={css.laneCount}>{items.length}</span>
                    </header>
                    <div className={css.cards}>
                      {items.map(item => {
                        const isMuted = mutedItems.has(item.itemKey)
                        const prio = priorityLabel(item.priority)
                        const prioColor = priorityTone(prio)
                        const creatorName = item.creator ? displayCreatorName(item.creator) : ''
                        return (
                          <article
                            className={`${css.card} ${isMuted ? css.cardMuted : ''}`}
                            key={item.itemKey}
                            tabIndex={0}
                            role="button"
                            onMouseDown={event => {
                              // Keep keyboard focus rings intact without leaving a stuck outline after click.
                              if (event.button === 0) event.preventDefault()
                            }}
                            onClick={() => openItem(item)}
                            onKeyDown={event => {
                              if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault()
                                openItem(item)
                              }
                            }}
                          >
                            <div className={css.cardTopline}>
                              <div className={css.cardIdentity}>
                                <span className={css.key}>{item.itemKey}</span>
                                <Button className={css.copyButton} variant="ghost" size="sm" title="复制事项编号" aria-label={`复制事项编号 ${item.itemKey}`}
                                  onClick={async event => {
                                    event.stopPropagation()
                                    const copied = await writeClipboard(item.itemKey)
                                    dismissSuccessMessage()
                                    setCopyNotice(current => ({ id: (current?.id ?? 0) + 1, text: copied ? `已复制 ${item.itemKey}` : '复制失败，请手动复制事项编号' }))
                                  }}
                                  onKeyDown={event => event.stopPropagation()}>
                                  <IconCopy size={13} />
                                </Button>
                              </div>
                              <div className={css.cardButtons}>
                                <Button
                                  className={css.muteButton}
                                  variant="ghost"
                                  size="sm"
                                  title={isMuted ? '取消置灰' : '置灰标记'}
                                  aria-label={isMuted ? `取消置灰 ${item.itemKey}` : `置灰 ${item.itemKey}`}
                                  aria-pressed={isMuted}
                                  onClick={event => {
                                    event.stopPropagation()
                                    toggleMutedItem(item.itemKey)
                                  }}
                                  onKeyDown={event => event.stopPropagation()}
                                >
                                  {isMuted ? <IconEye size={13} /> : <IconEyeOff size={13} />}
                                </Button>
                                <TomatoLinkButton itemKey={item.itemKey} tomatoUrl={item.tomatoUrl} />
                              </div>
                            </div>
                            <strong className={css.cardTitle}>{item.title}</strong>
                            <div className={css.cardFooter}>
                              <div className={css.cardMeta}>
                                <Tag tone={typeTone(item.itemType)}>{item.itemType}</Tag>
                                {item.priority && <Tag tone={prioColor} title="优先级">{prio}</Tag>}
                                {(item.workspaceName || item.workspaceKey) && <Tag title="空间">{item.workspaceName && item.workspaceKey && item.workspaceName !== item.workspaceKey ? item.workspaceName : item.workspaceKey || item.workspaceName}</Tag>}
                              </div>
                              {creatorName && (
                                <span className={css.cardCreator} title={item.creator}>
                                  <i className={css.creatorDot} aria-hidden="true">{creatorName.slice(0, 1)}</i>
                                  <span>{creatorName}</span>
                                </span>
                              )}
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </section>
                )
              })}
              {!board.loading && !board.error && statuses.length === 0 && (
                <div className={css.emptyState}>
                  <IconKanban size={28} />
                  <p>当前没有可显示的番茄事项</p>
                  {hasAnyFilter && <button type="button" className={css.resetFilterBtn} onClick={resetAllFilters}>重置筛选条件</button>}
                </div>
              )}
            </div>
          </>
        ) : null}
        {board.selectedItem ? <CreateConversationDialog ctx={ctx} item={board.selectedItem} /> : null}
      </>
    )

    if (isAntigravity) {
      return (
        <section ref={workbenchRef} className={`${css.workbench} ${css.shell}`} aria-label="Tomato Studio">
          <aside className={css.sidebar}>
            <div className={css.brand}>
              <div className={css.brandMark}><IconBrandTomato size={20} /></div>
              <div className={css.brandText}>
                <div className={css.brandTitle}>Tomato Studio</div>
                <div className={css.brandSub}>Gitee Team · 番茄</div>
              </div>
            </div>
            <nav className={css.navList} aria-label="Tomato Studio 导航">
              {navItems.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={`${css.navItem} ${page === item.id ? css.navItemActive : ''}`}
                  aria-current={page === item.id ? 'page' : undefined}
                  onClick={() => switchTab(item.id)}
                >
                  <span className={css.navIcon}>{item.icon}</span>
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className={css.navBadge}>{item.badge}</span>
                  )}
                </button>
              ))}
            </nav>
            <div className={css.sidebarFooter}>
              <div className={css.footerRow}>
                <span>
                  <span className={`${css.statusDot} ${board.loading || board.showingCache ? css.statusDotWarn : ''}`} />
                  {board.loading ? '同步中…' : board.showingCache ? '缓存视图' : '已连接番茄'}
                </span>
                <kbd className={css.kbd}>⌘K</kbd>
              </div>
              <div className={css.footerAssignee} title={selectedAssigneeName}>
                {selectedAssigneeName}
              </div>
            </div>
          </aside>
          <div className={css.main}>
            <header className={css.topbar}>
              <div className={css.topbarTitleWrap}>
                <h1>{TAB_META[page].label}</h1>
                <p className={css.topbarSub}>{tabSubtitle}</p>
              </div>
              <div className={css.actions}>{antigravityTopbarControls}</div>
            </header>
            <nav className={css.compactNav} aria-label="Tomato Studio 页面">
              {navItems.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={`${css.compactTab} ${page === item.id ? css.compactTabActive : ''}`}
                  aria-current={page === item.id ? 'page' : undefined}
                  onClick={() => switchTab(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
            {contentArea}
          </div>
        </section>
      )
    }

    return (
      <section ref={workbenchRef} className={css.workbench} aria-label="番茄工作台">
        <header className={css.header}>
          <div className={css.headerBrand}>
            <div className={css.brandMarkSmall}><IconBrandTomato size={16} /></div>
            <h1>番茄工作台</h1>
          </div>
          <nav className={css.pageTabs} aria-label="番茄工作台页面">
            {navItems.map(item => (
              <button
                key={item.id}
                type="button"
                aria-current={page === item.id ? 'page' : undefined}
                onClick={() => switchTab(item.id)}
              >
                <span className={css.segIcon}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className={css.actions}>{harnessHeaderControls}</div>
        </header>
        {contentArea}
      </section>
    )
  })()
}

const PRIORITY_LABELS: Record<string, string> = {
  '69e65065-4b34-4109-bca9-0154e548554a': 'P0',
  '8f7912a5-9176-4a79-a269-2269ac42b5a2': 'P1',
  'ca8c3e43-3e7b-444d-8940-d0967d944921': 'P2',
  'ec31e4c1-b55b-479d-be97-86d5f7bf38ef': 'P2',
  '1a3e1092-7d70-42ee-ad38-0e8d953c4c23': 'P3',
  'faae52da-28c8-46fc-96dd-db9cdb28b557': 'P4',
}
const priorityLabel = (value: string) => PRIORITY_LABELS[value] ?? value


function FilterRow({ label, options, hidden, onToggle }: {
  label: string
  options: string[]
  hidden: ReadonlySet<string>
  onToggle: (value: string) => void
}) {
  return (
    <div className={css.filterRow}>
      <span>{label}</span>
      <div>
        {options.map(option => (
          <Tag
            key={option}
            interactive
            pressed={!hidden.has(option)}
            tone={label === '类型' ? typeTone(option) : undefined}
            onClick={() => onToggle(option)}
          >
            {option}
          </Tag>
        ))}
      </div>
    </div>
  )
}

const WORKSPACE_SELECT_ALL = 'workspace:select-all'
const WORKSPACE_SELECT_NONE = 'workspace:select-none'

/** Multi-select workspace dropdown composed on the shared Menu primitive. */
function WorkspaceFilterRow({ options, hidden, onToggle, onSetAll }: {
  options: Array<{ value: string; label: string }>
  hidden: ReadonlySet<string>
  onToggle: (value: string) => void
  onSetAll: (visible: boolean) => void
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const visibleValues = options.filter(option => !hidden.has(option.value)).map(option => option.value)
  const summary = options.length === 0
    ? '暂无空间'
    : hidden.size === 0
      ? `全部空间 · ${options.length}`
      : visibleValues.length === 0
        ? '未选择空间'
        : `已选空间 ${visibleValues.length} / ${options.length}`
  // First Esc closes this dropdown only; the host filter popover stays open.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.stopPropagation(); setOpen(false) }
    }
    const root = rootRef.current
    root?.addEventListener('keydown', onKey, true)
    return () => root?.removeEventListener('keydown', onKey, true)
  }, [open])
  const items: MenuEntry[] = options.map(option => ({ id: option.value, label: option.label }))
  const footer: MenuEntry[] = [
    { id: WORKSPACE_SELECT_ALL, label: '全部显示' },
    { id: WORKSPACE_SELECT_NONE, label: '全部隐藏' },
  ]
  return (
    <div className={css.filterRow} ref={rootRef}>
      <span>空间</span>
      <div className={css.workspaceSelect}>
        <Menu
          open={open}
          items={items}
          footer={footer}
          selectedIds={visibleValues}
          onSelect={(id) => {
            if (id === WORKSPACE_SELECT_ALL) onSetAll(true)
            else if (id === WORKSPACE_SELECT_NONE) onSetAll(false)
            else onToggle(id)
          }}
          onClose={() => { setOpen(false) }}
          anchor={
            <button
              type="button"
              className={css.workspaceTrigger}
              aria-expanded={open}
              title={summary}
              onClick={() => { setOpen(!open) }}
            >
              <span>{summary}</span>
              <i className={css.workspaceChevron} aria-hidden><IconChevronDown /></i>
            </button>
          }
        />
      </div>
    </div>
  )
}

function TomatoConversationShortcut({ ctx, sessionId, useSessions }: PropsRuntime<'conversation.session.header.actions'> & { ctx: Context }) {
  const itemKey = useSessions(state => {
    const summary = state.byId[sessionId]
    const title = summary?.title ?? summary?.displayTitle ?? ''
    const match = TOMATO_ITEM_KEY_PATTERN.exec(title)?.[1]?.trim()
    if (!match) return ''
    // 仅当该对话确实由番茄工作台创建并记录在本机映射中时，才认定它是番茄事项对话。
    // 这样即便普通新建对话的标题恰好命中 itemKey 格式，也不会被误带上状态流转 UI。
    return linkedSessionId(match) === sessionId ? match : ''
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [transitionState, setTransitionState] = useState<TomatoTransitionState>({
    currentStatus: '',
    tomatoUrl: '',
    transitions: [],
  })
  const [transitionError, setTransitionError] = useState<string | null>(null)

  useEffect(() => {
    if (!itemKey) return
    const controller = new AbortController()
    setLoading(true)
    setTransitionError(null)
    setTransitionState({ currentStatus: '', tomatoUrl: '', transitions: [] })
    void fetch(`/api/tomato-board/transitions/${encodeURIComponent(itemKey)}`, {
      headers: { accept: 'application/json' },
      signal: controller.signal,
    }).then(async response => {
      const body = await response.json() as TomatoTransitionState & { error?: string }
      if (!response.ok) throw new Error(body.error || `请求失败 (${response.status})`)
      setTransitionState({
        currentStatus: body.currentStatus || '',
        tomatoUrl: body.tomatoUrl || '',
        transitions: body.transitions ?? [],
      })
    }).catch(error => {
      if (error instanceof Error && error.name === 'AbortError') return
      setTransitionError(error instanceof Error ? error.message : '番茄流转状态读取失败')
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false)
    })
    return () => controller.abort()
  }, [itemKey])

  if (!itemKey) return null

  async function transitionTo(transitionName: string) {
    if (transitioning) return
    setMenuOpen(false)
    setTransitioning(true)
    setTransitionError(null)
    try {
      const query = new URLSearchParams({ transition: transitionName })
      const response = await fetch(`/api/tomato-board/transition/${encodeURIComponent(itemKey)}?${query}`, {
        method: 'POST',
        headers: { accept: 'application/json' },
      })
      const body = await response.json() as {
        currentStatus?: string
        error?: string
        details?: { stderr?: string; stdout?: string }
      }
      if (!response.ok) {
        const selected = transitionState.transitions.find(transition => transition.transition === transitionName)
        const failure = [body.error, body.details?.stderr, body.details?.stdout].filter(Boolean).join('\n')
        const requiredFieldsMissing = /字段.{0,24}必填|必填.{0,24}字段|流转前需填写/u.test(failure)
        if (selected?.targetStatus === '待测试' && requiredFieldsMissing) {
          const session = ctx.sessions.binding(sessionId)?.session
          if (!session) throw new Error('当前 Harness 对话未加载，无法交给 AI 继续处理')
          const prompt = [
            `番茄事项 ${itemKey} 流转到「待测试」失败，CLI 提示存在必填字段缺失。`,
            '请先读取番茄事项详情，并结合当前对话和仓库代码进行分析。',
            '基于证据补齐并回读确认以下字段：根因分析、RD引入原因分析、原因描述、修复版本、解决方案。',
            '不要编造业务事实；证据不足时先向我确认。',
            '只有这些字段已经持久化且回读一致后，才能重新执行「修复完成」流转到「待测试」，最后再次回读状态验证。',
            `CLI 失败信息：${failure || '未返回具体原因'}`,
          ].join('\n')
          const prompted = await session.prompt([{ type: 'text', text: prompt }], 'queue')
          if (!prompted.ok) throw new Error(`无法把流转任务交给 AI：${prompted.error.message}`)
          setTransitionError('必填字段缺失，已交给当前对话中的 AI 分析并继续处理')
          return
        }
        throw new Error(failure || `请求失败 (${response.status})`)
      }
      const transitionsResponse = await fetch(`/api/tomato-board/transitions/${encodeURIComponent(itemKey)}`, {
        headers: { accept: 'application/json' },
      })
      const transitionsBody = await transitionsResponse.json() as TomatoTransitionState & { error?: string }
      if (!transitionsResponse.ok) {
        throw new Error(transitionsBody.error || `状态刷新失败 (${transitionsResponse.status})`)
      }
      setTransitionState({
        currentStatus: transitionsBody.currentStatus || body.currentStatus || '',
        tomatoUrl: transitionsBody.tomatoUrl || '',
        transitions: transitionsBody.transitions ?? [],
      })
    } catch (error) {
      setTransitionError(error instanceof Error ? error.message : '番茄事项流转失败')
    } finally {
      setTransitioning(false)
    }
  }

  const availableTransitions = transitionState.transitions.filter(transition => !transition.disabled)
  const delegatedToAgent = transitionError?.startsWith('必填字段缺失') === true
  const transitionTitle = transitionError
    ? delegatedToAgent ? transitionError : `番茄流转失败：${transitionError}`
    : loading
      ? '正在查询番茄事项状态'
      : availableTransitions.length === 0
        ? `当前状态「${transitionState.currentStatus || '未知'}」没有可用流转`
        : `当前状态：${transitionState.currentStatus || '未知'}`
  return (
    <>
      <Menu
        open={menuOpen}
        portal
        align="end"
        items={transitionState.transitions.map(transition => ({
          id: transition.transition,
          label: `流转到 ${transition.targetStatus}`,
          disabled: transition.disabled,
        }))}
        onSelect={transitionName => void transitionTo(transitionName)}
        onClose={() => setMenuOpen(false)}
        anchor={(
          <Button
            variant="toolbar"
            size="sm"
            className={css.transitionTrigger}
            title={transitionTitle}
            aria-label={transitionTitle}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            disabled={loading || transitioning || availableTransitions.length === 0}
            onClick={() => setMenuOpen(open => !open)}
          >
            {transitioning || delegatedToAgent || transitionError
              ? transitioning ? '正在流转…' : delegatedToAgent ? 'AI 已接手' : '流转失败'
              : (
                <>
                  <span className={css.transitionCaption}>状态</span>
                  <strong>{transitionState.currentStatus || '查询中…'}</strong>
                  {availableTransitions.length > 0 ? (
                    <>
                      <span className={css.transitionDivider} aria-hidden="true" />
                      <span className={css.transitionAction}>流转</span>
                      <IconChevronDown className={css.transitionChevron} />
                    </>
                  ) : null}
                </>
              )}
          </Button>
        )}
      />
      <TomatoLinkButton itemKey={itemKey} tomatoUrl={transitionState.tomatoUrl} disabled={!transitionState.tomatoUrl} />
    </>
  )
}

export const inject = ['slots', 'layout', 'sessions', 'workspaces', 'remote', 'remote.session']

export function apply(ctx: Context): void {
  ctx.slots.inject('main', () => ctx.slots.register(
    { name: 'main', key: 'tomato-board', id: 'tomato-board-panel', label: () => '番茄工作台' },
    () => <TomatoBoardPanel ctx={ctx} />,
  ))
  const openWorkbench = () => {
    ctx.layout.selectPanel('tomato-board')
  }
  ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register(
    { name: 'conversation.session.header.actions', id: 'tomato-shortcut', order: 12 },
    props => <TomatoConversationShortcut {...props} ctx={ctx} />,
  ))
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
    { name: 'sidebar.panellist', id: 'tomato-board', order: 35, label: () => '番茄工作台' },
    TomatoBoardSidebarIcon,
  ))
  // Keep a quick launcher in the conversation session header for Web layouts
  // where the left sidebar may be collapsed or narrow.
  ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register(
    { name: 'conversation.session.header.actions', id: 'tomato-board-topbar', order: 11 },
    () => <TomatoBoardTopbarAction openWorkbench={openWorkbench} />,
  ))
}
