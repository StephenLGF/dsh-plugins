import type { ProjectMap, MapResult } from './types.ts';
export declare class InputError extends Error {
}
export declare function projectRoot(path: string, allowedRoots?: string[]): Promise<string>;
export declare function readMap(root: string): Promise<ProjectMap | null>;
export declare function loadMap(root: string): Promise<MapResult>;
export declare function analyze(root: string, enrich?: (map: ProjectMap, before: ProjectMap | null) => Promise<void>): Promise<MapResult>;
//# sourceMappingURL=analyzer.d.ts.map