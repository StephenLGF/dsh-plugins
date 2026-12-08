import assert from 'node:assert/strict'
import test from 'node:test'
import { adaptiveTree } from '../plugins/project-map/lib/tree.js'

function fixture() {
  const nodes = [{ id: 'root', parent: null }]
  for (let branch = 0; branch < 5; branch++) {
    const id = `dir${branch}`
    nodes.push({ id, parent: 'root' })
    for (let file = 0; file < 5; file++) {
      const child = `${id}/file${file}`
      nodes.push({ id: child, parent: id })
      for (let symbol = 0; symbol < 3; symbol++) nodes.push({ id: `${child}/symbol${symbol}`, parent: child })
    }
  }
  return nodes
}

test('small canvases automatically show less depth without hiding root siblings', () => {
  const nodes = fixture()
  const small = adaptiveTree(nodes, 500, 320, new Map())
  const large = adaptiveTree(nodes, 1800, 1200, new Map())
  assert.ok(large.nodes.length > small.nodes.length)
  for (let i = 0; i < 5; i++) assert.ok(small.nodes.some(node => node.id === `dir${i}`))
})

test('manual expansion retains ancestors, siblings and connecting parents', () => {
  const tree = adaptiveTree(fixture(), 500, 320, new Map([['dir0', true], ['dir0/file0', true]]))
  const ids = new Set(tree.nodes.map(node => node.id))
  assert.ok(ids.has('dir0/file0/symbol0'))
  assert.ok(ids.has('dir1'))
  for (const node of tree.nodes) if (node.parent) assert.ok(ids.has(node.parent))
})

test('explicit collapse survives viewport growth; resetting restores automatic rules', () => {
  const nodes = fixture()
  const closed = adaptiveTree(nodes, 1800, 1200, new Map([['dir0', false]]))
  assert.ok(!closed.nodes.some(node => node.id === 'dir0/file0'))
  const reset = adaptiveTree(nodes, 1800, 1200, new Map())
  assert.ok(reset.nodes.some(node => node.id === 'dir0/file0'))
})

test('siblings use explorer order: folders first, then natural case-insensitive names', () => {
  const nodes = [{ id: 'root', parent: null, kind: 'directory', name: 'project' },
    ...['file10.ts', 'Zoo', 'file2.ts', 'alpha', 'App.ts'].map(name => ({
      id: name, parent: 'root', name, kind: name.includes('.') ? 'file' : 'directory',
    }))]
  const tree = adaptiveTree(nodes, 1000, 600, new Map())
  assert.deepEqual(tree.children.get('root').map(node => node.name), ['alpha', 'Zoo', 'App.ts', 'file2.ts', 'file10.ts'])
  assert.deepEqual(tree.nodes.slice(1).map(node => node.name), ['alpha', 'Zoo', 'App.ts', 'file2.ts', 'file10.ts'])
})
