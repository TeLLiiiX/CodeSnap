import { describe, expect, it } from 'vitest'
import { battlePointsForCorrectAnswer, streakScoreMultiplier } from './battlePoints.js'

describe('battlePointsForCorrectAnswer', () => {
  it('gibt mehr Punkte bei schnellerer Antwort', () => {
    const deadline = 100_000
    const early = battlePointsForCorrectAnswer(deadline, deadline - 20_000, 22)
    const late = battlePointsForCorrectAnswer(deadline, deadline - 2_000, 22)
    expect(early).toBeGreaterThan(late)
  })

  it('ist 0 wenn keine sinnvollen Zeiten', () => {
    expect(battlePointsForCorrectAnswer(NaN, 1, 22)).toBe(0)
  })
})

describe('streakScoreMultiplier', () => {
  it('steigt mit Streak und ist bei 0 neutral', () => {
    expect(streakScoreMultiplier(0)).toBe(1)
    expect(streakScoreMultiplier(3)).toBeGreaterThan(streakScoreMultiplier(1))
  })
})
