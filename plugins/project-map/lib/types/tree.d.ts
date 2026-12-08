import type { MapNode } from './types.ts';
/** Keep siblings visible and choose automatic expansion at a readable scale. */
export declare function adaptiveTree(nodes: MapNode[], width: number, height: number, overrides: ReadonlyMap<string, boolean>): {
    nodes: MapNode[];
    expanded: Set<string>;
    children: Map<string, MapNode[]>;
};
//# sourceMappingURL=tree.d.ts.map