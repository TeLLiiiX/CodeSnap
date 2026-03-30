/**
 * Spaced Repetition (SM-2 angelehnt) – lokales Datum, kompatibel mit Heatmap (lastRating).
 */

/**
 * @typedef {{
 *   ease?: number,
 *   interval?: number,
 *   reps?: number,
 *   nextReview?: string,
 *   nextReviewAt?: string,
 *   lastRating?: string,
 *   lastOutcome?: 'again' | 'hard' | 'good' | 'easy',
 *   reviewCount?: number,
 * }} CardProgress
 */

/** Minuten-Presets nach Fehlantwort (AnkiDroid-ähnlich) */
export const SRS_WRONG_INTERVAL_MINUTES = [1, 5, 10]

/** YYYY-MM-DD in lokaler Zeitzone */
export function localDateKey(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

function parseLocalDateKey(key) {
  const [y, mo, da] = key.split('-').map(Number)
  return new Date(y, mo - 1, da)
}

/** @param {string} key YYYY-MM-DD */
export function addLocalDays(key, days) {
  const dt = parseLocalDateKey(key)
  dt.setDate(dt.getDate() + days)
  return localDateKey(dt)
}

/**
 * SM-2 Update. quality: 0–5 (wir nutzen 1 = wiederholen, 4 = gut)
 * @param {CardProgress | null | undefined} prev
 * @param {number} quality
 * @param {Date} [now]
 * @returns {CardProgress}
 */
export function applySm2Step(prev, quality, now = new Date()) {
  const today = localDateKey(now)
  const isoNow = now.toISOString()
  const reviewCount = (typeof prev?.reviewCount === 'number' ? prev.reviewCount : 0) + 1
  /** @type {'again' | 'hard' | 'good' | 'easy'} */
  let lastOutcome
  if (quality < 3) lastOutcome = 'again'
  else if (quality === 3) lastOutcome = 'hard'
  else if (quality >= 5) lastOutcome = 'easy'
  else lastOutcome = 'good'
  let ease = typeof prev?.ease === 'number' ? prev.ease : 2.5
  let interval = typeof prev?.interval === 'number' ? prev.interval : 0
  let reps = typeof prev?.reps === 'number' ? prev.reps : 0

  if (quality < 3) {
    reps = 0
    interval = 1
    ease = Math.max(1.3, ease - 0.2)
  } else {
    if (reps === 0) interval = 1
    else if (reps === 1) interval = 6
    else interval = Math.max(1, Math.round(interval * ease))
    reps += 1
    ease = ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    ease = Math.max(1.3, ease)
  }

  const nextReview = addLocalDays(today, interval)
  return {
    ease,
    interval,
    reps,
    nextReview,
    lastRating: isoNow,
    lastOutcome,
    reviewCount,
  }
}

/** @param {'again' | 'hard' | 'good' | 'easy'} outcome */
export function outcomeToQuality(outcome) {
  switch (outcome) {
    case 'easy':
      return 5
    case 'good':
      return 4
    case 'hard':
      return 3
    case 'again':
    default:
      return 1
  }
}

/**
 * @param {CardProgress | null | undefined} prev
 * @param {'again' | 'hard' | 'good' | 'easy'} outcome
 * @param {Date} [now]
 */
export function recordReviewOutcome(prev, outcome, now = new Date()) {
  return applySm2Step(prev, outcomeToQuality(outcome), now)
}

/**
 * Nach Fehler: festes Minuten-Intervall (wie Lern-Stufen bei Anki) + leichte SM-2-Strafe.
 * @param {CardProgress | null | undefined} prev
 * @param {number} minutes
 * @param {Date} [now]
 */
export function recordShortIntervalReview(prev, minutes, now = new Date()) {
  const today = localDateKey(now)
  const isoNow = now.toISOString()
  const reviewCount = (typeof prev?.reviewCount === 'number' ? prev.reviewCount : 0) + 1
  let ease = typeof prev?.ease === 'number' ? prev.ease : 2.5
  ease = Math.max(1.3, ease - 0.2)
  const due = new Date(now.getTime() + Math.max(1, minutes) * 60 * 1000)
  return {
    ease,
    interval: typeof prev?.interval === 'number' ? prev.interval : 0,
    reps: 0,
    nextReview: today,
    nextReviewAt: due.toISOString(),
    lastRating: isoNow,
    lastOutcome: 'again',
    reviewCount,
  }
}

/**
 * Karte ist fällig (Kalender **oder** Minute über nextReviewAt).
 * @param {CardProgress | null | undefined} p
 * @param {string} todayKey
 * @param {Date} [now]
 */
export function isCardDueToday(p, todayKey, now = new Date()) {
  if (p?.nextReviewAt) {
    const t = Date.parse(p.nextReviewAt)
    if (!Number.isNaN(t)) return now.getTime() >= t
  }
  if (!p?.nextReview) return true
  return p.nextReview <= todayKey
}

/**
 * @param {object[]} cards – Karten mit id
 * @param {Record<string, CardProgress>} progress
 * @param {string} todayKey
 * @returns {{ card: object, nextReview: string | null, isNew: boolean }[]}
 */
export function listDueMeta(cards, progress, todayKey, now = new Date()) {
  const out = []
  for (const card of cards) {
    if (!card?.id) continue
    const p = progress[card.id]
    if (!isCardDueToday(p, todayKey, now)) continue
    const isNew = !p?.nextReview
    out.push({
      card,
      nextReview: p?.nextReview ?? null,
      isNew,
    })
  }
  return out
}

/**
 * Session-Warteschlange: zuerst Überfällige (ältestes nextReview), dann neue Karten (gemischt), begrenzt.
 * @param {object[]} cards
 * @param {Record<string, CardProgress>} progress
 * @param {{ todayKey?: string, maxSession?: number, maxNew?: number, rng?: () => number }} [opts]
 */
export function buildDueSessionQueue(cards, progress, opts = {}) {
  const todayKey = opts.todayKey ?? localDateKey()
  const now = opts.now ?? new Date()
  const maxSession = opts.maxSession ?? 36
  const maxNew = opts.maxNew ?? 14
  const rng = opts.rng ?? Math.random

  const meta = listDueMeta(cards, progress, todayKey, now)
  const overdue = meta.filter((m) => !m.isNew)
  const fresh = meta.filter((m) => m.isNew)

  overdue.sort((a, b) => {
    const ak = a.nextReview || '0000-00-00'
    const bk = b.nextReview || '0000-00-00'
    return ak.localeCompare(bk)
  })

  const fromOverdue = overdue.map((m) => m.card).slice(0, maxSession)
  let remaining = maxSession - fromOverdue.length
  const takeNew = Math.min(remaining, maxNew, fresh.length)

  // Fisher–Yates für neue
  const newCards = fresh.map((m) => m.card)
  for (let i = newCards.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[newCards[i], newCards[j]] = [newCards[j], newCards[i]]
  }

  const fromNew = newCards.slice(0, takeNew)
  return [...fromOverdue, ...fromNew]
}

/** Nur Zähler für Badges / Hub */
export function countDueCards(cards, progress, todayKey = localDateKey(), now = new Date()) {
  return listDueMeta(cards, progress, todayKey, now).length
}

/**
 * Stärke der „Schwäche“ für Sortierung (0 = kein Kandidat)
 * @param {CardProgress | null | undefined} p
 */
export function weaknessScore(p) {
  if (!p || (p.reviewCount ?? 0) < 1) return 0
  let s = 0
  if (p.lastOutcome === 'again') s += 85
  if (p.lastOutcome === 'hard') s += 35
  s += Math.max(0, (2.5 - (p.ease ?? 2.5)) * 35)
  if ((p.reps ?? 0) <= 1 && (p.reviewCount ?? 0) >= 2) s += 30
  return Math.round(s * 10) / 10
}

/** Mindest-Score, um in die Schwächen-Session zu rutschen */
const WEAK_THRESHOLD = 22

/**
 * @param {CardProgress | null | undefined} p
 */
export function isWeakCardProgress(p) {
  return weaknessScore(p) >= WEAK_THRESHOLD
}

/**
 * Karten mit mindestens einer Bewertung, die im Rhythmus hängen / zuletzt gefailed
 * @param {object[]} cards
 * @param {Record<string, CardProgress>} progress
 * @param {{ maxSession?: number, rng?: () => number }} [opts]
 */
export function buildWeakSessionQueue(cards, progress, opts = {}) {
  const maxSession = opts.maxSession ?? 28

  const scored = []
  for (const card of cards) {
    if (!card?.id) continue
    const p = progress[card.id]
    const score = weaknessScore(p)
    if (score < WEAK_THRESHOLD) continue
    scored.push({ card, score })
  }
  scored.sort(
    (a, b) =>
      b.score - a.score || String(a.card.id || '').localeCompare(String(b.card.id || ''), 'de')
  )
  return scored.slice(0, maxSession).map((x) => x.card)
}

export function countWeakCards(cards, progress) {
  let n = 0
  for (const card of cards) {
    if (!card?.id) continue
    if (isWeakCardProgress(progress[card.id])) n += 1
  }
  return n
}

/**
 * Tageszähler für Milestones (ratingsTodayCount)
 * @param {Record<string, unknown> | undefined} meta
 * @param {Date} [now]
 */
export function bumpRatingsTodayMeta(meta, now = new Date()) {
  const today = localDateKey(now)
  const last = meta?.ratingsTodayDate
  const count = typeof meta?.ratingsTodayCount === 'number' ? meta.ratingsTodayCount : 0
  if (last !== today) {
    return { ...meta, ratingsTodayDate: today, ratingsTodayCount: 1 }
  }
  return { ...meta, ratingsTodayDate: today, ratingsTodayCount: count + 1 }
}
