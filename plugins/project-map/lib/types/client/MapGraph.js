import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Graph } from '@antv/x6';
import { treeLayout } from "../layout.js";
import css from './project-map.module.css';
import { icons } from "./icons.js";
const iconName = { file: 'file', function: 'code', component: 'symbol-interface', class: 'symbol-class', method: 'symbol-method' };
const iconUrl = (name, color) => `data:image/svg+xml,${encodeURIComponent(icons[name].replaceAll('currentColor', color))}`;
export function MapGraph({ nodes, expanded, children, onToggle, onResize, onAdaptive, selected, onSelect, focus, onDismiss, t }) {
    const container = useRef(null);
    const instance = useRef(null);
    const callbacks = useRef({ onSelect, onDismiss, onToggle, onResize });
    callbacks.current = { onSelect, onDismiss, onToggle, onResize };
    const [themeVersion, setThemeVersion] = useState(0);
    useEffect(() => {
        if (!container.current)
            return;
        const graph = new Graph({ container: container.current, autoResize: true, panning: true, virtual: true, async: true,
            mousewheel: { enabled: true, modifiers: ['ctrl', 'meta'], minScale: 0.2, maxScale: 2 },
            interacting: { nodeMovable: false, edgeMovable: false }, grid: false });
        instance.current = graph;
        graph.on('node:click', ({ node, e }) => {
            if (e.target.closest('[data-tree-toggle="true"]'))
                callbacks.current.onToggle(node.id);
            else
                callbacks.current.onSelect(node.id);
        });
        graph.on('node:dblclick', ({ node }) => callbacks.current.onToggle(node.id));
        const sizeObserver = new ResizeObserver(entries => {
            const size = entries[0]?.contentRect;
            if (size)
                callbacks.current.onResize({ width: Math.round(size.width), height: Math.round(size.height) });
        });
        sizeObserver.observe(container.current);
        graph.on('blank:click', () => callbacks.current.onDismiss());
        const observer = new MutationObserver(() => setThemeVersion(value => value + 1));
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
        return () => { observer.disconnect(); sizeObserver.disconnect(); graph.dispose(); instance.current = null; };
    }, []);
    useEffect(() => {
        const graph = instance.current;
        if (!graph || !container.current)
            return;
        const style = getComputedStyle(container.current);
        const color = (name) => style.getPropertyValue(name).trim();
        const foreground = color('--dsw-alias-label-primary') || style.color;
        const background = color('--dsw-alias-bg-layer-1') || style.backgroundColor;
        const border = color('--dsw-alias-border-l2') || foreground;
        const accent = color('--dsw-alias-state-business-primary') || foreground;
        const muted = color('--dsw-alias-label-secondary') || foreground;
        const symbolColor = color('--dsw-alias-state-success-primary') || accent;
        const positions = treeLayout(nodes);
        const visible = new Set(nodes.map(node => node.id));
        const populated = graph.getNodes().length > 0;
        graph.fromJSON({ nodes: nodes.map(node => {
                const position = positions.get(node.id);
                const count = children.get(node.id)?.length ?? 0;
                const open = expanded.has(node.id);
                const directory = node.kind === 'directory';
                const symbol = node.kind !== 'file' && !directory;
                return { id: node.id, markup: [{ tagName: 'rect', selector: 'body' }, { tagName: 'image', selector: 'toggle' }, { tagName: 'image', selector: 'icon' }, { tagName: 'text', selector: 'label' }, { tagName: 'text', selector: 'count' }], shape: 'rect', x: position.x, y: position.y, width: 230, height: 34,
                    attrs: { body: { rx: 3, ry: 3, fill: background, stroke: border, strokeWidth: 1 },
                        icon: { x: 27, y: 9, width: 16, height: 16, 'xlink:href': iconUrl(directory ? open ? 'folder-opened' : 'folder' : iconName[node.kind], directory ? accent : symbol ? symbolColor : muted), pointerEvents: 'none' },
                        label: { text: node.name.length > 24 ? node.name.slice(0, 23) + '…' : node.name, fill: foreground, fontSize: 13, fontFamily: 'var(--dsw-font-family)', refX: 50, textAnchor: 'start' },
                        toggle: { x: 6, y: 9, width: 16, height: 16, 'xlink:href': iconUrl(open ? 'chevron-down' : 'chevron-right', muted), visibility: count ? 'visible' : 'hidden', cursor: 'pointer', 'data-tree-toggle': 'true' },
                        count: { text: count && !open ? `${count}` : '', refX: '100%', refX2: -9, refY: '50%', textAnchor: 'end', textVerticalAnchor: 'middle', fontSize: 10, fill: muted, pointerEvents: 'none' } } };
            }), edges: nodes.filter(node => node.parent && visible.has(node.parent)).map(node => ({ source: node.parent, target: node.id,
                router: { name: 'manhattan' }, connector: { name: 'rounded', args: { radius: 8 } }, attrs: { line: { stroke: border, strokeWidth: 1.5, targetMarker: null } } })) });
        if (!populated)
            graph.zoomToFit({ padding: 40, maxScale: 0.85 });
    }, [nodes, expanded, children, themeVersion, t]);
    useEffect(() => {
        const graph = instance.current;
        if (!graph || !container.current)
            return;
        const style = getComputedStyle(container.current);
        for (const node of graph.getNodes()) {
            node.attr('body/stroke', style.getPropertyValue(node.id === selected ? '--dsw-alias-state-business-primary' : '--dsw-alias-border-l2').trim());
            node.attr('body/strokeWidth', node.id === selected ? 2 : 1);
        }
    }, [selected, nodes, themeVersion]);
    useEffect(() => {
        const graph = instance.current;
        const cell = focus && graph?.getCellById(focus.id);
        if (cell)
            graph?.centerCell(cell);
    }, [focus]);
    return _jsxs("div", { className: css.graphArea, children: [_jsxs("div", { className: css.graphToolbar, children: [_jsx("button", { onClick: onAdaptive, children: t('adaptive') }), _jsx("button", { onClick: () => instance.current?.zoomToFit({ padding: 30, maxScale: 1 }), children: t('fit') }), _jsx("button", { "aria-label": t('zoomIn'), onClick: () => instance.current?.zoom(0.15), children: "+" }), _jsx("button", { "aria-label": t('zoomOut'), onClick: () => instance.current?.zoom(-0.15), children: "\u2212" })] }), _jsx("div", { ref: container, className: css.canvas, "aria-label": t('title') })] });
}
//# sourceMappingURL=MapGraph.js.map