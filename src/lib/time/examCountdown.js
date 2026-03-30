/**
 * Nächster Prüfungstermin aus settings.examDates (Strings YYYY-MM-DD oder ISO)
 */

import { localDateKey } from '../study/spacedRepetition.js'

function atLocalMidnightFromKey(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/**
 * @param {unknown[]} examDates
 * @param {Date} [now]
 * @returns {{ isoDate: string, days: number } | null}
 */
export function getNextExamCountdown(examDates, now = new Date()) {
  const todayKey = localDateKey(now)
  const candidates = [...(examDates || [])]
    .map((e) => String(e).slice(0, 10))
    .filter((k) => /^\d{4}-\d{2}-\d{2}$/.test(k))
    .filter((k) => k >= todayKey)
    .sort()
  if (!candidates.length) return null
  const target = candidates[0]
  const dayMs = 86400000
  const diff = Math.round(
    (atLocalMidnightFromKey(target) - atLocalMidnightFromKey(todayKey)) / dayMs
  )
  return { isoDate: target, days: diff }
}

export function formatGermanDate(isoDate) {
  const [y, m, d] = isoDate.split('-').map(Number)
  if (!y || !m || !d) return isoDate
  try {
    return new Date(y, m - 1, d).toLocaleDateString('de-DE', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  } catch {
    return isoDate
  }
}
