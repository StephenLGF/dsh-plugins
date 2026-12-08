import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { adaptiveTree } from "../tree.js";
import { MapGraph } from "./MapGraph.js";
import { en, NS, zh } from "./locales.js";
import css from './project-map.module.css';
function savedSelection(path) {
    try {
        return localStorage.getItem(`project-map:selected:${path}`) || 'dir:';
    }
    catch {
        return 'dir:';
    }
}
export function ProjectMap({ path, t }) {
    const [result, setResult] = useState(null);
    const [busy, setBusy] = useState('load');
    const [error, setError] = useState('');
    const [selected, setSelected] = useState(() => savedSelection(path));
    const [history, setHistory] = useState([]);
    const [query, setQuery] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);
    const [detailsOpen, setDetailsOpen] = useState(false);
    const [businessOpen, setBusinessOpen] = useState(false);
    const [viewport, setViewport] = useState({ width: 1000, height: 600 });
    const [overrides, setOverrides] = useState(() => new Map());
    const [focus, setFocus] = useState(null);
    const controller = useRef(null);
    const request = async (analyze = false) => {
        controller.current?.abort();
        const active = new AbortController();
        controller.current = active;
        setBusy(analyze ? 'analyze' : 'load');
        setError('');
        try {
            const response = await fetch(`/api/project-map${analyze ? '/analyze' : ''}?${new URLSearchParams(analyze ? { path, ai: '1' } : { path })}`, {
                method: analyze ? 'POST' : 'GET', signal: active.signal, cache: 'no-store',
            });
            const body = await response.json();
            if (!response.ok)
                throw new Error(body.error || t('error'));
            if (!active.signal.aborted)
                setResult(body);
        }
        catch (failure) {
            if (!active.signal.aborted)
                setError(failure instanceof Error ? failure.message : t('error'));
        }
        finally {
            if (!active.signal.aborted)
                setBusy(null);
        }
    };
    useEffect(() => { void request(); return () => controller.current?.abort(); }, [path]);
    const nodes = result?.map?.nodes;
    const byId = useMemo(() => new Map(nodes?.map(node => [node.id, node]) ?? []), [nodes]);
    const children = useMemo(() => {
        const grouped = new Map();
        for (const node of nodes ?? [])
            if (node.parent) {
                const list = grouped.get(node.parent) ?? [];
                list.push(node);
                grouped.set(node.parent, list);
            }
        return grouped;
    }, [nodes]);
    const current = byId.get(selected) ?? byId.get('dir:');
    const navigate = (id, remember = true, center = true) => {
        if (!byId.has(id))
            return;
        if (remember && id !== selected)
            setHistory(value => [...value.slice(-49), selected]);
        setSelected(id);
        setDetailsOpen(true);
        setBusinessOpen(false);
        if (center) {
            setFocus(value => ({ id, serial: (value?.serial ?? 0) + 1 }));
            setOverrides(value => {
                const next = new Map(value);
                const seen = new Set();
                let parent = byId.get(id)?.parent;
                while (parent && !seen.has(parent)) {
                    seen.add(parent);
                    next.set(parent, true);
                    parent = byId.get(parent)?.parent;
                }
                return next;
            });
        }
        try {
            localStorage.setItem(`project-map:selected:${path}`, id);
        }
        catch { /* Storage may be disabled. */ }
    };
    const tree = useMemo(() => adaptiveTree(nodes ?? [], viewport.width, viewport.height, overrides), [nodes, viewport, overrides]);
    const toggle = (id) => setOverrides(value => { const next = new Map(value); next.set(id, !tree.expanded.has(id)); return next; });
    const matches = useMemo(() => query.trim() ? (nodes ?? []).filter(node => `${node.name} ${node.path}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 40) : [], [nodes, query]);
    const relations = useMemo(() => {
        const incoming = [];
        const outgoing = [];
        for (const reference of result?.map?.references ?? []) {
            if (reference.to === current?.id)
                incoming.push(reference);
            if (reference.from === current?.id)
                outgoing.push(reference);
        }
        return { incoming, outgoing };
    }, [result?.map?.references, current?.id]);
    return _jsxs("section", { className: css.panel, children: [_jsxs("div", { className: css.floatingToolbar, children: [_jsx("button", { "aria-label": t('search'), title: t('search'), "aria-expanded": searchOpen, onClick: () => { setSearchOpen(value => !value); setQuery(''); }, children: "\u2315" }), searchOpen ? _jsx("input", { autoFocus: true, "aria-label": t('search'), placeholder: t('search'), value: query, onChange: event => setQuery(event.target.value), onKeyDown: event => { if (event.key === 'Escape') {
                            setSearchOpen(false);
                            setQuery('');
                        } } }) : null, _jsx("button", { "aria-label": t('refresh'), title: t('refresh'), disabled: busy !== null, onClick: () => void request(), children: "\u21BB" }), _jsxs("button", { className: css.primary, disabled: busy !== null, title: result?.stale ? t('stale') : t('update'), onClick: () => void request(true), children: [busy === 'analyze' ? t('busy') : result?.map ? t('update') : t('analyze'), result?.stale ? ' •' : ''] }), result?.map?.ai ? _jsx("button", { "aria-pressed": businessOpen, onClick: () => { setBusinessOpen(value => !value); setDetailsOpen(false); }, children: t('business') }) : null] }), error ? _jsx("p", { className: css.error, role: "alert", children: error }) : null, busy === 'load' && !result ? _jsx("div", { className: css.empty, role: "status", children: t('loading') }) : !result?.map ? _jsx("div", { className: css.empty, children: _jsx("button", { disabled: busy !== null, onClick: () => void request(true), children: busy === 'analyze' ? t('busy') : t('analyze') }) }) : _jsxs(_Fragment, { children: [_jsxs("div", { className: css.visual, children: [query.trim() ? _jsx("div", { className: css.matches, children: matches.length ? matches.map(node => _jsxs("button", { onClick: () => { navigate(node.id); setQuery(''); }, children: [_jsx("span", { children: node.name }), _jsxs("small", { children: [node.path, ":", node.line] })] }, node.id)) : _jsx("p", { children: t('noMatches') }) }) : null, _jsx(MapGraph, { nodes: tree.nodes, expanded: tree.expanded, children: children, onToggle: toggle, onResize: setViewport, onAdaptive: () => setOverrides(new Map()), selected: current?.id ?? 'dir:', focus: focus, onSelect: id => navigate(id, true, false), onDismiss: () => setDetailsOpen(false), t: t })] }), businessOpen && result?.map?.ai ? _jsxs("aside", { className: css.details, "aria-label": t('business'), children: [_jsx("div", { className: css.detailToolbar, children: _jsx("button", { onClick: () => setBusinessOpen(false), "aria-label": t('close'), children: "\u00D7" }) }), _jsx("h3", { children: t('business') }), _jsx("p", { children: result.map.ai.summary }), _jsxs("small", { className: css.muted, children: [t('aiSource'), " \u00B7 ", result.map.ai.model] }), result.map.ai.modules.map((module, index) => _jsxs("section", { children: [_jsx("h4", { children: module.name }), _jsx("p", { children: module.description }), _jsx("ul", { children: module.nodeIds.map(id => _jsx("li", { children: _jsxs("button", { onClick: () => navigate(id), children: [byId.get(id)?.name, _jsx("small", { children: byId.get(id)?.path })] }) }, id)) })] }, index))] }) : null, detailsOpen ? _jsxs("aside", { className: css.details, "aria-label": t('selected'), children: [_jsx("div", { className: css.detailToolbar, children: _jsx("button", { "aria-label": t('close'), title: t('close'), onClick: () => setDetailsOpen(false), children: "\u00D7" }) }), _jsxs("button", { disabled: !history.length, onClick: () => { const id = history.at(-1); if (id)
                                    navigate(id, false); setHistory(value => value.slice(0, -1)); }, children: ["\u2190 ", t('back')] }), current ? _jsxs(_Fragment, { children: [_jsx("span", { className: css.kind, children: t(current.kind) }), _jsx("h3", { children: current.name }), _jsxs("code", { className: css.location, children: [current.path || '/', ":", current.line] }), _jsx("h4", { children: t('description') }), _jsx("p", { children: current.description }), current.descriptionSource === 'ai' ? _jsxs("small", { className: css.muted, children: [t('aiSource'), " \u00B7 ", result?.map?.ai?.model] }) : null, current.signature ? _jsx("pre", { className: css.signature, children: current.signature }) : null, children.get(current.id)?.length ? _jsxs(_Fragment, { children: [_jsxs("h4", { children: [t('children'), " \u00B7 ", children.get(current.id).length] }), _jsx("button", { onClick: () => toggle(current.id), children: t(tree.expanded.has(current.id) ? 'collapse' : 'expand') }), _jsx("ul", { children: children.get(current.id).map(node => _jsx("li", { children: _jsxs("button", { onClick: () => navigate(node.id), children: [node.name, " ", _jsx("small", { children: t(node.kind) })] }) }, node.id)) })] }) : null, ['incoming', 'outgoing'].map(direction => _jsxs("section", { children: [_jsxs("h4", { children: [t(direction), " \u00B7 ", relations[direction].length] }), relations[direction].length ? _jsx("ul", { children: relations[direction].map((reference, i) => _jsx("li", { children: _jsxs("button", { onClick: () => navigate(direction === 'incoming' ? reference.from : reference.to), children: [byId.get(direction === 'incoming' ? reference.from : reference.to)?.name, _jsxs("small", { children: [reference.path, ":", reference.line, " \u00B7 ", t(reference.kind)] })] }) }, i)) }) : _jsx("p", { className: css.muted, children: t('none') })] }, direction)), current.excerpt ? _jsxs(_Fragment, { children: [_jsx("h4", { children: t('source') }), _jsx("pre", { className: css.source, children: _jsx("code", { children: current.excerpt }) })] }) : null] }) : null] }) : null] })] });
}
function ProjectMapView({ ctx, sessionId, useSessions, t }) {
    const cwd = useSessions(state => state.byId[sessionId]?.cwd);
    const workspaces = useSyncExternalStore(listener => ctx.workspaces.list.subscribe(listener), () => ctx.workspaces.list.getSnapshot());
    const workspace = workspaces.items.filter(item => cwd === item.path || cwd?.startsWith(`${item.path}/`)).sort((a, b) => b.path.length - a.path.length)[0];
    const path = workspace?.path ?? cwd;
    if (!path)
        return _jsx("div", { className: css.empty, children: t('noProject') });
    return _jsx(ProjectMap, { path: path, t: t }, path);
}
export const inject = ['slots', 'workspaces', 'locale'];
export function apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'project-map: locale');
    const t = ctx.locale.bind(NS);
    ctx.slots.inject('conversation.view', () => ctx.slots.register({ name: 'conversation.view', id: 'project-map', order: 20, locale: NS, label: () => t('title') }, props => _jsx(ProjectMapView, { ...props, ctx: ctx })));
}
//# sourceMappingURL=ProjectMap.js.map