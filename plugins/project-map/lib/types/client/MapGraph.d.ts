import type { MapNode } from '../types.ts';
import type { Key } from './locales.ts';
interface Props {
    nodes: MapNode[];
    expanded: ReadonlySet<string>;
    children: ReadonlyMap<string, MapNode[]>;
    onToggle(id: string): void;
    onResize(size: {
        width: number;
        height: number;
    }): void;
    onAdaptive(): void;
    selected: string;
    onSelect(id: string): void;
    focus: {
        id: string;
        serial: number;
    } | null;
    onDismiss(): void;
    t(key: Key): string;
}
export declare function MapGraph({ nodes, expanded, children, onToggle, onResize, onAdaptive, selected, onSelect, focus, onDismiss, t }: Props): import("react").JSX.Element;
export {};
//# sourceMappingURL=MapGraph.d.ts.map