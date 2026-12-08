import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, mkdir, readFile, realpath, rename, rm, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { promisify } from 'node:util'
import { execFile } from 'node:child_process'
import { analyze, loadMap, projectRoot } from '../plugins/project-map/lib/analyzer.js'
import { apply } from '../plugins/project-map/lib/index.js'

const exec = promisify(execFile)
async function repository(t) {
  const path = await realpath(await mkdtemp(join(tmpdir(), 'dsh-map-test-')))
  t.after(() => rm(path, { recursive: true, force: true }))
  await exec('git', ['init', '-b', 'main', path])
  await mkdir(join(path, 'src'))
  return path
}
async function commit(path) {
  await exec('git', ['-C', path, 'add', '.'])
  await exec('git', ['-C', path, '-c', 'user.name=Map Test', '-c', 'user.email=map@example.test', 'commit', '-m', 'fixture'])
}

test('first analysis persists docs, component symbols and resolved alias/re-export references', async t => {
  const path = await repository(t)
  await writeFile(join(path, 'src/order.ts'), '/** Delete the specified order. */\nexport function deleteOrder(id: string) { return id }\n')
  await writeFile(join(path, 'src/index.ts'), 'export { deleteOrder } from "./order"\n')
  await writeFile(join(path, 'src/Order.tsx'), 'import { deleteOrder as remove } from "./index"\nexport const Order = () => { remove("42"); return <div /> }\n')
  await commit(path)
  assert.equal((await loadMap(path)).map, null)
  const { map } = await analyze(path)
  const target = map.nodes.find(node => node.name === 'deleteOrder')
  const component = map.nodes.find(node => node.name === 'Order')
  assert.equal(target.description, 'Delete the specified order.')
  assert.equal(target.line, 2)
  assert.equal(component.kind, 'component')
  assert.ok(map.references.some(ref => ref.from === component.id && ref.to === target.id && ref.line === 2))
  assert.ok(map.references.some(ref => ref.kind === 'import' && ref.to === 'file:src/index.ts'))
  assert.equal((await loadMap(path)).stale, false)
  assert.deepEqual(JSON.parse(await readFile(join(path, '.project-map/map.json'), 'utf8')), map)
  assert.ok(!JSON.stringify(map).includes(path))
})

test('dirty changes, deleted symbols, renames and new branches update the snapshot', async t => {
  const path = await repository(t)
  await writeFile(join(path, 'src/a.ts'), '/** Original. */\nexport const oldFunction = () => 1;')
  await writeFile(join(path, 'src/unchanged.ts'), '/** Keep this comment. */\nexport const stable = () => 2;')
  await commit(path)
  const first = (await analyze(path)).map
  await writeFile(join(path, 'src/a.ts'), '/** Replacement. */\nexport const newFunction = () => 3;')
  assert.deepEqual((await loadMap(path)).changedFiles, ['src/a.ts'])
  await rename(join(path, 'src/a.ts'), join(path, 'src/b.ts'))
  await exec('git', ['-C', path, 'switch', '-c', 'feature/map'])
  const { map } = await analyze(path)
  assert.equal(map.branch, 'feature/map')
  assert.deepEqual(map.changes.deleted, ['src/a.ts'])
  assert.deepEqual(map.changes.added, ['src/b.ts'])
  assert.equal(map.changes.reused, 1)
  assert.ok(!map.nodes.some(node => node.name === 'oldFunction'))
  assert.equal(map.nodes.find(node => node.name === 'stable').description, first.nodes.find(node => node.name === 'stable').description)
  await commit(path)
  assert.equal((await loadMap(path)).stale, false, 'committing generated artifacts must not mark source stale')
})

test('resolves tsconfig path aliases and class method references', async t => {
  const path = await repository(t)
  await writeFile(join(path, 'tsconfig.json'), JSON.stringify({ compilerOptions: { baseUrl: '.', paths: { '@src/*': ['src/*'] } } }))
  await writeFile(join(path, 'src/service.ts'), 'export class Service { /** Returns an order. */ find() { return 1 } }')
  await writeFile(join(path, 'src/use.ts'), 'import {Service} from "@src/service"; export function run() { return new Service().find() }')
  const { map } = await analyze(path)
  const method = map.nodes.find(node => node.kind === 'method')
  const caller = map.nodes.find(node => node.name === 'run')
  assert.ok(map.references.some(ref => ref.from === caller.id && ref.to === method.id))
})

test('ignores credentials, ignored files and escaping symlinks; lists binary and large files', async t => {
  const path = await repository(t)
  await writeFile(join(path, '.gitignore'), 'ignored.txt\n')
  await writeFile(join(path, '.env'), 'SECRET=hidden')
  await writeFile(join(path, 'ignored.txt'), 'ignored')
  await writeFile(join(path, 'binary.dat'), Buffer.from([0, 1, 2]))
  await writeFile(join(path, 'large.txt'), 'x'.repeat(512 * 1024 + 1))
  await symlink('/etc/hosts', join(path, 'external.txt'))
  const { map } = await analyze(path)
  assert.equal(map.files['.env'], undefined)
  assert.equal(map.files['ignored.txt'], undefined)
  assert.equal(map.files['external.txt'], undefined)
  assert.ok(map.skipped.includes('binary.dat'))
  assert.ok(map.skipped.includes('large.txt'))
  assert.ok(!map.nodes.some(node => node.excerpt?.includes('SECRET')))
})

test('project maps remain isolated and allowed roots are enforced', async t => {
  const left = await repository(t)
  const right = await repository(t)
  await writeFile(join(left, 'src/left.ts'), 'export function left() {}')
  await writeFile(join(right, 'src/right.ts'), 'export function right() {}')
  await analyze(left)
  assert.equal((await loadMap(right)).map, null)
  await analyze(right)
  assert.ok(!(await loadMap(left)).map.nodes.some(node => node.name === 'right'))
  await assert.rejects(projectRoot(right, [left]), /allowedRoots/)
  await assert.rejects(projectRoot(join(left, 'src')), /根目录/)
})

test('refuses symlink output directories without writing external files', async t => {
  const path = await repository(t)
  const outside = await repository(t)
  await symlink(outside, join(path, '.project-map'))
  await assert.rejects(analyze(path), /真实目录/)
  await assert.rejects(readFile(join(outside, 'map.json')), { code: 'ENOENT' })
})

test('server denies cross-origin reads and writes and wrong methods', async () => {
  const routes = []
  apply({ get: () => ({ register(route) { routes.push(route); return () => {} } }), effect: callback => callback() })
  const statuses = []
  for (const route of routes) {
    const response = { statusCode: 0, setHeader() {}, end() { statuses.push(this.statusCode) } }
    await route.handler({ method: route.path.endsWith('analyze') ? 'POST' : 'GET', url: route.path + '?path=/tmp', headers: { host: 'localhost', origin: 'https://attacker.test' } }, response)
    await route.handler({ method: 'DELETE', url: route.path, headers: {} }, response)
  }
  assert.deepEqual(statuses, [403, 405, 403, 405])
})
