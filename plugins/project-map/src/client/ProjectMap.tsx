import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import type { Context } from '@deepseek-ai/cordis'
import type { ConvViewProps } from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { PropsLocale } from '@deepseek-ai/dsh-client-ui-slots'
import type {} from '@deepseek-ai/dsh-api-session-controller/client'
import type {} from '@deepseek-ai/dsh-api-workspace-controller/client'
import type {} from '@deepseek-ai/dsh-client-ui-session/client'
import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type { MapNode, MapResult } from '../types.ts'
import { adaptiveTree } from '../tree.ts'
import { MapGraph } from './MapGraph.tsx'
import { en, NS, zh, type Key } from './locales.ts'
import css from './project-map.module.css'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap { 'project-map': Key }
}

interface Props { path: string; t(key: Key): string }

function savedSelection(path: string) {
  try { return localStorage.getItem(`project-map:selected:${path}`) || 'dir:' } catch { return 'dir:' }
}

export function ProjectMap({ path, t }: Props) {
  const [result, setResult] = useState<MapResult | null>(null)
  const [busy, setBusy] = useState<'load' | 'analyze' | null>('load')
  const [error, setError] = useState('')
  const [selected, setSelected] = useState(() => savedSelection(path))
  const [history, setHistory] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [businessOpen, setBusinessOpen] = useState(false)
  const [viewport, setViewport] = useState({ width: 1000, height: 600 })
  const [overrides, setOverrides] = useState(() => new Map<string, boolean>())
  const [focus, setFocus] = useState<{ id: string; serial: number } | null>(null)
  const controller = useRef<AbortController | null>(null)
  const request = async (analyze = false) => {
    controller.current?.abort()
    const active = new AbortController()
    controller.current = active
    setBusy(analyze ? 'analyze' : 'load'); setError('')
    try {
      const response = await fetch(`/api/project-map${analyze ? '/analyze' : ''}?${new URLSearchParams(analyze ? { path, ai: '1' } : { path })}`, {
        method: analyze ? 'POST' : 'GET', signal: active.signal, cache: 'no-store',
      })
      const body = await response.json() as MapResult & { error?: string }
      if (!response.ok) throw new Error(body.error || t('error'))
      if (!active.signal.aborted) setResult(body)
    } catch (failure) {
      if (!active.signal.aborted) setError(failure instanceof Error ? failure.message : t('error'))
    } finally { if (!active.signal.aborted) setBusy(null) }
  }
  useEffect(() => { void request(); return () => controller.current?.abort() }, [path])
  const nodes = result?.map?.nodes
  const byId = useMemo(() => new Map(nodes?.map(node => [node.id, node]) ?? []), [nodes])
  const children = useMemo(() => {
    const grouped = new Map<string, MapNode[]>()
    for (const node of nodes ?? []) if (node.parent) {
      const list = grouped.get(node.parent) ?? []; list.push(node); grouped.set(node.parent, list)
    }
    return grouped
  }, [nodes])
  const current = byId.get(selected) ?? byId.get('dir:')
  const navigate = (id: string, remember = true, center = true) => {
    if (!byId.has(id)) return
    if (remember && id !== selected) setHistory(value => [...value.slice(-49), selected])
    setSelected(id)
    setDetailsOpen(true)
    setBusinessOpen(false)
    if (center) {
      setFocus(value => ({ id, serial: (value?.serial ?? 0) + 1 }))
      setOverrides(value => {
        const next = new Map(value)
        const seen = new Set<string>()
        let parent = byId.get(id)?.parent
        while (parent && !seen.has(parent)) { seen.add(parent); next.set(parent, true); parent = byId.get(parent)?.parent }
        return next
      })
    }
    try { localStorage.setItem(`project-map:selected:${path}`, id) } catch { /* Storage may be disabled. */ }
  }
  const tree = useMemo(() => adaptiveTree(nodes ?? [], viewport.width, viewport.height, overrides), [nodes, viewport, overrides])
  const toggle = (id: string) => setOverrides(value => { const next = new Map(value); next.set(id, !tree.expanded.has(id)); return next })
  const matches = useMemo(() => query.trim() ? (nodes ?? []).filter(node => `${node.name} ${node.path}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 40) : [], [nodes, query])
  const relations = useMemo(() => {
    const incoming = []; const outgoing = []
    for (const reference of result?.map?.references ?? []) {
      if (reference.to === current?.id) incoming.push(reference)
      if (reference.from === current?.id) outgoing.push(reference)
    }
    return { incoming, outgoing }
  }, [result?.map?.references, current?.id])

  return <section className={css.panel}>
    <div className={css.floatingToolbar}>
      <button aria-label={t('search')} title={t('search')} aria-expanded={searchOpen} onClick={() => { setSearchOpen(value => !value); setQuery('') }}>⌕</button>
      {searchOpen ? <input autoFocus aria-label={t('search')} placeholder={t('search')} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Escape') { setSearchOpen(false); setQuery('') } }} /> : null}
      <button aria-label={t('refresh')} title={t('refresh')} disabled={busy !== null} onClick={() => void request()}>↻</button>
      <button className={css.primary} disabled={busy !== null} title={result?.stale ? t('stale') : t('update')} onClick={() => void request(true)}>{busy === 'analyze' ? t('busy') : result?.map ? t('update') : t('analyze')}{result?.stale ? ' •' : ''}</button>
      {result?.map?.ai ? <button aria-pressed={businessOpen} onClick={() => { setBusinessOpen(value => !value); setDetailsOpen(false) }}>{t('business')}</button> : null}
    </div>
    {error ? <p className={css.error} role="alert">{error}</p> : null}
    {busy === 'load' && !result ? <div className={css.empty} role="status">{t('loading')}</div> : !result?.map ? <div className={css.empty}><button disabled={busy !== null} onClick={() => void request(true)}>{busy === 'analyze' ? t('busy') : t('analyze')}</button></div> : <>
        <div className={css.visual}>
          {query.trim() ? <div className={css.matches}>{matches.length ? matches.map(node => <button key={node.id} onClick={() => { navigate(node.id); setQuery('') }}><span>{node.name}</span><small>{node.path}:{node.line}</small></button>) : <p>{t('noMatches')}</p>}</div> : null}
          <MapGraph nodes={tree.nodes} expanded={tree.expanded} children={children} onToggle={toggle} onResize={setViewport} onAdaptive={() => setOverrides(new Map())} selected={current?.id ?? 'dir:'} focus={focus} onSelect={id => navigate(id, true, false)} onDismiss={() => setDetailsOpen(false)} t={t} />
        </div>
        {businessOpen && result?.map?.ai ? <aside className={css.details} aria-label={t('business')}><div className={css.detailToolbar}><button onClick={() => setBusinessOpen(false)} aria-label={t('close')}>×</button></div><h3>{t('business')}</h3><p>{result.map.ai.summary}</p><small className={css.muted}>{t('aiSource')} · {result.map.ai.model}</small>{result.map.ai.modules.map((module, index) => <section key={index}><h4>{module.name}</h4><p>{module.description}</p><ul>{module.nodeIds.map(id => <li key={id}><button onClick={() => navigate(id)}>{byId.get(id)?.name}<small>{byId.get(id)?.path}</small></button></li>)}</ul></section>)}</aside> : null}
        {detailsOpen ? <aside className={css.details} aria-label={t('selected')}>
          <div className={css.detailToolbar}><button aria-label={t('close')} title={t('close')} onClick={() => setDetailsOpen(false)}>×</button></div>
          <button disabled={!history.length} onClick={() => { const id = history.at(-1); if (id) navigate(id, false); setHistory(value => value.slice(0, -1)) }}>← {t('back')}</button>
          {current ? <>
            <span className={css.kind}>{t(current.kind)}</span><h3>{current.name}</h3><code className={css.location}>{current.path || '/'}:{current.line}</code>
            <h4>{t('description')}</h4><p>{current.description}</p>{current.descriptionSource === 'ai' ? <small className={css.muted}>{t('aiSource')} · {result?.map?.ai?.model}</small> : null}
            {current.signature ? <pre className={css.signature}>{current.signature}</pre> : null}
            {children.get(current.id)?.length ? <>
              <h4>{t('children')} · {children.get(current.id)!.length}</h4>
              <button onClick={() => toggle(current.id)}>{t(tree.expanded.has(current.id) ? 'collapse' : 'expand')}</button>
              <ul>{children.get(current.id)!.map(node => <li key={node.id}><button onClick={() => navigate(node.id)}>{node.name} <small>{t(node.kind)}</small></button></li>)}</ul>
            </> : null}
            {(['incoming', 'outgoing'] as const).map(direction => <section key={direction}><h4>{t(direction)} · {relations[direction].length}</h4>
              {relations[direction].length ? <ul>{relations[direction].map((reference, i) => <li key={i}><button onClick={() => navigate(direction === 'incoming' ? reference.from : reference.to)}>
                {byId.get(direction === 'incoming' ? reference.from : reference.to)?.name}<small>{reference.path}:{reference.line} · {t(reference.kind)}</small>
              </button></li>)}</ul> : <p className={css.muted}>{t('none')}</p>}
            </section>)}
            {current.excerpt ? <><h4>{t('source')}</h4><pre className={css.source}><code>{current.excerpt}</code></pre></> : null}
          </> : null}
        </aside> : null}
    </>}
  </section>
}

function ProjectMapView({ ctx, sessionId, useSessions, t }: ConvViewProps & PropsLocale<'project-map'> & { ctx: Context }) {
  const cwd = useSessions(state => state.byId[sessionId]?.cwd)
  const workspaces = useSyncExternalStore(listener => ctx.workspaces.list.subscribe(listener), () => ctx.workspaces.list.getSnapshot())
  const workspace = workspaces.items.filter(item => cwd === item.path || cwd?.startsWith(`${item.path}/`)).sort((a, b) => b.path.length - a.path.length)[0]
  const path = workspace?.path ?? cwd
  if (!path) return <div className={css.empty}>{t('noProject')}</div>
  return <ProjectMap key={path} path={path} t={t} />
}

export const inject = ['slots', 'workspaces', 'locale']
export function apply(ctx: Context) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'project-map: locale')
  const t = ctx.locale.bind(NS)
  ctx.slots.inject('conversation.view', () => ctx.slots.register({ name: 'conversation.view', id: 'project-map', order: 20, locale: NS, label: () => t('title') },
    props => <ProjectMapView {...props} ctx={ctx} />))
}
