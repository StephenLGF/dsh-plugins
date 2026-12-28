import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  App,
  applyDocumentTheme,
  applyHostStyleVariables,
} from '@modelcontextprotocol/ext-apps'
import { TomatoBoardPanel } from '../../../plugins/tomato-board/src/client/TomatoBoard.tsx'
import type { TomatoBoardExternalControl, TomatoBoardTab, TomatoItem } from '../../../plugins/tomato-board/src/client/TomatoBoard.tsx'
import type { PrAntigravityAction } from '../../../plugins/tomato-board/src/client/PrAssistant.tsx'
import { Button, Modal, Toast, writeClipboard } from './primitives-shim.tsx'
import {
  createAntigravityCtx,
  extractStructured,
  hydratePrefsMemory,
  installAntigravityRuntime,
} from './antigravity-bridge.ts'
import type { WorkspaceRecord } from './antigravity-bridge.ts'
import './apple-host.css'

interface OpenResultPayload {
  initialTab?: TomatoBoardTab
  initialAssignee?: string
  initialSearch?: string
  prefs?: Record<string, string>
  workspaces?: WorkspaceRecord[]
}

interface HostCapabilities {
  message?: unknown
  updateModelContext?: unknown
  openLinks?: unknown
  serverTools?: unknown
}

interface TransitionItem {
  transition: string
  targetStatus: string
  disabled: boolean
  disabledReason?: string
}

function itemContextText(item: TomatoItem): string {
  return [
    `请处理番茄事项 ${item.itemKey}。`,
    `标题：${item.title}`,
    `类型：${item.itemType || '未设置'}`,
    `状态：${item.status || '未设置'}`,
    item.priority ? `优先级：${item.priority}` : '',
    item.workspaceName || item.workspaceKey ? `空间：${item.workspaceName || item.workspaceKey}` : '',
    item.assignees?.length ? `负责人：${item.assignees.join('、')}` : '',
    item.tomatoUrl ? `链接：${item.tomatoUrl}` : '',
  ].filter(Boolean).join('\n')
}

function applyHostContext(ctx: { theme?: 'light' | 'dark'; styles?: { variables?: Record<string, string | undefined> } } | undefined) {
  if (!ctx) return
  if (ctx.theme) {
    applyDocumentTheme(ctx.theme)
    document.documentElement.dataset.theme = ctx.theme
  }
  if (ctx.styles?.variables) {
    applyHostStyleVariables(ctx.styles.variables)
  }
}

function AntigravityApp({
  app,
  initialPayload,
  caps,
  onAttachExternalControl,
}: {
  app: App
  initialPayload: OpenResultPayload
  caps: HostCapabilities
  onAttachExternalControl: (fn: (next: Omit<TomatoBoardExternalControl, 'seq'>) => void) => void
}) {
  const ctxBundle = useMemo(() => createAntigravityCtx(initialPayload.workspaces ?? []), [])
  const [control, setControl] = useState<TomatoBoardExternalControl | undefined>(undefined)
  const seqRef = useRef(0)
  const [selectedItem, setSelectedItem] = useState<TomatoItem | null>(null)
  const [prAction, setPrAction] = useState<PrAntigravityAction | null>(null)
  const [workspaceManagerOpen, setWorkspaceManagerOpen] = useState(false)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)
  const toastSeq = useRef(0)
  const notify = useCallback((text: string) => setToast({ id: ++toastSeq.current, text }), [])

  const pushControl = useCallback((next: Omit<TomatoBoardExternalControl, 'seq'>) => {
    seqRef.current += 1
    setControl({ ...next, seq: seqRef.current })
  }, [])

  useEffect(() => {
    onAttachExternalControl(pushControl)
  }, [onAttachExternalControl, pushControl])

  useEffect(() => {
    if (initialPayload.workspaces?.length) {
      ctxBundle.setWorkspaces(initialPayload.workspaces)
    } else {
      void app.callServerTool({ name: 'app_workspaces_manage', arguments: { action: 'list' } })
        .then((res) => {
          const parsed = extractStructured<{ workspaces?: WorkspaceRecord[] }>(res)
          if (parsed?.workspaces) ctxBundle.setWorkspaces(parsed.workspaces)
        })
        .catch(() => {})
    }
  }, [app, ctxBundle, initialPayload.workspaces])

  const canMessage = Boolean(caps.message)
  const canUpdateContext = Boolean(caps.updateModelContext)

  return (
    <>
      <TomatoBoardPanel
        ctx={ctxBundle.ctx}
        hostMode="antigravity"
        initialTab={initialPayload.initialTab ?? 'board'}
        {...(control ? { externalControl: control } : {})}
        onItemSelect={(item) => setSelectedItem(item)}
        onManageWorkspaces={() => setWorkspaceManagerOpen(true)}
        onPrAntigravityAction={(action) => setPrAction(action)}
      />

      {selectedItem ? (
        <ItemActionModal
          app={app}
          item={selectedItem}
          canMessage={canMessage}
          canUpdateContext={canUpdateContext}
          onClose={() => setSelectedItem(null)}
          onNotify={notify}
          onTransitioned={() => pushControl({ refresh: true })}
        />
      ) : null}

      {prAction ? (
        <PrActionModal
          app={app}
          action={prAction}
          canMessage={canMessage}
          canUpdateContext={canUpdateContext}
          onClose={() => setPrAction(null)}
          onNotify={notify}
        />
      ) : null}

      {workspaceManagerOpen ? (
        <WorkspaceManagerModal
          app={app}
          workspaces={ctxBundle.getWorkspaces()}
          onUpdated={(next) => ctxBundle.setWorkspaces(next)}
          onClose={() => setWorkspaceManagerOpen(false)}
          onNotify={notify}
        />
      ) : null}

      {toast ? <Toast key={toast.id} text={toast.text} onDone={() => setToast(null)} /> : null}
    </>
  )
}

function ItemActionModal({
  app,
  item,
  canMessage,
  canUpdateContext,
  onClose,
  onNotify,
  onTransitioned,
}: {
  app: App
  item: TomatoItem
  canMessage: boolean
  canUpdateContext: boolean
  onClose: () => void
  onNotify: (text: string) => void
  onTransitioned: () => void
}) {
  const [status, setStatus] = useState(item.status)
  const [transitions, setTransitions] = useState<TransitionItem[]>([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')
    void fetch(`/api/tomato-board/transitions/${encodeURIComponent(item.itemKey)}`, {
      headers: { accept: 'application/json' },
      signal: controller.signal,
    })
      .then(async (res) => {
        const data = await res.json() as { currentStatus?: string; transitions?: TransitionItem[]; error?: string }
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`)
        if (!controller.signal.aborted) {
          if (data.currentStatus) setStatus(data.currentStatus)
          setTransitions(data.transitions ?? [])
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : '流转选项读取失败')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [item.itemKey])

  const contextText = itemContextText({ ...item, status })

  async function runTransition(transition: TransitionItem) {
    if (busy || transition.disabled) return
    setBusy(true)
    setError('')
    setSuccess('')
    try {
      const qs = new URLSearchParams({ transition: transition.transition })
      const res = await fetch(`/api/tomato-board/transition/${encodeURIComponent(item.itemKey)}?${qs}`, {
        method: 'POST',
        headers: { accept: 'application/json', 'x-tomato-board-action': '1' },
      })
      const data = await res.json() as { currentStatus?: string; error?: string }
      if (!res.ok) throw new Error(data.error || `流转失败 (${res.status})`)
      setStatus(data.currentStatus || transition.targetStatus)
      setSuccess(`已流转到「${data.currentStatus || transition.targetStatus}」`)
      onTransitioned()
      onNotify(`${item.itemKey} 已流转到 ${data.currentStatus || transition.targetStatus}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : '状态流转失败')
    } finally {
      setBusy(false)
    }
  }

  async function attachContext() {
    try {
      await app.updateModelContext({
        content: [{
          type: 'text',
          text: contextText,
          _meta: { 'com.google.antigravity/ui': { label: `${item.itemKey}` } },
        }],
      })
      onNotify(`已将 ${item.itemKey} 附加到当前对话`)
    } catch (err) {
      setError(err instanceof Error ? err.message : '附加到对话失败')
    }
  }

  async function sendToConversation(target: 'current' | 'new') {
    try {
      const params: Record<string, unknown> = {
        role: 'user',
        content: [{ type: 'text', text: contextText }],
      }
      if (target === 'new') {
        params._meta = { 'com.google.antigravity/message': { target: 'new' } }
      }
      await app.sendMessage(params as Parameters<App['sendMessage']>[0])
      onNotify(target === 'new' ? '已新建后台对话处理该事项' : '已发送到当前对话')
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : '发送消息失败')
    }
  }

  return (
    <Modal
      open
      title={item.itemKey}
      description={item.title}
      onClose={onClose}
      footer={(
        <>
          {item.tomatoUrl ? (
            <Button variant="outline" onClick={() => void app.openLink({ url: item.tomatoUrl })}>在番茄打开 ↗</Button>
          ) : null}
          <Button variant="ghost" onClick={onClose}>关闭</Button>
        </>
      )}
    >
      <div className="ag-sheet-section">
        <div className="ag-sheet-meta">
          <span className="ag-pill">{item.itemType || '未分类'}</span>
          <span className="ag-pill">状态：{status || '未知'}</span>
          {item.priority ? <span className="ag-pill">{item.priority}</span> : null}
          {item.workspaceName || item.workspaceKey ? <span className="ag-pill">{item.workspaceName || item.workspaceKey}</span> : null}
        </div>
      </div>

      {error ? <div className="ag-err" role="alert">{error}</div> : null}
      {success ? <div className="ag-ok" role="status">{success}</div> : null}

      <div className="ag-sheet-section">
        <span className="ag-sheet-label">状态流转</span>
        {loading ? <span style={{ color: 'var(--apple-text-secondary)', fontSize: 12 }}>正在查询可用流转…</span> : transitions.length === 0 ? (
          <span style={{ color: 'var(--apple-text-secondary)', fontSize: 12 }}>当前状态没有可用流转</span>
        ) : (
          <div className="ag-transition-grid">
            {transitions.map((tr) => (
              <Button
                key={tr.transition}
                variant="outline"
                size="sm"
                disabled={busy || tr.disabled}
                title={tr.disabledReason || ''}
                onClick={() => void runTransition(tr)}
              >
                → {tr.targetStatus}
              </Button>
            ))}
          </div>
        )}
      </div>

      <div className="ag-sheet-section">
        <span className="ag-sheet-label">Antigravity 对话联动</span>
        <div className="ag-action-grid">
          {canMessage ? (
            <>
              <Button variant="primary" onClick={() => void sendToConversation('current')}>发送到当前对话</Button>
              <Button variant="outline" onClick={() => void sendToConversation('new')}>新建后台对话处理</Button>
            </>
          ) : null}
          {canUpdateContext ? (
            <Button variant="outline" onClick={() => void attachContext()}>附加到下条消息</Button>
          ) : null}
          <Button
            variant="outline"
            onClick={() => void writeClipboard(contextText).then((ok) => onNotify(ok ? '已复制事项上下文' : '复制失败'))}
          >
            复制事项上下文
          </Button>
        </div>
      </div>
    </Modal>
  )
}

function PrActionModal({
  app,
  action,
  canMessage,
  canUpdateContext,
  onClose,
  onNotify,
}: {
  app: App
  action: PrAntigravityAction
  canMessage: boolean
  canUpdateContext: boolean
  onClose: () => void
  onNotify: (text: string) => void
}) {
  const [error, setError] = useState('')

  async function send(target: 'current' | 'new') {
    try {
      const params: Record<string, unknown> = {
        role: 'user',
        content: [{ type: 'text', text: action.prompt }],
      }
      if (target === 'new') {
        params._meta = { 'com.google.antigravity/message': { target: 'new' } }
      }
      await app.sendMessage(params as Parameters<App['sendMessage']>[0])
      onNotify(target === 'new' ? '已新建后台对话执行任务' : '已发送到当前对话')
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : '发送失败')
    }
  }

  async function attach() {
    try {
      await app.updateModelContext({
        content: [{
          type: 'text',
          text: action.prompt,
          _meta: { 'com.google.antigravity/ui': { label: `PR #${action.pullRequestNumber}` } },
        }],
      })
      onNotify(`已将 PR #${action.pullRequestNumber} 任务附加到对话`)
      onClose()
    } catch (err) {
      setError(err instanceof Error ? err.message : '附加失败')
    }
  }

  return (
    <Modal
      open
      title={action.title}
      description={action.subtitle}
      onClose={onClose}
      footer={(
        <>
          <Button variant="ghost" onClick={onClose}>关闭</Button>
          <Button variant="outline" onClick={() => void writeClipboard(action.prompt).then((ok) => onNotify(ok ? '已复制完整提示词' : '复制失败'))}>复制提示词</Button>
          {canUpdateContext ? <Button variant="outline" onClick={() => void attach()}>附加到对话</Button> : null}
          {canMessage ? (
            <>
              <Button variant="outline" onClick={() => void send('new')}>新建对话执行</Button>
              <Button variant="primary" onClick={() => void send('current')}>发送到当前对话</Button>
            </>
          ) : null}
        </>
      )}
    >
      {error ? <div className="ag-err" role="alert" style={{ marginBottom: 10 }}>{error}</div> : null}
      <div className="ag-sheet-section">
        <span className="ag-sheet-label">任务提示词预览</span>
        <pre className="ag-prompt-preview">{action.prompt}</pre>
      </div>
    </Modal>
  )
}

function WorkspaceManagerModal({
  app,
  workspaces: initial,
  onUpdated,
  onClose,
  onNotify,
}: {
  app: App
  workspaces: WorkspaceRecord[]
  onUpdated: (next: WorkspaceRecord[]) => void
  onClose: () => void
  onNotify: (text: string) => void
}) {
  const [list, setList] = useState(initial)
  const [pathInput, setPathInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(action: 'add' | 'remove' | 'scan', extra: Record<string, unknown> = {}) {
    setBusy(true)
    setError('')
    try {
      const res = await app.callServerTool({
        name: 'app_workspaces_manage',
        arguments: { action, ...extra },
      })
      const parsed = extractStructured<{ workspaces?: WorkspaceRecord[]; addedCount?: number; error?: string }>(res)
      if ((res as { isError?: boolean })?.isError || parsed?.error) {
        throw new Error(parsed?.error || '操作失败')
      }
      if (parsed?.workspaces) {
        setList(parsed.workspaces)
        onUpdated(parsed.workspaces)
      }
      if (action === 'add') {
        setPathInput('')
        onNotify('已添加仓库')
      } else if (action === 'scan') {
        onNotify(`扫描完成，新增 ${parsed?.addedCount ?? 0} 个仓库`)
      } else if (action === 'remove') {
        onNotify('已移除仓库')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '操作失败')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Modal
      open
      title="管理 PR 助手仓库"
      description="配置需要监控的本地 Git 仓库路径。"
      onClose={onClose}
      footer={(
        <>
          <Button variant="outline" disabled={busy} onClick={() => void run('scan')}>自动扫描主目录</Button>
          <Button variant="primary" onClick={onClose}>完成</Button>
        </>
      )}
    >
      <div className="ag-sheet-section">
        <form
          className="ag-ws-form"
          onSubmit={(e) => {
            e.preventDefault()
            if (pathInput.trim()) void run('add', { path: pathInput.trim() })
          }}
        >
          <input
            className="ag-input"
            value={pathInput}
            onChange={(e) => setPathInput(e.target.value)}
            placeholder="例如：~/dsh-tomato-board"
          />
          <Button variant="primary" type="submit" disabled={busy || !pathInput.trim()}>添加</Button>
        </form>
        {error ? <div className="ag-err" role="alert">{error}</div> : null}
      </div>

      <div className="ag-sheet-section">
        <span className="ag-sheet-label">已添加仓库 ({list.length})</span>
        {list.length === 0 ? (
          <p style={{ color: 'var(--apple-text-secondary)', fontSize: 12, margin: 0 }}>暂无仓库，请输入路径或点击「自动扫描主目录」。</p>
        ) : (
          <div className="ag-ws-list">
            {list.map((ws) => (
              <div className="ag-ws-row" key={ws.workspaceId}>
                <div style={{ minWidth: 0 }}>
                  <strong>{ws.title}</strong>
                  <small className="ag-mono">{ws.path}</small>
                </div>
                <Button variant="ghost" size="sm" disabled={busy} onClick={() => void run('remove', { workspaceId: ws.workspaceId })}>移除</Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Modal>
  )
}

async function bootstrap() {
  const rootEl = document.getElementById('root')
  if (!rootEl) return

  const app = new App({ name: 'Tomato Studio', version: '1.0.0' }, {})
  installAntigravityRuntime(app, {})

  let externalControlSetter: ((next: Omit<TomatoBoardExternalControl, 'seq'>) => void) | null = null
  let initialPayload: OpenResultPayload = {}
  let mounted = false

  const mount = () => {
    if (mounted) return
    mounted = true
    const caps = (app.getHostCapabilities() ?? {}) as HostCapabilities
    createRoot(rootEl).render(
      <AntigravityApp
        app={app}
        initialPayload={initialPayload}
        caps={caps}
        onAttachExternalControl={(fn) => { externalControlSetter = fn }}
      />,
    )
  }

  // Register handlers before connecting so no notification is missed.
  app.ontoolinput = ({ arguments: args }) => {
    const input = (args ?? {}) as { tab?: TomatoBoardTab; assignee?: string; search?: string }
    if (mounted && externalControlSetter) {
      externalControlSetter({
        ...(input.tab ? { tab: input.tab } : {}),
        ...(input.assignee ? { assignee: input.assignee } : {}),
        ...(typeof input.search === 'string' ? { search: input.search } : {}),
      })
    } else {
      initialPayload = {
        ...initialPayload,
        ...(input.tab ? { initialTab: input.tab } : {}),
        ...(input.assignee ? { initialAssignee: input.assignee } : {}),
        ...(typeof input.search === 'string' ? { initialSearch: input.search } : {}),
      }
    }
  }

  app.ontoolresult = (result) => {
    const structured = extractStructured<OpenResultPayload>(result)
    if (structured?.prefs) hydratePrefsMemory(structured.prefs)
    if (structured) {
      initialPayload = { ...initialPayload, ...structured }
    }
    if (mounted && externalControlSetter && structured) {
      externalControlSetter({
        ...(structured.initialTab ? { tab: structured.initialTab } : {}),
        ...(structured.initialAssignee ? { assignee: structured.initialAssignee } : {}),
        ...(typeof structured.initialSearch === 'string' && structured.initialSearch ? { search: structured.initialSearch } : {}),
      })
    } else {
      mount()
    }
  }

  app.onhostcontextchanged = (ctx) => {
    applyHostContext(ctx as { theme?: 'light' | 'dark'; styles?: { variables?: Record<string, string | undefined> } })
  }

  await app.connect()
  applyHostContext(app.getHostContext() as { theme?: 'light' | 'dark'; styles?: { variables?: Record<string, string | undefined> } })

  // Mount promptly even if launched directly via aux_pane / global entrypoint.
  window.setTimeout(mount, 120)
}

void bootstrap().catch((err) => {
  const rootEl = document.getElementById('root')
  if (rootEl) {
    rootEl.innerHTML = `<div style="padding:32px;text-align:center;color:#6e6e73;font-family:-apple-system,sans-serif">Tomato Studio 启动失败：${String(err)}</div>`
  }
})
