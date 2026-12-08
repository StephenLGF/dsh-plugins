export interface MapNode {
    id: string;
    parent: string | null;
    kind: 'directory' | 'file' | 'function' | 'component' | 'class' | 'method';
    name: string;
    path: string;
    line: number;
    description: string;
    signature?: string;
    excerpt?: string | undefined;
    descriptionSource?: 'ai';
}
export interface MapReference {
    from: string;
    to: string;
    path: string;
    line: number;
    kind: 'reference' | 'import';
}
export interface ProjectMap {
    version: 1;
    analyzer: string;
    generatedAt: string;
    commit: string;
    branch: string;
    files: Record<string, string>;
    nodes: MapNode[];
    references: MapReference[];
    skipped: string[];
    changes: {
        added: string[];
        modified: string[];
        deleted: string[];
        reused: number;
    };
    ai?: {
        provider: string;
        model: string;
        generatedAt: string;
        summary: string;
        modules: {
            name: string;
            description: string;
            nodeIds: string[];
        }[];
    };
}
export interface MapResult {
    map: ProjectMap | null;
    branch: string;
    commit: string;
    stale: boolean;
    changedFiles: string[];
}
//# sourceMappingURL=types.d.ts.map