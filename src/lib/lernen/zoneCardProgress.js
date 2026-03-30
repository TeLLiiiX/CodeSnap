/**
 * Fortschritt innerhalb der aktuellen Kartenliste (SRS).
 */

/**
 * @param {Record<string, { reps?: number, reviewCount?: number, lastOutcome?: string } | undefined>} progress
 * @param {Array<{ id?: string }>} cards
 */
export function countZoneCardProgress(progress, cards) {
  const p = progress ?? {}
  let touched = 0
  let strong = 0
  for (const c of cards) {
    const id = c?.id
    if (!id) continue
    const pr = p[id]
    if (!pr) continue
    touched += 1
    const reps = typeof pr.reps === 'number' ? pr.reps : 0
    const rc = typeof pr.reviewCount === 'number' ? pr.reviewCount : 0
    const solid =
      pr.lastOutcome === 'good' || pr.lastOutcome === 'easy'
    if (reps >= 2 || rc >= 4 || (solid && rc >= 2)) strong += 1
  }
  const total = cards.length
  return {
    total,
    touched,
    strong,
    ratioTouched: total > 0 ? touched / total : 0,
    ratioStrong: total > 0 ? strong / total : 0,
  }
}
