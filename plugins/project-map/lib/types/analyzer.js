import { execFile } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { lstat, mkdir, readFile, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { promisify } from 'node:util';
import ts from 'typescript';
const exec = promisify(execFile);
const ANALYZER = 'typescript-structure-v1';
const excluded = /(^|\/)(\.git|\.project-map|node_modules|dist|build|coverage|lib|vendor|\.next|\.env[^/]*)(\/|$)|\.(lock|pem|key|p12)$/i;
const codeFile = /\.(tsx?|jsx?|mts|cts|mjs|cjs)$/i;
const MAX_BYTES = 24 * 1024 * 1024;
export class InputError extends Error {
}
function within(root, file) {
    const rel = relative(root, file);
    return rel === '' || (!isAbsolute(rel) && rel !== '..' && !rel.startsWith(`..${sep}`));
}
async function git(root, args) {
    return (await exec('git', ['-C', root, ...args], { timeout: 30_000, maxBuffer: MAX_BYTES })).stdout;
}
export async function projectRoot(path, allowedRoots) {
    if (!isAbsolute(path))
        throw new InputError('项目路径必须是绝对路径');
    const root = await realpath(path);
    if (!(await lstat(root)).isDirectory())
        throw new InputError('项目路径不是目录');
    if (allowedRoots?.length) {
        const roots = await Promise.all(allowedRoots.map(value => realpath(value)));
        if (!roots.some(value => within(value, root)))
            throw new InputError('项目不在 allowedRoots 范围内');
    }
    const top = await realpath((await git(root, ['rev-parse', '--show-toplevel'])).trim());
    if (top !== root)
        throw new InputError('请选择 Git 仓库根目录作为项目路径');
    return root;
}
async function scan(root) {
    const names = [...new Set((await git(root, ['ls-files', '--cached', '--others', '--exclude-standard', '-z'])).split('\0'))]
        .filter(name => name && !excluded.test(name)).sort();
    if (names.length > 5000)
        throw new InputError('首版最多分析 5000 个文件，请缩小项目范围');
    const files = {};
    const text = new Map();
    const skipped = [];
    let total = 0;
    for (const name of names) {
        const file = resolve(root, name);
        if (!within(root, file))
            continue;
        const info = await lstat(file).catch(error => {
            if (error.code === 'ENOENT')
                return null;
            throw error;
        });
        if (!info)
            continue;
        if (info.isSymbolicLink() || !info.isFile() || !within(root, await realpath(file))) {
            skipped.push(name);
            continue;
        }
        if (info.size > 512 * 1024) {
            files[name] = `large:${info.size}:${info.mtimeMs}`;
            skipped.push(name);
            continue;
        }
        const buffer = await readFile(file);
        total += buffer.length;
        if (total > MAX_BYTES)
            throw new InputError('首版分析内容上限为 24 MB');
        files[name] = createHash('sha256').update(buffer).digest('hex');
        if (buffer.includes(0)) {
            skipped.push(name);
            continue;
        }
        text.set(name, buffer.toString('utf8'));
    }
    const [branch, commit] = await Promise.all([
        git(root, ['symbolic-ref', '--short', '-q', 'HEAD']).catch(() => ''),
        git(root, ['rev-parse', '--verify', 'HEAD']).catch(() => ''),
    ]);
    return { files, text, skipped, branch: branch.trim(), commit: commit.trim() };
}
async function mapDirectory(root, create = false) {
    const directory = resolve(root, '.project-map');
    if (create)
        await mkdir(directory, { recursive: true });
    const info = await lstat(directory).catch(error => {
        if (error.code === 'ENOENT')
            return null;
        throw error;
    });
    if (info && (info.isSymbolicLink() || !info.isDirectory() || await realpath(directory) !== directory)) {
        throw new InputError('.project-map 必须是项目内的真实目录');
    }
    return info ? directory : null;
}
export async function readMap(root) {
    root = await realpath(root);
    const directory = await mapDirectory(root);
    if (!directory)
        return null;
    const file = resolve(directory, 'map.json');
    const info = await lstat(file).catch(error => {
        if (error.code === 'ENOENT')
            return null;
        throw error;
    });
    if (!info)
        return null;
    if (!info.isFile() || info.isSymbolicLink() || info.size > 48 * 1024 * 1024)
        throw new InputError('地图文件无效或过大');
    const value = JSON.parse(await readFile(file, 'utf8'));
    if (value.version !== 1 || value.analyzer !== ANALYZER || !Array.isArray(value.nodes) || !Array.isArray(value.references)
        || !value.files || typeof value.files !== 'object' || !Array.isArray(value.skipped) || !value.changes
        || !['added', 'modified', 'deleted'].every(key => Array.isArray(value.changes[key]))) {
        throw new InputError('地图格式不兼容，请移走 .project-map/map.json 后重新分析');
    }
    const ids = new Set(value.nodes.map(node => node.id));
    if (value.ai && (typeof value.ai.provider !== 'string' || typeof value.ai.model !== 'string'
        || typeof value.ai.summary !== 'string' || !Array.isArray(value.ai.modules)
        || value.ai.modules.some(item => !item || typeof item.name !== 'string' || typeof item.description !== 'string'
            || !Array.isArray(item.nodeIds) || item.nodeIds.some(id => !ids.has(id)))))
        throw new InputError('AI 地图格式无效，请重新分析');
    if (value.nodes.some(node => typeof node.id !== 'string' || typeof node.name !== 'string' || typeof node.path !== 'string'
        || typeof node.description !== 'string' || !Number.isInteger(node.line) || !['directory', 'file', 'function', 'component', 'class', 'method'].includes(node.kind)
        || (node.parent !== null && !ids.has(node.parent)))
        || value.references.some(ref => !ids.has(ref.from) || !ids.has(ref.to) || typeof ref.path !== 'string' || !Number.isInteger(ref.line))) {
        throw new InputError('地图节点或引用无效');
    }
    return value;
}
export async function loadMap(root) {
    root = await realpath(root);
    const [map, current] = await Promise.all([readMap(root), scan(root)]);
    const changedFiles = map ? [...new Set([...Object.keys(map.files), ...Object.keys(current.files)])]
        .filter(name => map.files[name] !== current.files[name]).sort() : [];
    return { map, branch: current.branch, commit: current.commit, stale: changedFiles.length > 0, changedFiles };
}
function changes(before, files) {
    return {
        added: Object.keys(files).filter(name => !before?.files[name]),
        modified: Object.keys(files).filter(name => before?.files[name] && before.files[name] !== files[name]),
        deleted: Object.keys(before?.files ?? {}).filter(name => !files[name]),
        reused: Object.keys(files).filter(name => before?.files[name] === files[name]).length,
    };
}
export async function analyze(root, enrich) {
    root = await realpath(root);
    const before = await readMap(root);
    const current = await scan(root);
    const nodes = [{ id: 'dir:', parent: null, kind: 'directory', name: root.split(sep).at(-1), path: '', line: 1, description: '项目根目录' }];
    const ids = new Set(['dir:']);
    const old = new Map(before?.nodes.map(node => [node.id, node]) ?? []);
    for (const name of Object.keys(current.files)) {
        const parts = name.split('/');
        for (let i = 1; i < parts.length; i++) {
            const path = parts.slice(0, i).join('/');
            if (ids.has(`dir:${path}`))
                continue;
            ids.add(`dir:${path}`);
            nodes.push({ id: `dir:${path}`, parent: `dir:${i === 1 ? '' : parts.slice(0, i - 1).join('/')}`, kind: 'directory', name: parts[i - 1], path, line: 1, description: `包含 ${parts[i - 1]} 目录下的文件与子目录` });
        }
        const text = current.text.get(name);
        const intro = /\.md$/i.test(name) ? text?.split('\n').find(line => line.trim() && !line.startsWith('#'))?.slice(0, 300) : undefined;
        nodes.push({ id: `file:${name}`, parent: `dir:${parts.slice(0, -1).join('/')}`, kind: 'file', name: parts.at(-1), path: name, line: 1,
            description: current.skipped.includes(name) ? '大文件或二进制文件，仅展示结构' : intro || (codeFile.test(name) ? '代码文件，展开查看符号与引用' : '项目文件'),
            excerpt: text?.split('\n').slice(0, 45).join('\n').slice(0, 6000) });
    }
    const rootNames = [...current.text.keys()].filter(name => codeFile.test(name)).map(name => resolve(root, name));
    let options = { allowJs: true, jsx: ts.JsxEmit.Preserve, noEmit: true, skipLibCheck: true, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler };
    const configPath = [...current.text.keys()].find(name => name === 'tsconfig.json' || name === 'jsconfig.json');
    if (configPath) {
        const parsed = ts.parseConfigFileTextToJson(resolve(root, configPath), current.text.get(configPath));
        if (!parsed.error)
            options = { ...options, ...ts.parseJsonConfigFileContent(parsed.config, ts.sys, root).options, noEmit: true };
    }
    const host = ts.createCompilerHost(options);
    // Analyze captured source, so all locations refer to one snapshot.
    const read = host.readFile.bind(host);
    host.readFile = file => current.text.get(relative(root, file).split(sep).join('/')) ?? read(file);
    const program = ts.createProgram(rootNames, options, host);
    const checker = program.getTypeChecker();
    const symbols = new Map();
    const declarations = new Map();
    const sourceFiles = program.getSourceFiles().filter(file => current.text.has(relative(root, file.fileName).split(sep).join('/')) && codeFile.test(file.fileName));
    for (const source of sourceFiles) {
        const path = relative(root, source.fileName).split(sep).join('/');
        const visit = (node, parent) => {
            let name;
            let kind;
            if (ts.isFunctionDeclaration(node) && node.name && node.body) {
                name = node.name;
                kind = 'function';
            }
            else if (ts.isClassDeclaration(node) && node.name) {
                name = node.name;
                kind = 'class';
            }
            else if (ts.isMethodDeclaration(node) && ts.isIdentifier(node.name) && node.body) {
                name = node.name;
                kind = 'method';
            }
            else if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer
                && (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer))) {
                name = node.name;
                kind = 'function';
            }
            if (name && kind) {
                if (kind === 'function' && /\.(tsx|jsx)$/.test(path) && /^[A-Z]/.test(name.text))
                    kind = 'component';
                const id = `${parent}/${kind}:${name.text}`;
                const symbol = checker.getSymbolAtLocation(name);
                if (symbol)
                    symbols.set(symbol, id);
                declarations.set(name, id);
                const documentation = symbol ? ts.displayPartsToString(symbol.getDocumentationComment(checker)) : '';
                const line = source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
                const cached = before?.files[path] === current.files[path] ? old.get(id) : undefined;
                const signature = checker.typeToString(checker.getTypeAtLocation(name), name, ts.TypeFormatFlags.NoTruncation).slice(0, 600);
                const nodeText = node.getText(source);
                nodes.push({ id, parent, kind, name: name.text, path, line, signature,
                    description: cached?.description || documentation || `${kind === 'component' ? '组件' : kind === 'class' ? '类' : '函数'} ${name.text}。源码未提供说明注释。`,
                    excerpt: nodeText.split('\n').slice(0, 45).join('\n').slice(0, 6000) });
                parent = id;
            }
            ts.forEachChild(node, child => visit(child, parent));
        };
        visit(source, `file:${path}`);
    }
    const references = [];
    const seen = new Set();
    const add = (ref) => {
        const key = `${ref.from}:${ref.to}:${ref.path}:${ref.line}:${ref.kind}`;
        if (!seen.has(key)) {
            seen.add(key);
            references.push(ref);
        }
    };
    for (const source of sourceFiles) {
        const path = relative(root, source.fileName).split(sep).join('/');
        const visit = (node, from) => {
            const declarationName = node.name;
            if (declarationName && declarations.has(declarationName))
                from = declarations.get(declarationName);
            if (ts.isIdentifier(node) && !declarations.has(node)) {
                let symbol = checker.getSymbolAtLocation(node);
                if (symbol && symbol.flags & ts.SymbolFlags.Alias)
                    symbol = checker.getAliasedSymbol(symbol);
                // Instantiated method symbols can differ from the declaration's symbol.
                const to = symbol && (symbols.get(symbol) ?? symbol.declarations?.map(declaration => {
                    const name = declaration.name;
                    return name ? declarations.get(name) : undefined;
                }).find(Boolean));
                if (to)
                    add({ from, to, path, line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1, kind: 'reference' });
            }
            if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
                const module = checker.getSymbolAtLocation(node.moduleSpecifier);
                const target = module?.declarations?.find(ts.isSourceFile);
                const targetPath = target && relative(root, target.fileName).split(sep).join('/');
                if (targetPath && current.files[targetPath])
                    add({ from: `file:${path}`, to: `file:${targetPath}`, path, line: source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1, kind: 'import' });
            }
            ts.forEachChild(node, child => visit(child, from));
        };
        visit(source, `file:${path}`);
    }
    // Derive file summaries after symbol extraction.
    const perFile = new Map();
    for (const node of nodes)
        if (node.kind !== 'file' && node.kind !== 'directory') {
            const names = perFile.get(node.path) ?? [];
            names.push(node.name);
            perFile.set(node.path, names);
        }
    for (const node of nodes)
        if (node.kind === 'file' && codeFile.test(node.path) && perFile.has(node.path)) {
            node.description = `包含 ${perFile.get(node.path).join('、')} 等代码符号。`;
        }
    const map = { version: 1, analyzer: ANALYZER, generatedAt: new Date().toISOString(), commit: current.commit, branch: current.branch,
        files: current.files, nodes, references, skipped: current.skipped, changes: changes(before, current.files) };
    if (enrich)
        await enrich(map, before);
    // Reject a moving working tree instead of committing mixed analysis results.
    const verified = await scan(root);
    if (JSON.stringify(verified.files) !== JSON.stringify(current.files) || verified.commit !== current.commit || verified.branch !== current.branch) {
        throw new InputError('分析期间源码发生变化，请重试');
    }
    const directory = (await mapDirectory(root, true));
    const temporary = resolve(directory, `map-${randomUUID()}.tmp`);
    const encoded = JSON.stringify(map, null, 2) + '\n';
    if (Buffer.byteLength(encoded) > 48 * 1024 * 1024)
        throw new InputError('地图产物超过 48 MB 上限');
    try {
        await writeFile(temporary, encoded, { flag: 'wx' });
        await rename(temporary, resolve(directory, 'map.json'));
    }
    finally {
        await unlink(temporary).catch(() => { });
    }
    return { map, branch: current.branch, commit: current.commit, stale: false, changedFiles: [] };
}
//# sourceMappingURL=analyzer.js.map