import { describe, expect, it, vi } from 'vitest'
import {
  applySm2Step,
  isCardDueToday,
  localDateKey,
  outcomeToQuality,
  recordShortIntervalReview,
  recordReviewOutcome,
} from './spacedRepetition.js'

describe('outcomeToQuality', () => {
  it('mappt Schwer/Gut/Einfach auf SM-2', () => {
    expect(outcomeToQuality('hard')).toBe(3)
    expect(outcomeToQuality('good')).toBe(4)
    expect(outcomeToQuality('easy')).toBe(5)
    expect(outcomeToQuality('again')).toBe(1)
  })
})

describe('applySm2Step lastOutcome', () => {
  it('setzt hard/good/easy nach Qualität', () => {
    const t0 = new Date('2026-06-01T12:00:00')
    expect(applySm2Step(null, 3, t0).lastOutcome).toBe('hard')
    expect(applySm2Step(null, 4, t0).lastOutcome).toBe('good')
    expect(applySm2Step(null, 5, t0).lastOutcome).toBe('easy')
  })
})

describe('spacedRepetition – Minuten-Frist', () => {
  it('isCardDueToday: nextReviewAt in der Zukunft → nicht fällig', () => {
    const future = new Date(Date.now() + 60_000).toISOString()
    const today = localDateKey()
    expect(isCardDueToday({ nextReview: today, nextReviewAt: future }, today, new Date())).toBe(false)
  })

  it('isCardDueToday: nextReviewAt in der Vergangenheit → fällig', () => {
    const past = new Date(Date.now() - 60_000).toISOString()
    const today = localDateKey()
    expect(isCardDueToday({ nextReview: today, nextReviewAt: past }, today, new Date())).toBe(true)
  })

  it('recordShortIntervalReview setzt nextReviewAt und lastOutcome again', () => {
    const now = new Date('2026-03-25T12:00:00Z')
    vi.useFakeTimers()
    vi.setSystemTime(now)
    const p = recordShortIntervalReview(null, 5, now)
    expect(p.lastOutcome).toBe('again')
    expect(p.nextReviewAt).toBeTruthy()
    const due = Date.parse(p.nextReviewAt)
    expect(due).toBe(now.getTime() + 5 * 60 * 1000)
    vi.useRealTimers()
  })

  it('recordReviewOutcome good enthält kein nextReviewAt aus Vorläufer', () => {
    const prev = recordShortIntervalReview(null, 1, new Date('2026-03-25T12:00:00Z'))
    expect(prev.nextReviewAt).toBeTruthy()
    const next = recordReviewOutcome(prev, 'good', new Date('2026-03-25T12:30:00Z'))
    expect(next.nextReviewAt).toBeUndefined()
    expect(next.lastOutcome).toBe('good')
  })
})
