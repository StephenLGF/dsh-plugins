import { compactBox } from '@antv/hierarchy'
import type { HierarchyData } from '@antv/hierarchy'
import type { MapNode } from './types.ts'

/** Compact actual tree nodes without virtual edge-routing slots. */
export function treeLayout(nodes: MapNode[]) {
  const data = new Map<string, HierarchyData>(nodes.map(node => [node.id, { id: node.id, children: [] }]))
  for (const node of nodes) if (node.parent && data.has(node.parent)) data.get(node.parent)!.children!.push(data.get(node.id)!)
  const root = nodes.find(node => !node.parent)
  const positions = new Map<string, { x: number; y: number }>()
  if (root) compactBox(data.get(root.id)!, { direction: 'LR', getWidth: () => 230, getHeight: () => 34,
    getHGap: () => 24, getVGap: () => 4 }).eachNode(node => positions.set(node.id, { x: node.x, y: node.y }))
  return positions
}
