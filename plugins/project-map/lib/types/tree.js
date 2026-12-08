const names = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const compare = (a, b) => Number(b.kind === 'directory') - Number(a.kind === 'directory') ||
    names.compare(a.name ?? a.id, b.name ?? b.id) || a.id.localeCompare(b.id);
/** Keep siblings visible and choose automatic expansion at a readable scale. */
export function adaptiveTree(nodes, width, height, overrides) {
    const children = new Map();
    for (const node of nodes)
        if (node.parent) {
            const list = children.get(node.parent) ?? [];
            list.push(node);
            children.set(node.parent, list);
        }
    for (const list of children.values())
        list.sort(compare);
    const rows = Math.max(5, Math.floor((height - 100) / 44));
    const depthLimit = Math.max(1, Math.min(5, Math.floor((width - 80) / 190)));
    const budget = Math.max(20, Math.min(160, rows * depthLimit));
    const root = nodes.find(node => node.parent === null);
    if (!root)
        return { nodes: [], expanded: new Set(), children };
    const visible = new Set([root.id]);
    const expanded = new Set();
    let leaves = 1;
    const queue = [{ node: root, depth: 0 }];
    const visited = new Set();
    for (let i = 0; i < queue.length; i++) {
        const { node, depth } = queue[i];
        if (visited.has(node.id))
            continue;
        visited.add(node.id);
        const list = children.get(node.id) ?? [];
        if (!list.length)
            continue;
        const explicit = overrides.get(node.id);
        const nextLeaves = leaves + list.length - 1;
        const automatic = depth === 0 || (depth < depthLimit && nextLeaves <= rows && visible.size + list.length <= budget);
        if (!(explicit ?? automatic))
            continue;
        expanded.add(node.id);
        leaves = nextLeaves;
        for (const child of list) {
            visible.add(child.id);
            queue.push({ node: child, depth: depth + 1 });
        }
    }
    const ordered = [];
    const visit = (node) => {
        if (!visible.delete(node.id))
            return;
        ordered.push(node);
        for (const child of children.get(node.id) ?? [])
            visit(child);
    };
    visit(root);
    return { nodes: ordered, expanded, children };
}
//# sourceMappingURL=tree.js.map