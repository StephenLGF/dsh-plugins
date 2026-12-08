import type { ProjectMap } from './types.ts';
export interface ModelRoute {
    provider: string;
    model: string;
    reasoningEffort?: string;
}
interface Chunk {
    type: string;
    index?: number;
    text?: string;
    block?: {
        type: string;
        text?: string;
    };
    reason?: {
        kind: string;
        failure?: {
            message: string;
        };
    };
}
export interface LlmService {
    stream(options: ModelRoute & {
        system: string;
        messages: {
            id: string;
            role: 'user';
            content: {
                type: 'text';
                text: string;
            }[];
            source: {
                kind: 'plugin';
                plugin: string;
            };
        }[];
        maxTokens: number;
        signal: AbortSignal;
    }): AsyncIterable<Chunk>;
}
/** Use the host's registered adapters and credentials, without a second API client. */
export declare function aiGenerator(llm: LlmService, route: ModelRoute, signal: AbortSignal): (input: string) => Promise<string>;
/** Reuse unchanged AI explanations and refresh affected references and business modules. */
export declare function enrichWithAi(map: ProjectMap, before: ProjectMap | null, generate: (input: string) => Promise<string>, route: ModelRoute): Promise<void>;
export {};
//# sourceMappingURL=ai.d.ts.map