import type { Context } from '@deepseek-ai/cordis';
export interface Config {
    allowedRoots?: string[];
    provider?: string;
    model?: string;
}
export declare const name = "project-map";
export declare const inject: string[];
export declare function apply(ctx: Context, config?: Config): void;
//# sourceMappingURL=index.d.ts.map