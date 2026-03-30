/**
 * Blitz-Sturm: zeitlich begrenzte Sprint-Session (?blitz=sekunden).
 */

export const BLITZ_DEFAULT_SECONDS = 120
export const BLITZ_MIN_SECONDS = 30
export const BLITZ_MAX_SECONDS = 900

/**
 * @param {URLSearchParams} searchParams
 * @returns {number} 0 = aus, sonst Sekunden
 */
export function parseBlitzTotalSeconds(searchParams) {
  const raw = searchParams.get('blitz')
  if (raw == null || raw === '') return 0
  const lower = String(raw).toLowerCase()
  if (lower === '1' || lower === 'true' || lower === 'yes') return BLITZ_DEFAULT_SECONDS
  const n = parseInt(raw, 10)
  if (!Number.isFinite(n)) return BLITZ_DEFAULT_SECONDS
  if (n < BLITZ_MIN_SECONDS) return BLITZ_MIN_SECONDS
  return Math.min(BLITZ_MAX_SECONDS, n)
}

/** @param {string} deckKey */
export function readBlitzPersonalBest(deckKey) {
  try {
    const k = `ihk-blitzpb:v1:${deckKey.slice(0, 240)}`
    const raw = localStorage.getItem(k)
    if (!raw) return null
    const o = JSON.parse(raw)
    if (o && typeof o === 'object' && Number.isFinite(o.maxCombo))
      return { maxCombo: o.maxCombo, correct: o.correct ?? 0, at: o.at ?? 0 }
  } catch {
    /* ignore */
  }
  return null
}

/** @param {{ maxCombo: number, correct: number }} next @param {object|null} prev */
function beatsPersonalBest(next, prev) {
  if (!prev) return true
  if (next.maxCombo > prev.maxCombo) return true
  if (next.maxCombo === prev.maxCombo && next.correct > prev.correct) return true
  return false
}

/**
 * @param {string} deckKey
 * @param {{ maxCombo: number, correct: number }} stats
 */
export function writeBlitzPersonalBest(deckKey, stats) {
  try {
    const k = `ihk-blitzpb:v1:${deckKey.slice(0, 240)}`
    const prev = readBlitzPersonalBest(deckKey)
    if (!beatsPersonalBest(stats, prev)) return
    localStorage.setItem(k, JSON.stringify({ ...stats, at: Date.now() }))
  } catch {
    /* quota / private mode */
  }
}
