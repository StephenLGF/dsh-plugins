import type { Context } from '@deepseek-ai/cordis'
import { analyze, InputError, loadMap, projectRoot } from './analyzer.ts'
import { aiGenerator, enrichWithAi } from './ai.ts'
import type { LlmService, ModelRoute } from './ai.ts'

export interface Config { allowedRoots?: string[]; provider?: string; model?: string }
interface Request {
  method?: string
  url?: string
  headers: Record<string, string | string[] | undefined>
}
interface Response {
  statusCode: number
  setHeader(name: string, value: string): void
  end(body?: string): void
}
interface WebServer {
  register(route: { kind: 'exact'; path: string; handler(request: Request, response: Response): Promise<void> }): () => void
}

function send(response: Response, status: number, value: unknown) {
  response.statusCode = status
  response.setHeader('content-type', 'application/json; charset=utf-8')
  response.setHeader('cache-control', 'no-store')
  response.end(JSON.stringify(value))
}

function sameOrigin(request: Request) {
  const site = request.headers['sec-fetch-site']
  if (site && site !== 'same-origin' && site !== 'none') return false
  const origin = request.headers.origin
  if (!origin) return true
  try { return new URL(String(origin)).host === request.headers.host } catch { return false }
}

export const name = 'project-map'
export const inject = ['webServer', 'llm', 'agentDefaultModel']

export function apply(ctx: Context, config: Config = {}) {
  if (Boolean(config.provider) !== Boolean(config.model)) throw new InputError('provider 和 model 必须同时配置')
  const server = ctx.get('webServer') as unknown as WebServer
  const lifecycle = new AbortController()
  ctx.effect(() => () => lifecycle.abort(), 'project-map: analysis cancellation')
  const running = new Set<string>()
  for (const [path, method] of [['/api/project-map', 'GET'], ['/api/project-map/analyze', 'POST']] as const) {
    ctx.effect(() => server.register({
      kind: 'exact', path,
      async handler(request, response) {
        if (request.method !== method) return send(response, 405, { error: 'Method not allowed' })
        if (!sameOrigin(request)) return send(response, 403, { error: '拒绝跨站请求' })
        const params = new URL(request.url ?? path, 'http://localhost').searchParams
        const requested = params.get('path')
        if (!requested) return send(response, 400, { error: '缺少项目路径' })
        let root: string | undefined
        try {
          root = await projectRoot(requested, config.allowedRoots)
          if (method === 'POST') {
            if (running.has(root)) return send(response, 409, { error: '该项目正在分析，请稍后刷新' })
            running.add(root)
            try {
              const useAi = params.get('ai') === '1'
              const route = !useAi ? { provider: '', model: '' } : config.provider && config.model ? { provider: config.provider, model: config.model }
                : (ctx.get('agentDefaultModel') as unknown as { currentSelection(): ModelRoute }).currentSelection()
              const llm = ctx.get('llm') as unknown as LlmService
              const signal = AbortSignal.any([lifecycle.signal, AbortSignal.timeout(30 * 60_000)])
              if (useAi && (!route?.provider || !route.model || !llm?.stream)) throw new InputError('请先在 Harness 设置中配置默认模型')
              send(response, 200, await analyze(root, useAi ? (map, before) => enrichWithAi(map, before, aiGenerator(llm, route, signal), route) : undefined))
            } finally { running.delete(root) }
          } else send(response, 200, await loadMap(root))
        } catch (error) {
          send(response, error instanceof InputError ? 400 : 500, { error: error instanceof Error ? error.message : '地图读取失败' })
        }
      },
    }), `project-map: ${method}`)
  }
}
