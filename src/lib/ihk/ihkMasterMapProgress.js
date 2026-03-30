/**
 * Leitet Mindmap-Status aus Karten-Fortschritt (SRS / spaced repetition) ab.
 * Kein separater ProgressManager — Anbindung an AppStore.state.progress + cards.
 */

/**
 * @param {{ zone_prefix?: string, status?: string }} node
 * @param {{ cards?: Array<{ id: string, pathLabel?: string }>, progress?: Record<string, { reps?: number, reviewCount?: number, lastOutcome?: string }> }} state
 * @returns {'locked' | 'in_progress' | 'mastered'}
 */
export function getMindmapNodeProgressStatus(node, state) {
  const prefix = node.zone_prefix
  if (!prefix || !Array.isArray(state?.cards) || state.cards.length === 0) {
    return node.status === 'in_progress' || node.status === 'mastered' ? node.status : 'locked'
  }

  const cards = state.cards.filter(
    (c) => c && typeof c.pathLabel === 'string' && c.pathLabel.startsWith(prefix)
  )
  if (cards.length === 0) return 'locked'

  const progress = state.progress ?? {}
  let reviewed = 0
  let strong = 0
  for (const c of cards) {
    const p = progress[c.id]
    if (!p) continue
    reviewed += 1
    const reps = typeof p.reps === 'number' ? p.reps : 0
    const rc = typeof p.reviewCount === 'number' ? p.reviewCount : 0
    const solid = p.lastOutcome === 'good' || p.lastOutcome === 'easy'
    if (reps >= 2 || rc >= 4 || (solid && rc >= 2)) strong += 1
  }

  if (reviewed === 0) return 'locked'
  const strongRatio = strong / cards.length
  const touchRatio = reviewed / cards.length
  if (strongRatio >= 0.35 || (touchRatio >= 0.7 && strongRatio >= 0.2)) return 'mastered'
  return 'in_progress'
}

/**
 * @param {Array<{ id: string, zone_prefix?: string, status?: string }>} nodes
 * @param {{ cards?: unknown[], progress?: Record<string, unknown> }} state
 * @returns {Record<string, 'locked'|'in_progress'|'mastered'>}
 */
export function buildMindmapStatusMap(nodes, state) {
  /** @type {Record<string, 'locked'|'in_progress'|'mastered'>} */
  const m = {}
  for (const n of nodes) {
    m[n.id] = getMindmapNodeProgressStatus(n, state)
  }
  return m
}

/**
 * @param {{ depends_on?: string[] }} node
 * @param {Record<string, 'locked'|'in_progress'|'mastered'>} statusMap
 */
export function prereqsMastered(node, statusMap) {
  const deps = node.depends_on
  if (!Array.isArray(deps) || deps.length === 0) return true
  return deps.every((id) => statusMap[id] === 'mastered')
}

/**
 * Gesperrt: noch locked, aber Voraussetzungen nicht alle mastered.
 */
export function isMindmapNodeBlocked(node, statusMap) {
  if (statusMap[node.id] !== 'locked') return false
  return !prereqsMastered(node, statusMap)
}

/** Sofort startbar: locked und alle Prereqs mastered. */
export function isMindmapNodeAvailable(node, statusMap) {
  if (statusMap[node.id] !== 'locked') return false
  return prereqsMastered(node, statusMap)
}

/**
 * Kante „lebt“: Vorgänger mastered, Nachfolger noch nicht abgeschlossen aber Pfad offen oder aktiv.
 * @param {{ from: string, to: string }} edge
 * @param {Map<string, { depends_on?: string[], id: string }>} nodesById
 * @param {Record<string, 'locked'|'in_progress'|'mastered'>} statusMap
 */
export function isMindmapEdgePathLive(edge, nodesById, statusMap) {
  if (statusMap[edge.from] !== 'mastered') return false
  const target = nodesById.get(edge.to)
  if (!target) return false
  if (statusMap[edge.to] === 'in_progress') return true
  if (statusMap[edge.to] === 'locked' && prereqsMastered(target, statusMap)) return true
  return false
}
