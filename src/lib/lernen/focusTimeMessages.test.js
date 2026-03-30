import { describe, expect, it } from 'vitest'
import { nextFocusMilestone, getSessionThanksMessage } from './focusTimeMessages.js'

describe('nextFocusMilestone', () => {
  it('returns null below first threshold', () => {
    expect(nextFocusMilestone(9, 0)).toBe(null)
    expect(nextFocusMilestone(10, 0)).toBe(10)
  })

  it('does not repeat', () => {
    expect(nextFocusMilestone(30, 25)).toBe(null)
    expect(nextFocusMilestone(45, 25)).toBe(45)
  })
})

describe('getSessionThanksMessage', () => {
  it('returns null for very short session', () => {
    expect(getSessionThanksMessage(1, 5)).toBe(null)
  })

  it('returns motivator for 2+ min', () => {
    const m = getSessionThanksMessage(2, 8)
    expect(m?.title).toBeTruthy()
    expect(m?.body).toMatch(/Minuten/i)
  })
})
