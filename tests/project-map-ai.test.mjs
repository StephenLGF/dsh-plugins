import assert from 'node:assert/strict'
import test from 'node:test'
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { analyze } from '../plugins/project-map/lib/analyzer.js'
import { aiGenerator, enrichWithAi } from '../plugins/project-map/lib/ai.js'
import { treeLayout } from '../plugins/project-map/lib/layout.js'
const exec = promisify(execFile)
const route = { provider: 'test', model: 'test-model' }
function generate(calls) {
  return async input => {
    calls.push(input)
    const data = JSON.parse(input.slice(input.indexOf('\n') + 1))
    if (input.startsWith('为每个节点')) return JSON.stringify({ nodes: data.map(node => ({ id: node.id, description: `AI explanation for ${node.name}` })) })
    return JSON.stringify({ summary: 'Order management project', modules: [{ name: 'Orders', description: 'Order deletion', nodeIds: data.filter(node => node.id.startsWith('file:')).map(node => node.id) }] })
  }
}
async function repository(t) {
  const root = await mkdtemp(join(tmpdir(), 'dsh-ai-map-'))
  t.after(() => rm(root, { recursive: true, force: true }))
  await exec('git', ['init', '-b', 'main', root])
  await writeFile(join(root, 'order.ts'), 'export function deleteOrder(id: string) { return id }')
  return root
}
test('expanded subtree has consecutive sibling rows with no virtual gaps', () => {
  const nodes = [{ id: 'root', parent: null }, ...['a', 'src', 'z'].map(id => ({ id, parent: 'root' })),
    ...['app', 'common', 'trigger', 'config'].map(id => ({ id, parent: 'src' }))]
  const positions = treeLayout(nodes)
  const rows = ['app', 'common', 'trigger', 'config'].map(id => positions.get(id).y)
  assert.deepEqual(rows.slice(1).map((y, i) => y - rows[i]), [42, 42, 42])
})
test('AI descriptions and module links persist; unchanged updates make no model calls', async t => {
  const root = await repository(t); const calls = []
  const enrich = (map, before) => enrichWithAi(map, before, generate(calls), route)
  const first = (await analyze(root, enrich)).map
  assert.ok(first.nodes.every(node => node.descriptionSource === 'ai'))
  assert.equal(first.ai.modules[0].nodeIds[0], 'file:order.ts')
  const count = calls.length
  const next = (await analyze(root, enrich)).map
  assert.equal(calls.length, count)
  assert.deepEqual(next.ai, first.ai)
  await writeFile(join(root, 'order.ts'), 'export function deleteOrder(id: string) { return id + "!" }')
  await analyze(root, enrich)
  assert.ok(calls.length > count)
})
test('failed or incomplete AI output preserves the previously saved map', async t => {
  const root = await repository(t)
  await analyze(root)
  const saved = await readFile(join(root, '.project-map/map.json'), 'utf8')
  await assert.rejects(analyze(root, (map, before) => enrichWithAi(map, before, async () => '{"nodes":[]}', route)), /缺少/)
  assert.equal(await readFile(join(root, '.project-map/map.json'), 'utf8'), saved)
})
test('host model stream assembles final blocks without duplicating deltas and rejects truncation', async () => {
  const seen = []
  const llm = { async *stream(options) {
    seen.push(options)
    yield { type: 'text-delta', index: 0, text: 'hello' }
    yield { type: 'block-end', index: 0, block: { type: 'text', text: 'hello world' } }
    yield { type: 'finish', reason: { kind: 'stop' } }
  } }
  assert.equal(await aiGenerator(llm, route, new AbortController().signal)('input'), 'hello world')
  assert.equal(seen[0].provider, route.provider)
  assert.equal(seen[0].messages[0].source.plugin, 'project-map')
  const failed = { async *stream() { yield { type: 'finish', reason: { kind: 'max-tokens' } } } }
  await assert.rejects(aiGenerator(failed, route, new AbortController().signal)('input'), /未完成/)
})
