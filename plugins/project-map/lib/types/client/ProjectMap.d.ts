import type { Context } from '@deepseek-ai/cordis';
import { type Key } from './locales.ts';
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        'project-map': Key;
    }
}
interface Props {
    path: string;
    t(key: Key): string;
}
export declare function ProjectMap({ path, t }: Props): import("react").JSX.Element;
export declare const inject: string[];
export declare function apply(ctx: Context): void;
export {};
//# sourceMappingURL=ProjectMap.d.ts.map