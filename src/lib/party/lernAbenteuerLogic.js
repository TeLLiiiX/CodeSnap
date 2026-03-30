/**
 * Hot-Seat-Mehrspieler: Kartenpool, Mischen, Zugreihenfolge
 */

const GRADABLE_KINDS = new Set(['flash', 'mc', 'subnet', 'radix', 'gap', 'free', 'match', 'order'])

/** Nur MC oder nur Karteikarten – leer = alle bewertbaren Typen */
export function filterGradableByKind(cards, kindFilter) {
  const g = filterGradableCards(cards)
  if (!kindFilter || kindFilter === 'all') return g
  return g.filter((c) => c.kind === kindFilter)
}

export function filterGradableCards(cards) {
  return (cards ?? []).filter((c) => c && GRADABLE_KINDS.has(c.kind))
}

export function shuffleInPlace(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Jede Runde: Spieler 0 … n-1 der Reihe nach */
export function buildTurnSequence(playerCount, roundsPerPlayer) {
  const seq = []
  for (let r = 0; r < roundsPerPlayer; r++) {
    for (let p = 0; p < playerCount; p++) seq.push(p)
  }
  return seq
}

export function defaultPlayerName(index) {
  return `Spieler ${index + 1}`
}

/** Eindeutige pathLabels aus Karten, sortiert (de) */
export function collectPathLabels(cards) {
  const g = filterGradableCards(cards)
  const set = new Set()
  for (const c of g) {
    const p = c.pathLabel?.trim()
    if (p) set.add(p)
  }
  return [...set].sort((a, b) => a.localeCompare(b, 'de'))
}

export function countByPathLabel(cards) {
  const g = filterGradableCards(cards)
  /** @type {Map<string, number>} */
  const m = new Map()
  for (const c of g) {
    const p = c.pathLabel?.trim() || '—'
    m.set(p, (m.get(p) || 0) + 1)
  }
  return m
}

/**
 * Fragenkette ohne **sofortige** Wiederholung: voller Pool wird gemischt durchgespielt,
 * erst danach neuer Durchgang (wieder gemischt). Fairer Hot-Seat als endloses
 * Ziehen aus einem Topf.
 */
/** Profile für Party: welche Kartentypen ins Spiel kommen (nach kindFilter & Thema). */
export function applyPartyTaskFilter(cards, taskStyle) {
  const list = cards ?? []
  if (!taskStyle || taskStyle === 'all') return list
  if (taskStyle === 'tap_only') {
    return list.filter((c) => ['flash', 'mc', 'order', 'match'].includes(c.kind))
  }
  if (taskStyle === 'recall') {
    return list.filter((c) => ['flash', 'mc'].includes(c.kind))
  }
  if (taskStyle === 'full_practice') {
    return list.filter((c) => ['flash', 'mc', 'gap', 'order', 'match', 'free'].includes(c.kind))
  }
  return list
}

export function buildCardQueueCyclic(pool, totalTurns) {
  if (!pool?.length || totalTurns <= 0) return []
  const out = []
  while (out.length < totalTurns) {
    const batch = shuffleInPlace([...pool])
    for (let i = 0; i < batch.length && out.length < totalTurns; i++) {
      out.push(batch[i])
    }
  }
  return out
}
