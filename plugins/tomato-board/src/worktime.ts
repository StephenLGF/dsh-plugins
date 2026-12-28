import { isScheduledTask, scheduledTaskIql } from './task-types.ts'
import { readFile, mkdir, writeFile, rename, open, unlink } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, join } from 'node:path'
import { randomUUID, createHash } from 'node:crypto'
import type { Context } from '@deepseek-ai/cordis'
import { addDays, allocateGroupTasks, applyRequirementChange, datesBetween, mergeRequirementRanges, plannedTaskSlots, unitDates, unitHasCreatedTasks } from './worktime-model.ts'
import type { WorktimeMetadata, WorktimeUnit } from './worktime-model.ts'
import { createTaskBugService } from './task-bugs.ts'
import type { BugLinkConfig } from './task-bugs.ts'
import { createTaskReportService, loadTaskReportConstraints } from './task-report.ts'
import type { TaskReportInput } from './task-report.ts'
import { suggestReportDays } from './task-report-model.ts'
import { searchRequirements } from './requirement-search.ts'

type RecordValue = Record<string, unknown>
interface Request {
  method?: string
  url?: string
  headers?: Record<string, string | string[] | undefined>
  [Symbol.asyncIterator]?: () => AsyncIterator<Uint8Array | string>
}
interface Response {
  statusCode: number
  setHeader(name: string, value: string): void
  end(body?: string): void
}
interface Server {
  register(route: { kind: 'exact'; path: string; handler: (request: Request, response: Response) => Promise<void> }): () => void
}
interface Dependencies extends BugLinkConfig {
  server: Server
  run(args: string[]): Promise<unknown>
  crossSite(request: Request): boolean
  dataFile?: string
  scope: string
  invalidate(): void
}
interface Store {
  version: 1
  units: WorktimeUnit[]
  /** Removed ranges keep Task journals without scheduling the requirement. */
  archivedUnits?: WorktimeUnit[]
  /** Submission journals only; never used as live Task data or capacity. */
  creationHistory?: WorktimeUnit[]
  taskOperations?: Array<{ itemKey: string; action: string; start?: string; end?: string; startedAt: string }>
  groupOperations?: Array<{ itemKey: string; startedAt: string; tasks: Array<{ itemKey: string; start: string; end: string; nextStart: string; nextEnd: string }> }>
}
const keyPattern = /^[A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*-\d+$/u
const record = (value: unknown): RecordValue => value && typeof value === 'object' && !Array.isArray(value) ? value as RecordValue : {}
const text = (value: unknown): string => typeof value === 'string' ? value : Array.isArray(value) ? text(value[0]) : value && typeof value === 'object' ? text(record(value).name ?? record(value).label ?? record(value).value) : ''
const list = (value: unknown): unknown[] => Array.isArray(value) ? value : []
const sprintIds = (value: unknown): string[] => (Array.isArray(value) ? value : value ? [value] : [])
  .map(item => typeof item === 'string' ? item : text(record(item).objectId ?? record(item).value)).filter(Boolean).sort()
const fieldValues = (raw: unknown) => record(record(raw).values ?? record(raw).value)
const localDate = (value: unknown): string => {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/u.test(value)) return value.slice(0, 10)
  if (typeof value !== 'number') return ''
  return new Date(value + 8 * 3600_000).toISOString().slice(0, 10)
}
const timestamp = (value: string) => Date.parse(`${value}T00:00:00+08:00`)

function freezeAllocations(store: Store, itemKey: string): void {
  const group = [...store.units, ...(store.archivedUnits ?? [])].filter(unit => unit.itemKey === itemKey)
  for (const [task, slots] of plannedTaskSlots(unitDates(group), group.flatMap(unit => unit.tasks))) task.allocationSlots = slots
}

async function body(request: Request): Promise<RecordValue> {
  if (!request[Symbol.asyncIterator]) throw new Error('请求不支持 JSON 正文')
  let value = ''
  for await (const chunk of request as Required<Pick<Request, typeof Symbol.asyncIterator>>) {
    value += typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('utf8')
    if (Buffer.byteLength(value) > 64 * 1024) throw new Error('请求内容过大')
  }
  return record(JSON.parse(value))
}

function validateUnit(value: RecordValue): Pick<WorktimeUnit, 'id' | 'itemKey' | 'title' | 'workspace' | 'start' | 'end'> {
  if (typeof value.id !== 'string' || !/^[a-zA-Z0-9-]{8,80}$/u.test(value.id)
    || typeof value.itemKey !== 'string' || !keyPattern.test(value.itemKey)
    || typeof value.start !== 'string' || typeof value.end !== 'string') throw new Error('无效的需求或日期安排')
  datesBetween(value.start, value.end)
  return { id: value.id, itemKey: value.itemKey, title: '', workspace: '', start: value.start, end: value.end }
}

async function storyContext(run: Dependencies['run'], itemKey: string) {
  if (!keyPattern.test(itemKey)) throw new Error('无效的需求编号')
  const story = record(await run(['team', 'item', 'view', itemKey]))
  if (!['Story', 'EnablerStory', 'Bug', '测试缺陷', '线上Bug', '升级问题'].includes(text(story.itemType))) throw new Error('请选择故事或缺陷需求')
  const workspace = text(record(story.workspace).key)
  const fields = fieldValues(story)
  const project = text(fields.view_project)
  if (!workspace || !project) throw new Error('需求缺少所属空间或所属项目，请先在番茄中补全')
  const assignees = list(fields.assignee).map(record)
  if (!assignees.length || assignees.some(user => !text(user.objectId))) throw new Error('需求未设置有效负责人，请先在番茄中补全')
  return { story, fields, workspace, project, assignees }
}

type StoryContextResult = Awaited<ReturnType<typeof storyContext>>
type FieldDefinitionsResult = { definitions: RecordValue[]; options: (key: string) => Array<{ label: string; value: string }> }
interface ReadHelpers {
  getStory: (itemKey: string) => Promise<StoryContextResult>
  getUser: () => Promise<RecordValue>
  getFields: (workspace: string) => Promise<FieldDefinitionsResult>
}

/** One Task create screen: the dropdown options come from Tomato, never from local constants. */
async function loadFieldDefinitions(run: Dependencies['run'], workspace: string): Promise<FieldDefinitionsResult> {
  const rawFields = await run(['team', 'field', 'workspace', '--workspace', workspace, '--item-type', 'Task', '--fields', 'data,property'])
  const definitions = list(rawFields).map(record)
  if (!definitions.length) throw new Error('无法读取 Task 创建字段')
  const options = (key: string) => {
    const field = definitions.find(value => value.key === key)
    return list(record(field?.data).customData ?? record(field?.schema).options).map(record).map(option => ({ label: text(option.label), value: text(option.value) }))
  }
  return { definitions, options }
}

/** Tomato retires an option by renaming it, so the label itself marks it unusable. */
const retiredOption = (label: string) => /不要选|废弃/u.test(label)

/**
 * Category options for one cost attribution. Tomato exposes no cascade-config API,
 * so the pairs this project already uses are read back from its own Tasks: a cost
 * that only ever ran with 售后支持 must not offer 软件开发.
 */
async function categoriesFor(run: Dependencies['run'], itemKey: string, cost: string, helpers?: ReadHelpers) {
  const context = await (helpers ? helpers.getStory(itemKey) : storyContext(run, itemKey))
  const filter = cost ? ` and Dropdown2 = ${JSON.stringify(cost)}` : ''
  const [{ options }, searchPayload] = await Promise.all([
    helpers ? helpers.getFields(context.workspace) : loadFieldDefinitions(run, context.workspace),
    run(['team', 'item', 'search', '--iql', `类型 = Task and view_project = ${JSON.stringify(context.project)}${filter} order by 创建时间 desc`,
      '--size', '50', '--fields', 'key,Dropdown2,Dropdown_task']).catch(() => null),
  ])
  const all = options('Dropdown_task').filter(option => !retiredOption(option.label))
  const labelOf = new Map(all.map(option => [option.value, option.label]))
  const seen = new Map<string, number>()
  if (searchPayload !== null) {
    const payload = record(searchPayload)
    for (const raw of list(payload.items)) {
      const stored = text(fieldValues(raw).Dropdown_task)
      if (!stored) continue
      const label = labelOf.get(stored) || stored
      if (retiredOption(label)) continue
      seen.set(label, (seen.get(label) ?? 0) + 1)
    }
  }
  const observed = [...seen.entries()].sort((a, b) => b[1] - a[1]).map(([label]) => label)
  return {
    cost,
    observed,
    // Proven pairs win: hiding an unproven category avoids a rejected create.
    categories: observed.length ? observed : all.map(option => option.label),
    testCategories: options('Dropdown_test').map(option => option.label),
  }
}

async function metadata(run: Dependencies['run'], itemKey: string, helpers?: ReadHelpers) {
  const [context, current] = await Promise.all([
    helpers ? helpers.getStory(itemKey) : storyContext(run, itemKey),
    helpers ? helpers.getUser() : run(['team', 'user', 'current']).then(record),
  ])
  const { project, fields } = context
  const currentId = text(current.userId ?? current.objectId)
  if (!currentId) throw new Error('无法确定当前登录用户，不能分配 Task')
  const taskAssignees = [{ ...current, objectId: currentId }]
  const iql = `所属空间 = ${JSON.stringify(text(record(context.story.workspace).name))} and 类型 = Task and view_project = ${JSON.stringify(project)} order by 创建时间 desc`
  const [{ definitions, options }, recentRaw] = await Promise.all([
    helpers ? helpers.getFields(context.workspace) : loadFieldDefinitions(run, context.workspace),
    run(['team', 'item', 'search', '--iql', iql, '--size', '10', '--fields', 'key,Dropdown2,suoshutuandui']),
  ])
  const recent = record(recentRaw)
  const recentValues = list(recent.items).map(fieldValues)
  const unanimous = (key: string) => { const values = [...new Set(recentValues.map(value => text(value[key])).filter(Boolean))]; return values.length === 1 ? values[0]! : '' }
  const range = list(record(definitions.find(field => field.key === 'ActualFinishTime')?.property).range).map(localDate).filter(Boolean)
  const data: WorktimeMetadata = {
    project: options('view_project').find(option => option.value === project)?.label || project,
    assignee: currentId, assigneeName: text(current.nickname) || text(current.username) || currentId,
    teams: options('suoshutuandui').map(option => option.label), costs: options('Dropdown2').map(option => option.label),
    categories: options('Dropdown_task').map(option => option.label).filter(label => !retiredOption(label)),
    sprint: text(fields.sprint),
    suggestedTeam: text(fields.suoshutuandui) || unanimous('suoshutuandui'), suggestedCost: text(fields.Dropdown2) || unanimous('Dropdown2'),
    suggestionSource: recentValues.length ? 'Task 由当前登录用户负责；其余字段继承需求，空值参考同项目近期 Task' : 'Task 由当前登录用户负责；其余字段继承需求，缺失项请手动选择',
    actualRange: range.length === 2 ? range : null,
  }
  return { context, taskAssignees, definitions, options, data }
}


/** Keep the API sentence. A rejected command is a definite failure; a bare process failure is not. */
function cliDetail(error: unknown): string {
  const message = error instanceof Error ? error.message : '操作失败'
  return message.match(/Error:[^\n]*/u)?.[0] ?? message
}
function commandRejected(error: unknown): boolean {
  return /Error:|字段必填|数据不符合|数据格式错误|请检查输入参数/u.test(error instanceof Error ? error.message : '')
}

/** Gitee Team user fields take label/nickname/username/value objects, never LeanCloud pointers. */
function userValue(user: RecordValue): RecordValue {
  const nickname = text(user.nickname); const username = text(user.username)
  const label = text(user.label) || (nickname && username ? `${nickname}(${username})` : username || nickname)
  return Object.fromEntries([['label', label], ['nickname', nickname], ['username', username], ['value', text(user.objectId)]]
    .filter(([, value]) => value !== '')) as RecordValue
}

/** One requirement is one plan, so touching or overlapping ranges merge into one unit. */
function mergeRanges(store: Store, itemKey: string): WorktimeUnit | undefined {
  const original = new Map(store.units.map(unit => [unit.id, unit]))
  store.units = mergeRequirementRanges(store.units, itemKey, true).map(unit => original.get(unit.id) === unit
    ? unit : { ...unit, updatedAt: new Date().toISOString() })
  return store.units.find(unit => unit.itemKey === itemKey)
}

/** The unit that now owns a date the caller used to address. */
function survivor(store: Store, itemKey: string, day: string): WorktimeUnit | undefined {
  return store.units.find(unit => unit.itemKey === itemKey && unit.start <= day && day <= unit.end)
    ?? store.units.find(unit => unit.itemKey === itemKey)
}

/** Register durable planning and verified task-creation routes within the workboard. */
export function registerWorktime(ctx: Context, deps: Dependencies): void {
  const hash = createHash('sha256').update(deps.scope).digest('hex').slice(0, 16)
  const file = deps.dataFile || join(process.env.DSH_HOME || join(homedir(), '.dsh'), 'tomato-worktime', `${hash}.json`)
  const load = async (): Promise<Store> => {
    let raw: string
    try { raw = await readFile(file, 'utf8') } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { version: 1, units: [] }
      throw error
    }
    const value = JSON.parse(raw) as Store
    if (value.version !== 1 || !Array.isArray(value.units) || (value.archivedUnits !== undefined && !Array.isArray(value.archivedUnits))) throw new Error('历史工时数据格式异常，已保留原文件')
    return value
  }
  const save = async (store: Store) => {
    await mkdir(dirname(file), { recursive: true, mode: 0o700 })
    const temp = `${file}.${randomUUID()}.tmp`
    await writeFile(temp, JSON.stringify(store, null, 2) + '\n', { mode: 0o600, flag: 'wx' })
    await rename(temp, file)
  }
  let queue: Promise<unknown> = Promise.resolve()
  const serial = <T,>(fn: () => Promise<T>): Promise<T> => {
    const next = queue.then(async () => {
      await mkdir(dirname(file), { recursive: true, mode: 0o700 })
      let lock
      try { lock = await open(`${file}.lock`, 'wx', 0o600) } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'EEXIST') throw new Error('工时记录正在由其他工作台修改，请稍后刷新；异常退出遗留锁需先核对创建结果')
        throw error
      }
      try { return await fn() } finally { await lock.close(); await unlink(`${file}.lock`) }
    })
    queue = next.catch(() => undefined)
    return next
  }
  const route = (path: string, method: string, action: (request: Request, query: URLSearchParams) => Promise<unknown>) => {
    ctx.effect(() => deps.server.register({ kind: 'exact', path, async handler(request, response) {
      const send = (status: number, value: unknown) => { response.statusCode = status; response.setHeader('content-type', 'application/json; charset=utf-8'); response.setHeader('cache-control', 'no-store'); response.end(JSON.stringify(value)) }
      if (request.method !== method) return send(405, { error: 'Method not allowed' })
      if (method !== 'GET' && deps.crossSite(request)) return send(403, { error: '拒绝跨站修改请求' })
      try { send(200, await action(request, new URL(request.url ?? path, 'http://localhost').searchParams)) }
      catch (error) { send(400, { error: error instanceof Error ? error.message : '工时操作失败' }) }
    } }), `tomato-board: ${path}`)
  }
  const taskBugs = createTaskBugService(deps.run, deps)
  // Per-instance read caches & in-flight deduplication to keep dialogs snappy without stale cross-test state.
  let cachedUser: { expiresAt: number; value: RecordValue } | null = null
  let userInFlight: Promise<RecordValue> | null = null
  const fieldsCache = new Map<string, { expiresAt: number; value: FieldDefinitionsResult }>()
  const fieldsInFlight = new Map<string, Promise<FieldDefinitionsResult>>()
  const storyInFlight = new Map<string, Promise<StoryContextResult>>()
  const readHelpers: ReadHelpers = {
    getUser() {
      const now = Date.now()
      if (cachedUser && cachedUser.expiresAt > now) return Promise.resolve(cachedUser.value)
      if (userInFlight) return userInFlight
      userInFlight = deps.run(['team', 'user', 'current'])
        .then(raw => {
          const value = record(raw)
          cachedUser = { expiresAt: Date.now() + 60_000, value }
          return value
        })
        .finally(() => { userInFlight = null })
      return userInFlight
    },
    getFields(workspace: string) {
      const now = Date.now()
      const hit = fieldsCache.get(workspace)
      if (hit && hit.expiresAt > now) return Promise.resolve(hit.value)
      const pending = fieldsInFlight.get(workspace)
      if (pending) return pending
      const promise = loadFieldDefinitions(deps.run, workspace)
        .then(value => {
          fieldsCache.set(workspace, { expiresAt: Date.now() + 5 * 60_000, value })
          return value
        })
        .finally(() => { fieldsInFlight.delete(workspace) })
      fieldsInFlight.set(workspace, promise)
      return promise
    },
    getStory(itemKey: string) {
      const pending = storyInFlight.get(itemKey)
      if (pending) return pending
      const promise = storyContext(deps.run, itemKey)
        .finally(() => { storyInFlight.delete(itemKey) })
      storyInFlight.set(itemKey, promise)
      return promise
    },
  }
  async function refreshRequirementTasks(store: Store, itemKey: string) {
    const group = [...store.units, ...(store.archivedUnits ?? [])].filter(unit => unit.itemKey === itemKey)
    if (!group.length) return
    const [context, user] = await Promise.all([readHelpers.getStory(itemKey), readHelpers.getUser()])
    const tasks: WorktimeUnit['tasks'] = []
    const seenKeys = new Set<string>()
    for (let page = 1; ; page++) {
      if (page > 100) throw new Error('需求下 Task 过多，无法完整核对')
      const payload = record(await deps.run(['team', 'item', 'search', '--iql', `${scheduledTaskIql} and ancestors in ${JSON.stringify([text(context.story.objectId ?? context.story.itemId)])}`,
        '--fields', 'key,name,assignee,DateSDate,qiwangwanchengriqi,planStoryPoint', '--page', String(page), '--size', '50']))
      if (!Array.isArray(payload.items)) throw new Error('读取需求 Task 失败，不能使用本地记录计算工时')
      const uniqueKeys: string[] = []
      for (const raw of payload.items) {
        const key = text(record(raw).key)
        if (!keyPattern.test(key) || seenKeys.has(key)) continue
        seenKeys.add(key)
        uniqueKeys.push(key)
      }
      const parentId = text(context.story.objectId ?? context.story.itemId)
      for (let offset = 0; offset < uniqueKeys.length; offset += 6) {
        const batch = uniqueKeys.slice(offset, offset + 6)
        const details = await Promise.all(batch.map(async key => ({ key, remote: record(await deps.run(['team', 'item', 'view', key])) })))
        for (const { key, remote } of details) {
          const values = fieldValues(remote)
          if (!isScheduledTask(text(remote.itemType)) || !list(values.assignee).map(record).some(owner =>
            (text(user.userId) && text(owner.objectId ?? owner.value) === text(user.userId)) || (text(user.username) && text(owner.username) === text(user.username)))) continue
          const parent = record(remote.ancestor)
          const ancestors = list(remote.ancestors).map(value => text(record(value).objectId ?? value))
          if (text(parent.objectId) ? text(parent.objectId) !== parentId : ancestors.length !== 1 || ancestors[0] !== parentId) continue
          const start = localDate(values.DateSDate); const end = localDate(values.qiwangwanchengriqi)
          const days = Number(values.planStoryPoint)
          if (!start || !end || end < start || !Number.isFinite(days) || days <= 0) continue
          const journal = group.flatMap(unit => unit.tasks).find(task => task.itemKey === key)
          tasks.push({ stage: journal?.stage ?? 'develop', itemType: text(remote.itemType), itemKey: key, title: text(remote.name), start, end, days, status: 'created',
            ...(journal?.start === start && journal.end === end && journal.days === days && journal.allocationSlots ? { allocationSlots: [...journal.allocationSlots] } : {}) })
        }
      }
      if (payload.items.length < 50 || payload.nextPageIndex === -1) break
    }
    // Keep evidence of previous submissions separately from live snapshots.
    const journals = group.filter(unit => unit.tasks.some(task => task.status !== 'pending'))
    for (const unit of journals) {
      if (!store.creationHistory?.some(previous => previous.id === unit.id && previous.revision === unit.revision && JSON.stringify(previous.tasks) === JSON.stringify(unit.tasks))) {
        store.creationHistory = [...(store.creationHistory ?? []), { ...unit, tasks: [...unit.tasks] }]
      }
    }
    for (const unit of group) unit.tasks = []
    for (const task of tasks) (store.units.find(unit => unit.itemKey === itemKey && unit.start <= task.start && task.start <= unit.end) ?? group[0]!).tasks.push(task)
  }
  route('/api/tomato-board/worktime/requirements', 'GET', async (_, query) => searchRequirements(deps.run, query.get('q') ?? ''))
  const reportTask = createTaskReportService(deps.run)
  route('/api/tomato-board/worktime/report-options', 'GET', async () => loadTaskReportConstraints(deps.run))
  route('/api/tomato-board/worktime/report', 'POST', async request => {
    const input = await body(request)
    const start = String(input.start ?? ''); const end = String(input.end ?? '')
    if (datesBetween(start, end).length !== 7) throw new Error('请选择完整的一周')
    if (!Array.isArray(input.tasks) || !input.tasks.length || input.tasks.length > 100) throw new Error('请选择 1–100 个 Task')
    const tasks = input.tasks.map(value => record(value) as unknown as TaskReportInput)
    if (new Set(tasks.map(task => task.itemKey)).size !== tasks.length) throw new Error('Task 不可重复选择')
    const allocation = suggestReportDays(tasks.map(task => ({ itemKey: task.itemKey, start: task.expectedStart, end: task.expectedEnd })), start)
    if (allocation.conflicts.length) throw new Error(`${allocation.conflicts.map(value => value.date).join('、')} 有超过两个 Task，最小单位为 0.5 人天，请减少本次选择或调整排期`)
    return serial(async () => {
      const store = await load()
      const user = record(await deps.run(['team', 'user', 'current']))
      const constraints = await loadTaskReportConstraints(deps.run)
      const results = []
      try {
        for (const task of tasks) {
          if (store.taskOperations?.some(operation => operation.itemKey === task.itemKey)
            || store.groupOperations?.some(operation => operation.tasks.some(value => value.itemKey === task.itemKey))) {
            results.push({ itemKey: task.itemKey, outcome: 'failed', currentStatus: '', steps: [], fieldsWritten: false, error: '上次 Task 操作结果待核对，请先核对番茄' })
            continue
          }
          results.push(await reportTask(task, user, start, end, constraints))
        }
        return { results }
      } finally { deps.invalidate() }
    })
  })
  route('/api/tomato-board/worktime/task-bug-counts', 'POST', async request => {
    const input = await body(request)
    if (!Array.isArray(input.itemKeys)) throw new Error('缺少 Task 编号列表')
    return taskBugs.counts(input.itemKeys as string[])
  })
  route('/api/tomato-board/worktime/task-bugs', 'GET', async (_, query) => taskBugs.load(query.get('itemKey') ?? '', query.get('q')?.trim() ?? ''))
  route('/api/tomato-board/worktime/task-bug', 'POST', async request => {
    const input = await body(request)
    return serial(() => taskBugs.link(String(input.itemKey ?? ''), String(input.bugKey ?? '')))
  })
  route('/api/tomato-board/worktime', 'GET', async (_, query) => {
    const store = await load()
    const assignee = query.get('assignee')
    if (!assignee || assignee === 'currentUser()') {
      const itemKey = query.get('itemKey')
      if (itemKey) {
        if (!keyPattern.test(itemKey)) throw new Error('无效的需求编号')
        await refreshRequirementTasks(store, itemKey)
        return { units: store.units.filter(unit => unit.itemKey === itemKey), archivedUnits: (store.archivedUnits ?? []).filter(unit => unit.itemKey === itemKey) }
      }
      // Calendar plans are local. Remote Task snapshots are fetched separately,
      // and allocation dialogs explicitly reconcile only the opened requirement.
      return { ...store, units: store.units.map(unit => ({ ...unit, tasks: [] })), archivedUnits: (store.archivedUnits ?? []).map(unit => ({ ...unit, tasks: [] })), creationHistory: undefined }
    }
    if (assignee !== 'currentUser()' && !/^[A-Za-z0-9_.@-]{1,128}$/u.test(assignee)) throw new Error('无效的负责人')
    // Local plans belong to the current login; another user is read-only and shows only remote tasks.
    return { ...store, units: [], archivedUnits: [], creationHistory: undefined }
  })
  route('/api/tomato-board/worktime/metadata', 'GET', async (_, query) => (await metadata(deps.run, query.get('itemKey') ?? '', readHelpers)).data)
  // The Task-category list belongs to the selected cost attribution, so it is
  // read from Tomato instead of a fixed local shortlist.
  route('/api/tomato-board/worktime/categories', 'GET', async (_, query) => {
    const itemKey = query.get('itemKey') ?? ''
    if (!keyPattern.test(itemKey)) throw new Error('无效的需求编号')
    return categoriesFor(deps.run, itemKey, (query.get('cost') ?? '').trim(), readHelpers)
  })
  route('/api/tomato-board/worktime/ranges', 'POST', async request => {
    const input = await body(request)
    const itemKey = String(input.itemKey ?? '')
    const ranges = list(input.ranges).map(value => validateUnit({ ...record(value), itemKey }))
    if (!keyPattern.test(itemKey) || !Array.isArray(input.ranges) || new Set(ranges.map(range => range.id)).size !== ranges.length) throw new Error('请选择有效且不重复的时间段')
    return serial(async () => {
      const store = await load()
      if (store.groupOperations?.some(operation => operation.itemKey === itemKey)) throw new Error('需求上次移动结果待核对，请先核对番茄')
      const group = store.units.filter(unit => unit.itemKey === itemKey)
      const claims = list(input.units).map(record)
      if (group.length !== claims.length || group.some(unit => !claims.some(claim => claim.id === unit.id && claim.revision === unit.revision))) throw new Error('安排已变化，请刷新后编辑')
      await refreshRequirementTasks(store, itemKey)
      const removed = group.filter(unit => !ranges.some(range => range.id === unit.id))
      freezeAllocations(store, itemKey)
      if (removed.some(unit => unit.tasks.length)) store.archivedUnits = [...(store.archivedUnits ?? []), ...removed.filter(unit => unit.tasks.length)]
      if (!ranges.length) {
        store.units = store.units.filter(unit => unit.itemKey !== itemKey)
        await save(store)
        return { units: [] }
      }
      const { story, workspace, assignees } = await storyContext(deps.run, itemKey)
      const next = ranges.map(range => {
        const existing = store.units.find(unit => unit.id === range.id)
        if (existing && existing.itemKey !== itemKey) throw new Error('时间段编号已被其他需求使用')
        if (existing && unitHasCreatedTasks(existing, store.units)) {
          if (existing.start !== range.start || existing.end !== range.end) throw new Error('已创建 Task 的时间段不能改动日期')
          return existing
        }
        return { ...existing, ...range, title: text(story.name), workspace, tasks: existing?.tasks ?? [],
          assignees: assignees.flatMap(user => [text(user.username), text(user.objectId)]).filter(Boolean),
          cost: String(input.cost ?? existing?.cost ?? ''), team: String(input.team ?? existing?.team ?? ''), category: String(input.category ?? existing?.category ?? ''),
          revision: (existing?.revision ?? 0) + 1, updatedAt: new Date().toISOString(),
        }
      })
      store.units = [...store.units.filter(unit => unit.itemKey !== itemKey), ...next]
      // Merge only after every edit is applied, so absorbed ids cannot be recreated.
      mergeRanges(store, itemKey)
      await save(store)
      return { units: store.units.filter(unit => unit.itemKey === itemKey) }
    })
  })
  route('/api/tomato-board/worktime/unit', 'POST', async request => {
    const input = await body(request)
    const unit = validateUnit(input)
    return serial(async () => {
      const store = await load()
      if (store.groupOperations?.some(operation => operation.itemKey === unit.itemKey)) throw new Error('需求上次移动结果待核对，请先核对番茄')
      const existing = store.units.find(value => value.id === unit.id)
      freezeAllocations(store, unit.itemKey)
      if (existing && existing.itemKey !== unit.itemKey) throw new Error('需求安排不可替换，请新增安排')
      if (!existing && input.revision !== undefined) throw new Error('安排已发生变化，请刷新后编辑')
      if (existing && existing.revision !== input.revision) throw new Error('安排已发生变化，请刷新后编辑')
      if (existing && unitHasCreatedTasks(existing, store.units)) throw new Error('已创建 Task 的时间段不能改动日期；请新增安排以保留历史')
      const { story, workspace, assignees } = await storyContext(deps.run, unit.itemKey)
      // Tasks are allocated for the whole requirement at creation time, so a
      // date unit only stores its range and inherited creation metadata.
      const value: WorktimeUnit = { ...unit, title: text(story.name), workspace, tasks: existing?.tasks ?? [], assignees: assignees.flatMap(user => [text(user.username), text(user.objectId)]).filter(Boolean), revision: (existing?.revision ?? 0) + 1, updatedAt: new Date().toISOString(),
        ...Object.fromEntries(['cost', 'team', 'category'].filter(key => typeof input[key] === 'string').map(key => [key, input[key]])),
      }
      if (existing) store.units[store.units.indexOf(existing)] = value
      else store.units.push(value)
      mergeRanges(store, value.itemKey)
      await save(store)
      return { unit: survivor(store, value.itemKey, value.start) ?? value }
    })
  })
  route('/api/tomato-board/worktime/delete', 'POST', async () => {
    throw new Error('需求安排不可删除，请对具体 Task 执行删除操作')
  })
  /** Verify ownership and the version of a remote Task before writing dates. */
  async function ownedTask(itemKey: string, start: string, end: string, user: RecordValue) {
    const raw = record(await deps.run(['team', 'item', 'view', itemKey]))
    if (!isScheduledTask(text(raw.itemType))) throw new Error('只允许对 Task 或跟踪任务同步日期或删除')
    const values = fieldValues(raw)
    if (!list(values.assignee).map(record).some(owner =>
      (text(user.userId) && text(owner.objectId ?? owner.value) === text(user.userId))
      || (text(user.username) && text(owner.username) === text(user.username)))) throw new Error('只能修改当前登录用户负责的 Task')
    if (localDate(values.DateSDate) !== start || localDate(values.qiwangwanchengriqi) !== end) throw new Error('Task 日期已变化，请刷新后重试')
    return values
  }
  async function writeTaskDates(itemKey: string, start: string, end: string) {
    await deps.run(['team', 'item', 'edit', itemKey, '--values', JSON.stringify({ DateSDate: timestamp(start), qiwangwanchengriqi: timestamp(end) })])
    const actual = fieldValues(await deps.run(['team', 'item', 'view', itemKey]))
    if (localDate(actual.DateSDate) !== start || localDate(actual.qiwangwanchengriqi) !== end) throw new Error('计划日期回读不一致')
  }
  /** Persist each requirement-owned Task immediately, so a later failure cannot hide completed writes. */
  async function syncRequirementTask(store: Store, itemKey: string, start: string, end: string) {
    const local = [...store.units, ...(store.archivedUnits ?? [])].flatMap(unit => unit.tasks.map(task => ({ unit, task }))).filter(value => value.task.itemKey === itemKey)
    const operation = { itemKey, action: 'move', start, end, startedAt: new Date().toISOString() }
    store.taskOperations = [...(store.taskOperations ?? []), operation]
    await save(store)
    try {
      await writeTaskDates(itemKey, start, end)
      for (const { task } of local) { task.start = start; task.end = end; delete task.allocationSlots }
      for (const { unit } of local) { unit.revision += 1; unit.updatedAt = new Date().toISOString() }
      store.taskOperations = (store.taskOperations ?? []).filter(value => value !== operation)
      await save(store)
    } catch (error) {
      if (commandRejected(error)) {
        store.taskOperations = (store.taskOperations ?? []).filter(value => value !== operation)
        await save(store)
      }
      throw error
    }
  }
  /** Map a range move/edge resize to Tasks wholly contained by that range. */
  function requirementTaskChanges(unit: WorktimeUnit, change: { action: 'move'; delta: number } | { action: 'resize'; start: string; end: string }) {
    return unit.tasks.flatMap(task => {
      if (task.status !== 'created' || !task.itemKey || task.start < unit.start || task.end > unit.end) return []
      let start = task.start; let end = task.end
      if (change.action === 'move') {
        start = addDays(start, change.delta); end = addDays(end, change.delta)
      } else if (change.start > unit.start) {
        // Expanding a range creates capacity only; shrinking keeps Tasks inside it.
        if (task.end < change.start) { start = change.start; end = change.start }
        else if (task.start < change.start) start = change.start
      } else if (change.end < unit.end) {
        if (task.start > change.end) { start = change.end; end = change.end }
        else if (task.end > change.end) end = change.end
      }
      return start === task.start && end === task.end ? [] : [{ itemKey: task.itemKey, expectedStart: task.start, expectedEnd: task.end, start, end }]
    })
  }
  route('/api/tomato-board/worktime/requirement', 'POST', async request => {
    const input = await body(request)
    if (!['move', 'resize'].includes(String(input.action))) throw new Error('无效的需求操作')
    if (input.action === 'move' && (!Number.isInteger(input.delta) || Math.abs(Number(input.delta)) > 366)) throw new Error('移动范围最多 366 天')
    if (input.action === 'resize') datesBetween(String(input.start ?? ''), String(input.end ?? ''))
    return serial(async () => {
      const store = await load()
      const group = store.units.filter(unit => unit.itemKey === input.itemKey && unit.id === input.id)
      freezeAllocations(store, String(input.itemKey))
      const claims = list(input.units).map(record)
      if (!group.length || claims.length !== group.length || group.some(unit => !claims.some(claim => claim.id === unit.id && claim.revision === unit.revision))) throw new Error('需求安排已变化，请刷新后重试')
      if (store.groupOperations?.some(operation => operation.itemKey === input.itemKey)) throw new Error('需求上次移动结果待核对，请先核对番茄')
      const change = input.action === 'move'
        ? { action: 'move' as const, id: String(input.id), delta: Number(input.delta) }
        : { action: 'resize' as const, id: String(input.id), start: String(input.start), end: String(input.end) }
      if (change.action === 'resize' && !group.some(unit => unit.id === change.id)) throw new Error('时间段不存在')
      const next = applyRequirementChange(group, change).map(unit => ({ ...unit, tasks: [...unit.tasks] }))
      const active = group.find(unit => unit.id === change.id)!
      const taskChanges = requirementTaskChanges(active, change)
      if (taskChanges.length) {
        if (store.taskOperations?.some(operation => taskChanges.some(task => task.itemKey === operation.itemKey))) throw new Error('相关 Task 上次同步结果待核对，请先核对番茄')
        const user = record(await deps.run(['team', 'user', 'current']))
        // Validate every owner and expected date before the first remote write.
        for (const task of taskChanges) await ownedTask(task.itemKey, task.expectedStart, task.expectedEnd, user)
        try {
          for (const task of taskChanges) await syncRequirementTask(store, task.itemKey, task.start, task.end)
        } catch (error) {
          throw new Error(`需求时间段未保存；已完成的 Task 改期已保留，请刷新后重试：${cliDetail(error)}`)
        }
      }
      for (const unit of next) datesBetween(unit.start, unit.end)
      for (const unit of next) { unit.revision += 1; unit.updatedAt = new Date().toISOString() }
      store.units = store.units.map(unit => next.find(value => value.id === unit.id) ?? unit)
      store.units = mergeRequirementRanges(store.units, String(input.itemKey))
      await save(store)
      return { units: store.units }
    })
  })
  route('/api/tomato-board/worktime/task', 'POST', async request => {
    const input = await body(request)
    const itemKey = String(input.itemKey ?? '')
    if (!keyPattern.test(itemKey) || !['move', 'delete'].includes(String(input.action))) throw new Error('无效的 Task 操作')
    if (input.action === 'delete' && input.confirm !== true) throw new Error('请确认将 Task 及其后代移入回收站')
    const start = String(input.start ?? ''); const end = String(input.end ?? '')
    if (input.action === 'move') datesBetween(start, end)
    return serial(async () => {
      const store = await load()
      const pending = store.taskOperations?.find(operation => operation.itemKey === itemKey)
      // The same write stays blocked: its outcome may be unknown. A different action
      // can proceed once a live read proves the previous write did not land.
      if (pending && pending.action === input.action && (input.action !== 'move' || (pending.start === start && pending.end === end))) throw new Error('该 Task 上次同步结果待核对，请先在番茄确认，不能重复提交')
      if (pending) {
        let remote: RecordValue | null
        try { remote = record(await deps.run(['team', 'item', 'view', itemKey])) } catch (error) {
          const message = error instanceof Error ? error.message : ''
          if (!/未找到|不存在|Not Found|not found/u.test(message)) throw new Error('该 Task 上次同步结果待核对，请先在番茄确认，不能重复提交')
          remote = null
        }
        const values = fieldValues(remote)
        const landed = pending.action === 'delete' ? !remote
          : Boolean(pending.start && pending.end && localDate(values.DateSDate) === pending.start && localDate(values.qiwangwanchengriqi) === pending.end)
        if (!remote && pending.action !== 'delete') throw new Error('该 Task 上次同步结果待核对，请先在番茄确认，不能重复提交')
        if (!landed && pending.action === 'move' && (!localDate(values.DateSDate) || !localDate(values.qiwangwanchengriqi))) throw new Error('该 Task 上次同步结果待核对，请先在番茄确认，不能重复提交')
        const localPending = [...store.units, ...(store.archivedUnits ?? [])].flatMap(unit => unit.tasks.map(task => ({ unit, task }))).filter(value => value.task.itemKey === itemKey)
        if (landed && pending.action === 'delete') {
          for (const { unit, task } of localPending) unit.tasks = unit.tasks.filter(value => value !== task)
        } else if (landed && pending.start && pending.end) {
          for (const { task } of localPending) { task.start = pending.start; task.end = pending.end; delete task.allocationSlots }
        }
        if (landed) for (const { unit } of localPending) { unit.revision += 1; unit.updatedAt = new Date().toISOString() }
        store.taskOperations = (store.taskOperations ?? []).filter(operation => operation !== pending)
        await save(store)
        if (landed && pending.action === 'delete' && input.action === 'delete') return { itemKey, action: input.action, start, end }
      }
      if (store.groupOperations?.some(operation => operation.tasks.some(task => task.itemKey === itemKey))) throw new Error('所属需求上次移动结果待核对，请先核对番茄')
      const user = record(await deps.run(['team', 'user', 'current']))
      await ownedTask(itemKey, String(input.expectedStart), String(input.expectedEnd), user)
      const local = [...store.units, ...(store.archivedUnits ?? [])].flatMap(unit => unit.tasks.map(task => ({ unit, task }))).filter(value => value.task.itemKey === itemKey)
      for (const key of new Set(local.map(({ unit }) => unit.itemKey))) freezeAllocations(store, key)
      const operation = { itemKey, action: String(input.action), ...(input.action === 'move' ? { start, end } : {}), startedAt: new Date().toISOString() }
      store.taskOperations = [...(store.taskOperations ?? []), operation]
      await save(store)
      try {
        if (input.action === 'delete') {
          await deps.run(['team', 'item', 'delete', itemKey, '--yes'])
          for (const { unit, task } of local) unit.tasks = unit.tasks.filter(value => value !== task)
        } else {
          await writeTaskDates(itemKey, start, end)
          for (const { task } of local) { task.start = start; task.end = end; delete task.allocationSlots }
          for (const key of new Set(local.map(({ unit }) => unit.itemKey))) freezeAllocations(store, key)
        }
        for (const { unit } of local) { unit.revision += 1; unit.updatedAt = new Date().toISOString() }
        store.taskOperations = store.taskOperations.filter(value => value !== operation)
        await save(store)
        deps.invalidate()
        return { itemKey, action: input.action, start, end }
      } catch (error) {
        // A rejected command did not change Tomato. Only an outcome that cannot be read stays journaled.
        if (commandRejected(error)) {
          store.taskOperations = (store.taskOperations ?? []).filter(value => value !== operation)
          await save(store)
          throw new Error(cliDetail(error))
        }
        throw new Error(`Task 同步结果待核对，请刷新并在番茄确认：${cliDetail(error)}`)
      }
    })
  })
  route('/api/tomato-board/worktime/create', 'POST', async request => {
    const input = await body(request)
    const claims = (list(input.units).length ? list(input.units) : typeof input.id === 'string' ? [{ id: input.id, revision: input.revision }] : []).map(raw => {
      const value = record(raw)
      return { id: String(value.id ?? ''), revision: Number(value.revision) }
    })
    if (!claims.length) throw new Error('缺少操作单元')
    return serial(async () => {
      const store = await load()
      const first = store.units.find(value => value.id === claims[0]!.id)
      if (!first) throw new Error('安排不存在，请先保存')
      if (store.groupOperations?.some(operation => operation.itemKey === first.itemKey)) throw new Error('需求上次移动结果待核对，请先核对番茄')
      // Claims select date capacity for this batch; confirmed Tasks consume slots
      // but remain intact when a range gains capacity and is allocated again.
      const batch = claims.map(claim => {
        const unit = store.units.find(value => value.id === claim.id)
        if (!unit || unit.itemKey !== first.itemKey || unit.revision !== claim.revision) throw new Error('安排已变化，请刷新后重试')
        return unit
      })
      await refreshRequirementTasks(store, first.itemKey)
      const group = store.units.filter(value => value.itemKey === first.itemKey)
      const dates = unitDates(batch)
      // A zero person-day stage means "not allocated": skip it instead of failing.
      const drafts = list(input.tasks).map(record).map(task => ({
        stage: String(task.stage ?? ''), title: String(task.title ?? ''), days: Number(task.days),
      })).filter(task => task.days !== 0)
      const existing = [...group, ...(store.archivedUnits ?? []).filter(unit => unit.itemKey === first.itemKey)].flatMap(unit => unit.tasks)
      freezeAllocations(store, first.itemKey)
      const tasks = allocateGroupTasks(dates, drafts, existing, unitDates([...group, ...(store.archivedUnits ?? []).filter(unit => unit.itemKey === first.itemKey)]))
      const meta = await metadata(deps.run, first.itemKey)
      const { options, context, taskAssignees, definitions } = meta
      const optionValue = (key: string, label: unknown) => {
        const match = options(key).find(option => option.label === label)
        if (!match) throw new Error(`请选择有效的 ${key}`)
        return [match.value]
      }
      const common: RecordValue = {
        view_project: [context.project], Dropdown2: optionValue('Dropdown2', input.cost), suoshutuandui: optionValue('suoshutuandui', input.team),
        Dropdown_task: optionValue('Dropdown_task', input.category),
        assignee: taskAssignees.map(userValue),
        ...(String(input.testCategory ?? '').trim() ? { Dropdown_test: optionValue('Dropdown_test', String(input.testCategory).trim()) } : {}),
        ...(sprintIds(context.fields.sprint).length ? { sprint: sprintIds(context.fields.sprint) } : {}),
      }
      // The plan dates and workload are the point of the record, so they may never
      // be dropped. Every other field is optional: when the create screen only
      // accepts a narrower range (for example the actual finish date of the
      // current sprint), it is omitted instead of failing the whole creation.
      const planKeys = new Set(['DateSDate', 'qiwangwanchengriqi', 'planStoryPoint'])
      const actualKeys = ['StoryPoint1', 'StartDate', 'ActualFinishTime']
      const actualLabels: Record<string, string> = { StoryPoint1: '实际工作量', StartDate: '实际开始时间', ActualFinishTime: '实际完成时间' }
      const prepared = tasks.map(task => {
        const values: RecordValue = { ...common, DateSDate: timestamp(task.start), qiwangwanchengriqi: timestamp(task.end), planStoryPoint: task.days,
          StoryPoint1: task.days, StartDate: timestamp(task.start), ActualFinishTime: timestamp(task.end) }
        const skipped = new Set<string>()
        const skippedLabels: string[] = []
        for (const field of definitions) {
          const key = String(field.key)
          if (field.required === true && !['name', 'workspace', 'itemType'].includes(key) && !(key in values)) throw new Error(`创建界面新增必填字段：${text(field.name)}，请先补充支持`)
          const value = values[key]
          const range = list(record(field.property).range)
          const outside = typeof value === 'number' && range.length === 2 && typeof range[0] === 'number' && typeof range[1] === 'number' && (value < range[0] || value > range[1])
          if (!outside) continue
          if (field.required === true || planKeys.has(key)) throw new Error(`${text(field.name)}允许范围为 ${localDate(range[0])}～${localDate(range[1])}，所选日期超出范围，无法创建 Task`)
          delete values[key]
          skipped.add(key)
          skippedLabels.push(text(field.name))
        }
        // The actual-work fields only persist together: without a writable actual
        // finish date the API silently drops the actual workload and start date.
        if (actualKeys.some(key => skipped.has(key))) {
          for (const key of actualKeys) {
            if (!(key in values)) continue
            delete values[key]
            if (skipped.has(key)) continue
            skipped.add(key)
            skippedLabels.push(actualLabels[key]!)
          }
        }
        if (skippedLabels.length) task.skipped = skippedLabels
        return { task, values, skipped }
      })
      // Each task belongs to the date unit its first day falls into.
      for (const unit of batch) unit.tasks = unit.tasks.filter(task => task.status === 'created')
      for (const task of tasks) (batch.find(unit => unit.start <= task.start && task.start <= unit.end) ?? batch[0]!).tasks.push(task)
      for (const unit of batch) {
        unit.project = context.project; unit.team = String(input.team); unit.cost = String(input.cost); unit.category = String(input.category)
        unit.revision += 1; unit.updatedAt = new Date().toISOString()
      }
      await save(store)
      let templates: Array<{ cost: string; category: string; test: string }> = []
      try {
        const recent = record(await deps.run(['team', 'item', 'search', '--iql', `类型 = Task and view_project = ${JSON.stringify(text(common.view_project))} order by 创建时间 desc`,
          '--size', '30', '--fields', 'key,Dropdown2,Dropdown_task,Dropdown_test']))
        const seen = new Set<string>()
        for (const raw of list(recent.items)) {
          const value = fieldValues(raw)
          const cost = text(value.Dropdown2); const category = text(value.Dropdown_task)
          const id = `${cost}\0${category}`
          if (!cost || !category || seen.has(id)) continue
          seen.add(id)
          templates.push({ cost, category, test: text(value.Dropdown_test) })
        }
      } catch { templates = [] }
      let chosen: { cost: string; category: string; test: string } | null = null
      const notices: string[] = []
      const cascadeCandidates = (values: RecordValue): RecordValue[] => {
        const requestedCost = text(values.Dropdown2); const requestedCategory = text(values.Dropdown_task)
        const attempts: RecordValue[] = []
        const push = (cost: string, category: string, test = '') => {
          if (!cost || !category || attempts.length >= 4 || attempts.some(item => text(item.Dropdown2) === cost && text(item.Dropdown_task) === category)) return
          const costOption = options('Dropdown2').find(option => option.label === cost || option.value === cost)
          const categoryOption = options('Dropdown_task').find(option => option.label === category || option.value === category)
          const next: RecordValue = { ...values, Dropdown2: [costOption?.value || cost], Dropdown_task: [categoryOption?.value || category] }
          if (test) next.Dropdown_test = [test]
          else delete next.Dropdown_test
          attempts.push(next)
        }
        if (chosen) push(chosen.cost, chosen.category, chosen.test)
        else push(requestedCost, requestedCategory)
        for (const template of templates) if (template.category === requestedCategory) push(template.cost, template.category, template.test)
        const rank = (category: string) => { const index = ['软件开发', '修复BUG', '售后支持', '事物任务', '事务任务', '项目管理'].indexOf(category); return index < 0 ? 99 : index }
        const fallbacks = [...templates.filter(template => rank(template.category) < 99),
          { cost: '售后', category: '售后支持', test: '' }, { cost: '售后', category: '事物任务', test: '' }, { cost: '交付', category: '软件开发', test: '' }, { cost: '主线产品', category: '软件开发', test: '' }]
        for (const template of fallbacks.sort((a, b) => rank(a.category) - rank(b.category))) push(template.cost, template.category, template.test)
        return attempts.length ? attempts : [values]
      }
      for (const { task, values, skipped } of prepared) {
        task.status = 'creating'
        await save(store)
        try {
          let created: RecordValue | undefined
          let used = values
          let lastError: unknown
          for (const candidate of cascadeCandidates(values)) {
            try {
              created = record(await deps.run(['team', 'item', 'create', '--workspace', context.workspace, '--item-type', 'Task', '--parent', first.itemKey, '--title', task.title, '--values', JSON.stringify(candidate)]))
              used = candidate
              lastError = undefined
              break
            } catch (error) {
              lastError = error
              if (!/数据不符合级联条件|字段必填/u.test(error instanceof Error ? error.message : '')) break
            }
          }
          if (!created) throw lastError instanceof Error ? lastError : new Error('创建失败')
          if (text(used.Dropdown2) !== text(values.Dropdown2) || text(used.Dropdown_task) !== text(values.Dropdown_task)) {
            chosen = { cost: text(used.Dropdown2), category: text(used.Dropdown_task), test: text(used.Dropdown_test) }
            for (const unit of batch) { unit.cost = chosen.cost; unit.category = chosen.category }
            const notice = `该项目不接受「${text(values.Dropdown2)} / ${text(values.Dropdown_task)}」，已改用「${chosen.cost} / ${chosen.category}」`
            if (!notices.includes(notice)) notices.push(notice)
          }
          Object.assign(values, used)
          const key = text(created.itemKey ?? created.key ?? record(created.result).itemKey)
          if (!keyPattern.test(key)) throw new Error('创建返回缺少事项编号，结果待核对')
          task.itemKey = key
          await save(store)
          const verified = record(await deps.run(['team', 'item', 'view', key]))
          let actual = fieldValues(verified)
          const actualPresent = (value: RecordValue) => Boolean(localDate(value.StartDate) || localDate(value.ActualFinishTime)
            || (value.StoryPoint1 != null && value.StoryPoint1 !== '' && Number(value.StoryPoint1) !== 0))
          // When the actual-finish range excludes the plan, Tomato may fill its
          // own default actual dates after we omitted the trio. Never accept those
          // defaults as real work: clear all three and verify the empty readback.
          if (actualKeys.some(field => skipped.has(field)) && actualPresent(actual)) {
            await deps.run(['team', 'item', 'edit', key, '--values', JSON.stringify({ StartDate: null, ActualFinishTime: null, StoryPoint1: null })])
            actual = fieldValues(await deps.run(['team', 'item', 'view', key]))
            if (actualPresent(actual)) throw new Error('番茄自动填入的实际日期未能清理，请核对 Task')
            const notice = `${key} 的实际日期超出可填范围，已清理番茄自动填入的默认值`
            if (!notices.includes(notice)) notices.push(notice)
          }
          const ancestors = list(verified.ancestors).map(value => text(record(value).objectId ?? value))
          if (!ancestors.includes(text(context.story.objectId ?? context.story.itemId))) throw new Error('父故事校验失败')
          const checks: Array<[string, boolean]> = [
            ['name', text(verified.name) === task.title],
            ['view_project', text(actual.view_project) === text(values.view_project)],
            ['sprint', !('sprint' in values) || JSON.stringify(sprintIds(actual.sprint)) === JSON.stringify(sprintIds(values.sprint))],
            ['Dropdown2', text(actual.Dropdown2) === text(values.Dropdown2)],
            ['suoshutuandui', text(actual.suoshutuandui) === text(values.suoshutuandui)],
            ['Dropdown_task', text(actual.Dropdown_task) === text(values.Dropdown_task)],
            ['planStoryPoint', Number(actual.planStoryPoint) === task.days],
            ['DateSDate', localDate(actual.DateSDate) === task.start],
            ['qiwangwanchengriqi', localDate(actual.qiwangwanchengriqi) === task.end],
          ]
          const broken = checks.find(([field, ok]) => !ok && !skipped.has(field))
          if (broken) throw new Error(`Task ${broken[0]} 回读校验失败`)
          // Actual-work fields may be dropped by the API even when we sent them.
          const readBackActual: Array<[string, boolean]> = [
            ['StoryPoint1', Number(actual.StoryPoint1) === task.days],
            ['StartDate', localDate(actual.StartDate) === task.start],
            ['ActualFinishTime', localDate(actual.ActualFinishTime) === task.end],
          ]
          for (const [field, ok] of readBackActual) {
            if (ok || skipped.has(field)) continue
            skipped.add(field)
            task.skipped = [...(task.skipped ?? []), actualLabels[field]!]
          }
          const owners = list(actual.assignee).map(value => text(record(value).objectId ?? record(value).value))
          if (owners.length !== taskAssignees.length || !taskAssignees.every(user => owners.includes(text(user.objectId)))) throw new Error('Task 负责人回读校验失败')
          task.status = 'created'
        } catch (error) {
          task.status = 'uncertain'; task.error = cliDetail(error)
          await save(store)
          return { unit: first, units: group, error: `已保留创建记录，请核对后处理：${task.error}` }
        }
        await save(store)
      }
      deps.invalidate()
      return { unit: first, units: group, ...(notices.length ? { notice: notices.join('；') } : {}) }
    })
  })
  route('/api/tomato-board/worktime/history', 'GET', async (_, query) => {
    const start = query.get('start') ?? ''; const end = query.get('end') ?? ''
    datesBetween(start, end)
    const assignee = query.get('assignee') || 'currentUser()'
    if (assignee !== 'currentUser()' && !/^[A-Za-z0-9_.@-]{1,128}$/u.test(assignee)) throw new Error('无效的负责人')
    const owner = assignee === 'currentUser()' ? assignee : JSON.stringify(assignee)
    const iql = `负责人 in [${owner}] and ${scheduledTaskIql} and DateSDate <= ${JSON.stringify(end)} and qiwangwanchengriqi >= ${JSON.stringify(start)}`
    const candidates = new Set<string>()
    let seen = 0
    let truncated = false
    for (let page = 1; page <= 100; page += 1) {
      const payload = record(await deps.run(['team', 'item', 'search', '--iql', iql, '--page', String(page), '--size', '50', '--fields', 'key,name,status,DateSDate,qiwangwanchengriqi,planStoryPoint,StartDate,ActualFinishTime,StoryPoint1']))
      const rows = list(payload.items)
      for (const raw of rows) candidates.add(text(record(raw).key ?? record(raw).itemKey))
      seen += rows.length
      const total = Number(payload.count ?? payload.total)
      if (!rows.length || (Number.isFinite(total) ? seen >= total : rows.length < 50)) break
      if (page === 100) truncated = true
    }
    // Search indexes can retain an old owner/status. Verify live details before
    // allowing a search result to become an editable calendar Task.
    const user = assignee === 'currentUser()' ? record(await deps.run(['team', 'user', 'current'])) : { username: assignee, userId: assignee }
    const keys = [...candidates].filter(key => keyPattern.test(key))
    const tasks: Array<{ itemKey: string; title: string; status: string; start: string; end: string; days: number; itemType: string; actualDays: number | null; actualStart: string; actualEnd: string }> = []
    let cursor = 0
    await Promise.all(Array.from({ length: Math.min(4, keys.length) }, async () => {
      while (cursor < keys.length) {
        const itemKey = keys[cursor++]!
        const item = record(await deps.run(['team', 'item', 'view', itemKey]))
        const value = fieldValues(item)
        if (!isScheduledTask(text(item.itemType)) || !list(value.assignee).map(record).some(owner =>
          (text(user.userId) && text(owner.objectId ?? owner.value) === text(user.userId))
          || (text(user.username) && text(owner.username) === text(user.username)))) continue
        const taskStart = localDate(value.DateSDate); const taskEnd = localDate(value.qiwangwanchengriqi)
        if (!taskStart || !taskEnd || taskStart > taskEnd || taskStart > end || taskEnd < start) continue
        tasks.push({ itemKey, itemType: text(item.itemType), title: text(item.name ?? item.title), status: text(item.status), start: taskStart, end: taskEnd, days: Number(value.planStoryPoint) || 0,
          actualDays: value.StoryPoint1 == null ? null : Number(value.StoryPoint1), actualStart: localDate(value.StartDate), actualEnd: localDate(value.ActualFinishTime) })
      }
    }))
    tasks.sort((a, b) => a.start.localeCompare(b.start) || a.itemKey.localeCompare(b.itemKey))
    return { tasks, ...(truncated ? { truncated: true } : {}) }
  })
}
