/**
 * Kahoot-ähnlich: schneller richtig = mehr Punkte (bei gleichem Fragen-Ende).
 *
 * @param {number} deadlineMs – Server-/Host-Zeit Ende der Runde
 * @param {number} answeredAtMs – wann der Spieler tippte
 * @param {number} roundSeconds – Rundenlänge (für Max-Punkte-Referenz)
 * @param {number} [maxPoints]
 * @returns {number}
 */
export function battlePointsForCorrectAnswer(
  deadlineMs,
  answeredAtMs,
  roundSeconds,
  maxPoints = 1000
) {
  if (!Number.isFinite(deadlineMs) || !Number.isFinite(answeredAtMs)) return 0
  const total = Math.max(1, roundSeconds) * 1000
  const remaining = Math.max(0, Math.min(total, deadlineMs - answeredAtMs))
  const timeRatio = remaining / total
  return Math.round(maxPoints * (0.45 + 0.55 * timeRatio))
}

/**
 * Aufeinanderfolgende richtige Antworten – moderater Bonus (max. ~+60 %).
 * streakBefore = bereits erreichte Treffer *vor* dieser Runde (0 = erste Stufe ohne Bonus).
 *
 * @param {number} streakBefore
 * @returns {number} Multiplikator ≥ 1
 */
export function streakScoreMultiplier(streakBefore) {
  const s = Math.max(0, Math.floor(Number(streakBefore)) || 0)
  const capped = Math.min(s, 6)
  return Math.min(1.65, 1 + capped * 0.11)
}
