#!/usr/bin/env node
/**
 * Tomato Studio MCP App Server (SEP-1865 / Antigravity UI Plugin).
 *
 * Zero runtime dependencies (pure Node.js built-ins).
 * Reuses plugins/tomato-board's compiled backend (./tomato-backend.mjs)
 * by providing an in-memory webServer router matching exact & prefix routes.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { createHash } from 'node:crypto'
import readline from 'node:readline'
import { fileURLToPath } from 'node:url'
import { apply as applyTomatoBoard } from './tomato-backend.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const APP_URI = 'ui://tomato-board/app.html'
const APP_MIME = 'text/html;profile=mcp-app'
const PROTOCOL_VERSION = '2024-11-05'
const MAX_BODY_BYTES = 8 * 1024 * 1024

function parseArgs(argv) {
  let dataDir = ''
  for (const arg of argv) {
    if (arg.startsWith('--data-dir=')) dataDir = arg.slice('--data-dir='.length).trim()
    else if (arg.startsWith('--data_dir=')) dataDir = arg.slice('--data_dir='.length).trim()
  }
  return {
    dataDir: dataDir ? resolve(dataDir) : join(homedir(), '.gemini', 'config', 'plugins', 'tomato-board', 'data'),
  }
}

const { dataDir } = parseArgs(process.argv.slice(2))
const prefsFile = join(dataDir, 'prefs.json')
const workspacesFile = join(dataDir, 'workspaces.json')

function ensureDir(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })
}

function readJsonFile(filePath, fallback) {
  try {
    if (!existsSync(filePath)) return fallback
    return JSON.parse(readFileSync(filePath, 'utf8'))
  } catch {
    return fallback
  }
}

function writeJsonAtomic(filePath, value) {
  ensureDir(dirname(filePath))
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`
  writeFileSync(tmp, JSON.stringify(value, null, 2) + '\n', 'utf8')
  renameSync(tmp, filePath)
}

function workspaceIdForPath(repoPath) {
  return 'ws-' + createHash('sha1').update(repoPath).digest('hex').slice(0, 12)
}

function isGitRepo(dirPath) {
  try {
    return existsSync(join(dirPath, '.git'))
  } catch {
    return false
  }
}

function findGitRoot(startDir) {
  let current = resolve(startDir)
  for (let depth = 0; depth < 8; depth += 1) {
    if (isGitRepo(current)) return current
    const parent = dirname(current)
    if (parent === current) break
    current = parent
  }
  return null
}

function scanGitRepos(rootDir, limit = 12) {
  const found = []
  const seen = new Set()
  const add = (dirPath) => {
    const resolved = resolve(dirPath)
    if (seen.has(resolved) || found.length >= limit) return
    if (!isGitRepo(resolved)) return
    seen.add(resolved)
    found.push({
      workspaceId: workspaceIdForPath(resolved),
      title: basename(resolved),
      path: resolved,
    })
  }
  if (rootDir && existsSync(rootDir)) {
    add(rootDir)
    let entries = []
    try {
      entries = readdirSync(rootDir, { withFileTypes: true })
    } catch {
      entries = []
    }
    for (const entry of entries) {
      if (found.length >= limit) break
      if (!entry.isDirectory()) continue
      if (entry.name.startsWith('.')) continue
      if (['Library', 'Applications', 'Movies', 'Music', 'Pictures', 'Public', 'Desktop', 'Documents', 'Downloads', 'node_modules'].includes(entry.name)) {
        continue
      }
      add(join(rootDir, entry.name))
    }
  }
  return found
}

function loadPrefs() {
  const raw = readJsonFile(prefsFile, {})
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const clean = {}
  for (const [k, v] of Object.entries(raw)) {
    if (typeof v === 'string') clean[k] = v
  }
  return clean
}

function savePrefs(patch = {}, remove = []) {
  const current = loadPrefs()
  if (patch && typeof patch === 'object' && !Array.isArray(patch)) {
    for (const [k, v] of Object.entries(patch)) {
      if (typeof k !== 'string' || !k) continue
      if (v === null || v === undefined) delete current[k]
      else current[k] = String(v)
    }
  }
  if (Array.isArray(remove)) {
    for (const k of remove) {
      if (typeof k === 'string') delete current[k]
    }
  }
  writeJsonAtomic(prefsFile, current)
  return current
}

function loadWorkspaces() {
  if (!existsSync(workspacesFile)) {
    const seeded = []
    const seen = new Set()
    const cwdRepo = findGitRoot(process.cwd())
    if (cwdRepo) {
      seen.add(cwdRepo)
      seeded.push({ workspaceId: workspaceIdForPath(cwdRepo), title: basename(cwdRepo), path: cwdRepo })
    }
    for (const repo of scanGitRepos(homedir(), 12)) {
      if (!seen.has(repo.path) && seeded.length < 12) {
        seen.add(repo.path)
        seeded.push(repo)
      }
    }
    if (seeded.length > 0) writeJsonAtomic(workspacesFile, seeded)
    return seeded
  }
  const raw = readJsonFile(workspacesFile, [])
  if (!Array.isArray(raw)) return []
  return raw.filter(item => item && typeof item.workspaceId === 'string' && typeof item.title === 'string' && typeof item.path === 'string')
}

function saveWorkspaces(list) {
  writeJsonAtomic(workspacesFile, list)
  return list
}

// In-memory webServer router mounted onto plugins/tomato-board's compiled apply()
const exactRoutes = new Map()
const prefixRoutes = []
const allowedRoots = new Set([homedir(), '/tmp'])

function refreshAllowedRoots(workspaces) {
  allowedRoots.add(homedir())
  allowedRoots.add('/tmp')
  for (const ws of workspaces) {
    if (ws?.path) allowedRoots.add(dirname(resolve(ws.path)))
  }
}

const initialWorkspaces = loadWorkspaces()
refreshAllowedRoots(initialWorkspaces)

const mockWebServer = {
  register(route) {
    if (route.kind === 'exact') {
      exactRoutes.set(route.path, route.handler)
      return () => { exactRoutes.delete(route.path) }
    }
    prefixRoutes.push(route)
    prefixRoutes.sort((a, b) => b.path.length - a.path.length)
    return () => {
      const idx = prefixRoutes.indexOf(route)
      if (idx >= 0) prefixRoutes.splice(idx, 1)
    }
  },
}

const mockCtx = {
  get(key) {
    if (key === 'webServer') return mockWebServer
    return undefined
  },
  effect(fn) {
    return fn()
  },
}

const backendConfig = {
  executable: process.env.TOMATO_CLI_EXECUTABLE || 'gitee',
  profile: process.env.TOMATO_PROFILE || 'osc',
  iql: process.env.TOMATO_IQL || '',
  tomatoOrigin: process.env.TOMATO_ORIGIN || 'https://osc.gitee.work',
  tomatoTenant: process.env.TOMATO_TENANT || 'xly-poc',
  ...(process.env.TOMATO_WORKTIME_DATA_FILE ? { worktimeDataFile: process.env.TOMATO_WORKTIME_DATA_FILE } : {}),
  prAssistant: {
    allowedRoots: [...allowedRoots],
  },
}

applyTomatoBoard(mockCtx, backendConfig)

function findHandler(urlPath) {
  const pathname = new URL(urlPath, 'http://localhost').pathname
  const exact = exactRoutes.get(pathname)
  if (exact) return exact
  for (const route of prefixRoutes) {
    if (pathname === route.path || pathname.startsWith(`${route.path}/`)) return route.handler
  }
  return null
}

async function dispatchApi(method = 'GET', pathWithQuery = '', body = undefined) {
  if (typeof pathWithQuery !== 'string' || !pathWithQuery.startsWith('/api/tomato-board/')) {
    return { status: 400, ok: false, data: { error: 'Invalid API path' }, headers: {} }
  }
  const normalizedMethod = String(method || 'GET').toUpperCase()
  const handler = findHandler(pathWithQuery)
  if (!handler) {
    return { status: 404, ok: false, data: { error: `Unknown route: ${pathWithQuery}` }, headers: {} }
  }

  const rawBody = body === undefined || body === null
    ? ''
    : typeof body === 'string'
      ? body
      : JSON.stringify(body)

  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return { status: 413, ok: false, data: { error: 'Request body too large' }, headers: {} }
  }

  const listeners = new Map()
  const req = {
    method: normalizedMethod,
    url: pathWithQuery,
    headers: {
      host: 'localhost',
      accept: 'application/json',
      'content-type': 'application/json',
    },
    on(event, fn) {
      if (!listeners.has(event)) listeners.set(event, [])
      listeners.get(event).push(fn)
      return req
    },
  }

  let finished = false
  let resolveDone
  const donePromise = new Promise((resolveFn) => { resolveDone = resolveFn })
  const headers = {}
  const chunks = []
  const res = {
    statusCode: 200,
    setHeader(name, value) {
      headers[String(name).toLowerCase()] = String(value)
    },
    end(payload) {
      if (finished) return
      finished = true
      if (payload !== undefined && payload !== null) {
        chunks.push(typeof payload === 'string' ? payload : Buffer.from(payload).toString('utf8'))
      }
      resolveDone()
    },
  }

  const handlerPromise = Promise.resolve().then(() => handler(req, res)).catch((err) => {
    if (!finished) {
      res.statusCode = 500
      res.setHeader('content-type', 'application/json; charset=utf-8')
      res.end(JSON.stringify({ error: err instanceof Error ? err.message : String(err) }))
    }
  })

  // Emit body chunks asynchronously after handler attaches listeners.
  queueMicrotask(() => {
    if (rawBody) {
      const buf = Buffer.from(rawBody, 'utf8')
      for (const fn of listeners.get('data') ?? []) fn(buf)
    }
    for (const fn of listeners.get('end') ?? []) fn()
  })

  await Promise.race([
    Promise.all([handlerPromise, donePromise]),
    new Promise((_, reject) => setTimeout(() => reject(new Error('API timeout (120s)')), 120_000).unref()),
  ])

  const text = chunks.join('')
  let data = text
  const contentType = headers['content-type'] || ''
  if (contentType.includes('application/json') || (text && (text.startsWith('{') || text.startsWith('[')))) {
    try { data = JSON.parse(text) } catch { data = text }
  }
  return {
    status: res.statusCode,
    ok: res.statusCode >= 200 && res.statusCode < 300,
    data,
    headers,
  }
}

function resolveAppHtmlPath() {
  const override = (process.env.TOMATO_BOARD_APP_HTML || '').trim()
  if (override) return resolve(override)
  const pluginRoot = (process.env.TOMATO_BOARD_PLUGIN_ROOT || '').trim()
  if (pluginRoot) return join(resolve(pluginRoot), 'dist', 'app.html')
  return join(resolve(__dirname, '..'), 'dist', 'app.html')
}

const TOOLS = [
  {
    name: 'open_tomato_board',
    title: '番茄工作台',
    description: 'Open Tomato Studio (Apple-style Gitee Team/Tomato visual workbench): Kanban board, worktime calendar & weekly reporting, PR assistant, and team metrics.',
    inputSchema: {
      type: 'object',
      properties: {
        tab: {
          type: 'string',
          enum: ['board', 'worktime', 'pr', 'team'],
          description: 'Optional initial tab to open.',
        },
        assignee: {
          type: 'string',
          description: 'Optional assignee filter (e.g. currentUser() or username).',
        },
        search: {
          type: 'string',
          description: 'Optional initial search filter for the Kanban board.',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: { resourceUri: APP_URI },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: '番茄工作台', hideFloatingComposer: true },
          { type: 'global', title: '番茄工作台' },
        ],
      },
    },
  },
  {
    name: 'app_api',
    description: 'Internal app-only bridge for /api/tomato-board/* endpoints.',
    inputSchema: {
      type: 'object',
      properties: {
        method: { type: 'string' },
        path: { type: 'string' },
        body: {},
      },
      required: ['path'],
    },
    _meta: { ui: { visibility: ['app'] } },
  },
  {
    name: 'app_prefs_get',
    description: 'Internal app-only tool to read persisted UI preferences.',
    inputSchema: { type: 'object', properties: {} },
    _meta: { ui: { visibility: ['app'] } },
  },
  {
    name: 'app_prefs_set',
    description: 'Internal app-only tool to persist UI preferences.',
    inputSchema: {
      type: 'object',
      properties: {
        patch: { type: 'object' },
        remove: { type: 'array', items: { type: 'string' } },
      },
    },
    _meta: { ui: { visibility: ['app'] } },
  },
  {
    name: 'app_workspaces_manage',
    description: 'Internal app-only tool to manage local git repositories for PR Assistant.',
    inputSchema: {
      type: 'object',
      properties: {
        action: { type: 'string', enum: ['list', 'add', 'remove', 'scan'] },
        path: { type: 'string' },
        title: { type: 'string' },
        workspaceId: { type: 'string' },
      },
      required: ['action'],
    },
    _meta: { ui: { visibility: ['app'] } },
  },
]

function manageWorkspaces(args) {
  const action = args.action
  const current = loadWorkspaces()
  if (action === 'list') {
    return { workspaces: current }
  }
  if (action === 'add') {
    const rawPath = typeof args.path === 'string' ? args.path.trim() : ''
    if (!rawPath) throw new Error('请输入本地仓库路径')
    const expanded = rawPath.startsWith('~/') ? join(homedir(), rawPath.slice(2)) : rawPath
    const resolved = resolve(expanded)
    if (!existsSync(resolved) || !statSync(resolved).isDirectory()) {
      throw new Error(`目录不存在：${resolved}`)
    }
    const gitRoot = findGitRoot(resolved)
    if (!gitRoot) throw new Error(`未在目录或其父目录中找到 Git 仓库：${resolved}`)
    const existing = current.find(w => resolve(w.path) === gitRoot)
    if (existing) return { workspaces: current, added: existing }
    const added = {
      workspaceId: workspaceIdForPath(gitRoot),
      title: typeof args.title === 'string' && args.title.trim() ? args.title.trim() : basename(gitRoot),
      path: gitRoot,
    }
    const next = [...current, added]
    refreshAllowedRoots(next)
    saveWorkspaces(next)
    return { workspaces: next, added }
  }
  if (action === 'remove') {
    const id = typeof args.workspaceId === 'string' ? args.workspaceId : ''
    const next = current.filter(w => w.workspaceId !== id)
    saveWorkspaces(next)
    return { workspaces: next }
  }
  if (action === 'scan') {
    const rawRoot = typeof args.path === 'string' && args.path.trim() ? args.path.trim() : homedir()
    const expanded = rawRoot.startsWith('~/') ? join(homedir(), rawRoot.slice(2)) : rawRoot
    const scanned = scanGitRepos(resolve(expanded), 20)
    const byPath = new Map(current.map(w => [resolve(w.path), w]))
    let addedCount = 0
    for (const repo of scanned) {
      if (!byPath.has(repo.path)) {
        byPath.set(repo.path, repo)
        addedCount += 1
      }
    }
    const next = [...byPath.values()]
    refreshAllowedRoots(next)
    saveWorkspaces(next)
    return { workspaces: next, addedCount }
  }
  throw new Error(`Unknown workspace action: ${action}`)
}

async function callTool(name, args) {
  if (name === 'open_tomato_board') {
    const initialTab = ['board', 'worktime', 'pr', 'team'].includes(args.tab) ? args.tab : 'board'
    const initialAssignee = typeof args.assignee === 'string' ? args.assignee.trim() : ''
    const initialSearch = typeof args.search === 'string' ? args.search : ''
    const prefs = loadPrefs()
    const workspaces = loadWorkspaces()
    const labelMap = { board: '事项看板', worktime: '任务日历', pr: 'PR 助手', team: '团队管理' }
    const text = `已打开番茄工作台（${labelMap[initialTab]}）${initialAssignee ? ` · 负责人：${initialAssignee}` : ''}${initialSearch ? ` · 搜索：${initialSearch}` : ''}。`
    return {
      text,
      structured: { initialTab, initialAssignee, initialSearch, prefs, workspaces },
      isError: false,
    }
  }
  if (name === 'app_api') {
    const result = await dispatchApi(args.method || 'GET', args.path, args.body)
    return {
      text: JSON.stringify(result),
      structured: result,
      isError: false,
    }
  }
  if (name === 'app_prefs_get') {
    const prefs = loadPrefs()
    return { text: JSON.stringify({ prefs }), structured: { prefs }, isError: false }
  }
  if (name === 'app_prefs_set') {
    const prefs = savePrefs(args.patch, args.remove)
    return { text: JSON.stringify({ prefs }), structured: { prefs }, isError: false }
  }
  if (name === 'app_workspaces_manage') {
    const data = manageWorkspaces(args)
    return { text: JSON.stringify(data), structured: data, isError: false }
  }
  throw new Error(`Unknown tool: ${name}`)
}

async function handleMessage(message) {
  const { id, method, params = {} } = message
  const isNotification = id === undefined || id === null

  if (method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {}, resources: {} },
        serverInfo: { name: 'tomato-board', version: '1.0.0' },
      },
    }
  }
  if (method === 'notifications/initialized' || method === 'initialized') {
    return null
  }
  if (method === 'ping') {
    return { jsonrpc: '2.0', id, result: {} }
  }
  if (method === 'resources/list') {
    return {
      jsonrpc: '2.0',
      id,
      result: {
        resources: [
          {
            uri: APP_URI,
            name: 'Tomato Studio',
            description: 'Apple-style Gitee Team (Tomato) visual workbench',
            mimeType: APP_MIME,
            _meta: { ui: { prefersBorder: false } },
          },
        ],
      },
    }
  }
  if (method === 'resources/read') {
    const uri = params?.uri
    if (uri !== APP_URI) {
      return { jsonrpc: '2.0', id, error: { code: -32002, message: `Unknown resource: ${uri}` } }
    }
    const htmlPath = resolveAppHtmlPath()
    if (!existsSync(htmlPath)) {
      return { jsonrpc: '2.0', id, error: { code: -32603, message: `UI bundle missing: ${htmlPath}` } }
    }
    const html = readFileSync(htmlPath, 'utf8')
    return {
      jsonrpc: '2.0',
      id,
      result: {
        contents: [
          {
            uri: APP_URI,
            mimeType: APP_MIME,
            text: html,
            _meta: { ui: { prefersBorder: false } },
          },
        ],
      },
    }
  }
  if (method === 'tools/list') {
    return { jsonrpc: '2.0', id, result: { tools: TOOLS } }
  }
  if (method === 'tools/call') {
    const toolName = params?.name
    const toolArgs = params?.arguments && typeof params.arguments === 'object' ? params.arguments : {}
    if (typeof toolName !== 'string' || !toolName) {
      return { jsonrpc: '2.0', id, error: { code: -32602, message: 'missing tool name' } }
    }
    try {
      const { text, structured, isError } = await callTool(toolName, toolArgs)
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text }],
          structuredContent: structured,
          isError,
        },
      }
    } catch (err) {
      const errObj = { error: err instanceof Error ? err.message : String(err) }
      return {
        jsonrpc: '2.0',
        id,
        result: {
          content: [{ type: 'text', text: JSON.stringify(errObj) }],
          structuredContent: errObj,
          isError: true,
        },
      }
    }
  }
  if (isNotification) return null
  return { jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity })
rl.on('line', (line) => {
  const trimmed = line.trim()
  if (!trimmed) return
  let message
  try {
    message = JSON.parse(trimmed)
  } catch (err) {
    process.stdout.write(JSON.stringify({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: `Parse error: ${err instanceof Error ? err.message : String(err)}` },
    }) + '\n')
    return
  }
  if (!message || typeof message !== 'object') {
    process.stdout.write(JSON.stringify({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32600, message: 'expected object' },
    }) + '\n')
    return
  }
  void handleMessage(message).then((response) => {
    if (response !== null) {
      process.stdout.write(JSON.stringify(response) + '\n')
    }
  })
})
