import type { App } from '@modelcontextprotocol/ext-apps'
import type { Context } from '@deepseek-ai/cordis'

export interface WorkspaceRecord {
  workspaceId: string
  title: string
  path: string
}

type Listener = () => void

class ReactiveList<T> {
  private snapshot: T
  private listeners = new Set<Listener>()
  constructor(initial: T) {
    this.snapshot = initial
  }
  getSnapshot = () => this.snapshot
  subscribe = (listener: Listener) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }
  set(next: T) {
    this.snapshot = next
    for (const listener of this.listeners) listener()
  }
}

export interface ApiToolResponse {
  status: number
  ok: boolean
  data: unknown
  headers: Record<string, string>
}

export function extractStructured<T>(result: unknown): T | null {
  if (!result || typeof result !== 'object') return null
  const r = result as { structuredContent?: unknown; content?: Array<{ type?: string; text?: string }> }
  if (r.structuredContent !== undefined) return r.structuredContent as T
  const firstText = r.content?.find(block => block?.type === 'text' && typeof block.text === 'string')?.text
  if (!firstText) return null
  try { return JSON.parse(firstText) as T } catch { return null }
}

const nativeFetch = window.fetch.bind(window)
const nativeOpen = window.open.bind(window)
const memoryStore = new Map<string, string>()

let installed = false

export function installAntigravityRuntime(app: App, initialPrefs: Record<string, string> = {}) {
  for (const [k, v] of Object.entries(initialPrefs)) {
    memoryStore.set(k, v)
  }
  if (installed) return
  installed = true

  // 1. Hydrated in-memory localStorage shim synced back to MCP server prefs.json
  const pendingPatch = new Map<string, string | null>()
  let flushTimer: number | null = null
  const scheduleFlush = () => {
    if (flushTimer !== null) return
    flushTimer = window.setTimeout(() => {
      flushTimer = null
      if (pendingPatch.size === 0) return
      const patch: Record<string, string | null> = {}
      const remove: string[] = []
      for (const [k, v] of pendingPatch) {
        if (v === null) remove.push(k)
        else patch[k] = v
      }
      pendingPatch.clear()
      void app.callServerTool({
        name: 'app_prefs_set',
        arguments: { patch, remove },
      }).catch(() => {})
    }, 300)
  }

  const storageShim: Storage = {
    get length() { return memoryStore.size },
    clear() {
      const keys = [...memoryStore.keys()]
      memoryStore.clear()
      for (const key of keys) pendingPatch.set(key, null)
      scheduleFlush()
    },
    getItem(key: string) {
      return memoryStore.has(key) ? memoryStore.get(key)! : null
    },
    key(index: number) {
      return [...memoryStore.keys()][index] ?? null
    },
    removeItem(key: string) {
      memoryStore.delete(key)
      pendingPatch.set(key, null)
      scheduleFlush()
    },
    setItem(key: string, value: string) {
      const str = String(value)
      memoryStore.set(key, str)
      pendingPatch.set(key, str)
      scheduleFlush()
    },
  }

  try {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      enumerable: true,
      get: () => storageShim,
    })
  } catch {
    // Opaque origin may reject redefining localStorage; ignore safely.
  }

  // 2. Intercept window.open for external http(s) links -> app.openLink
  try {
    window.open = ((url?: string | URL, target?: string, features?: string) => {
      const href = url ? String(url) : ''
      if (href.startsWith('http://') || href.startsWith('https://')) {
        void app.openLink({ url: href }).catch(() => {})
        return null
      }
      return nativeOpen(url, target, features)
    }) as typeof window.open
  } catch {
    // Ignore if window.open is non-writable.
  }

  // 3. Intercept /api/tomato-board/* fetch -> app.callServerTool("app_api")
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const rawUrl = typeof input === 'string'
      ? input
      : input instanceof URL
        ? input.pathname + input.search
        : input.url
    let pathWithQuery = rawUrl
    if (rawUrl.startsWith('http://') || rawUrl.startsWith('https://')) {
      try {
        const parsed = new URL(rawUrl)
        pathWithQuery = parsed.pathname + parsed.search
      } catch {
        pathWithQuery = rawUrl
      }
    }
    if (!pathWithQuery.startsWith('/api/tomato-board/')) {
      return nativeFetch(input, init)
    }

    const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase()
    const signal = init?.signal ?? (input instanceof Request ? input.signal : undefined)
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError')
    }

    let body: unknown = undefined
    if (init?.body !== undefined && init?.body !== null) {
      if (typeof init.body === 'string') {
        try { body = JSON.parse(init.body) } catch { body = init.body }
      } else {
        body = init.body
      }
    }

    const callPromise = app.callServerTool({
      name: 'app_api',
      arguments: { method, path: pathWithQuery, body },
    })

    const result = await (signal
      ? new Promise<unknown>((resolve, reject) => {
          const onAbort = () => reject(new DOMException('Aborted', 'AbortError'))
          signal.addEventListener('abort', onAbort, { once: true })
          callPromise.then(
            (val) => { signal.removeEventListener('abort', onAbort); resolve(val) },
            (err) => { signal.removeEventListener('abort', onAbort); reject(err) },
          )
        })
      : callPromise)

    const envelope = extractStructured<ApiToolResponse>(result)
    if (!envelope || typeof envelope.status !== 'number') {
      return new Response(JSON.stringify({ error: 'MCP tool returned invalid API envelope' }), {
        status: 502,
        headers: { 'content-type': 'application/json; charset=utf-8' },
      })
    }
    const payload = typeof envelope.data === 'string'
      ? envelope.data
      : JSON.stringify(envelope.data ?? {})
    const contentType = envelope.headers?.['content-type'] || 'application/json; charset=utf-8'
    return new Response(payload, {
      status: envelope.status,
      headers: { 'content-type': contentType },
    })
  }
}

export function hydratePrefsMemory(prefs: Record<string, string>) {
  for (const [k, v] of Object.entries(prefs)) {
    if (typeof v === 'string') memoryStore.set(k, v)
  }
}

export function createAntigravityCtx(initialWorkspaces: WorkspaceRecord[] = []) {
  const workspaceStore = new ReactiveList<{ items: WorkspaceRecord[] }>({ items: initialWorkspaces })
  const sessionStore = new ReactiveList({ ids: [] as string[], byId: {} as Record<string, unknown>, current: null as string | null })

  const ctx = {
    workspaces: { list: workspaceStore },
    sessions: {
      list: sessionStore,
      binding: () => undefined,
      open: () => {},
      create: async () => { throw new Error('Antigravity mode manages conversations through the host') },
    },
    layout: {
      selectPanel: () => {},
    },
    remote: {
      session: {
        modelCatalog: async () => ({ ok: false, error: { code: 'UNSUPPORTED', message: 'Use Antigravity conversation actions' } }),
        selectModel: async () => ({ ok: false, error: { code: 'UNSUPPORTED', message: 'Use Antigravity conversation actions' } }),
      },
    },
  }

  return {
    ctx: ctx as unknown as Context,
    setWorkspaces: (items: WorkspaceRecord[]) => workspaceStore.set({ items }),
    getWorkspaces: () => workspaceStore.getSnapshot().items,
  }
}
