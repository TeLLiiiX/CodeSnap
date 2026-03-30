/**
 * Layout & Kanten für die Strategic Command Map (cluster-basierte Spalten).
 */

export const CLUSTER_ORDER = ['HARDWARE', 'NETZWERK', 'SICHERHEIT', 'DEV', 'BUSINESS', 'SYSTEM', 'META']

const COL_W = 278
const ROW_H = 94
const PAD = 48
export const NODE_W = COL_W - 22
export const NODE_H = 78

/**
 * @param {Array<{ id: string, cluster?: string }>} nodes
 */
export function layoutStrategicMap(nodes) {
  const byCluster = new Map()
  for (const n of nodes) {
    const c = n.cluster || 'META'
    if (!byCluster.has(c)) byCluster.set(c, [])
    byCluster.get(c).push(n)
  }

  let maxRows = 0
  /** @type {Map<string, { x: number, y: number, w: number, h: number }>} */
  const geom = new Map()

  CLUSTER_ORDER.forEach((cluster, col) => {
    const list = byCluster.get(cluster) || []
    maxRows = Math.max(maxRows, list.length)
    list.forEach((n, row) => {
      const x = PAD + col * COL_W
      const y = PAD + row * ROW_H
      geom.set(n.id, { x, y, w: NODE_W, h: NODE_H })
    })
  })

  const width = PAD * 2 + CLUSTER_ORDER.length * COL_W
  const height = PAD * 2 + maxRows * ROW_H + 32

  return { geom, width, height, colW: COL_W, rowH: ROW_H }
}

/**
 * @param {Array<{ depends_on?: string[], id: string }>} nodes
 * @returns {Array<{ from: string, to: string }>}
 */
export function buildDependencyEdges(nodes) {
  const edges = []
  for (const n of nodes) {
    const deps = n.depends_on
    if (!Array.isArray(deps)) continue
    for (const fromId of deps) {
      if (fromId && fromId !== n.id) edges.push({ from: fromId, to: n.id })
    }
  }
  return edges
}

export const RELEVANCE_RGB = {
  AP1: '34, 211, 238',
  'AP2-AE': '167, 139, 250',
  'AP2-FISI': '251, 146, 60',
}

/**
 * @param {string} rel
 */
export function relevanceRgb(rel) {
  return RELEVANCE_RGB[rel] ?? RELEVANCE_RGB.AP1
}
