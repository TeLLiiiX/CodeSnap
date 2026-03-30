import { describe, expect, it } from 'vitest'
import { gradeCardAnswer } from './gradeCardAnswer.js'

describe('gradeCardAnswer', () => {
  it('returns false for missing card', () => {
    expect(gradeCardAnswer(null, true)).toBe(false)
  })

  it('grades flash with learnFlash', () => {
    const card = { kind: 'flash' }
    expect(gradeCardAnswer(card, false, { learnFlash: true })).toBe(true)
  })

  it('grades flash without learnFlash', () => {
    const card = { kind: 'flash' }
    expect(gradeCardAnswer(card, true)).toBe(true)
    expect(gradeCardAnswer(card, false)).toBe(false)
  })

  it('grades mc by correctIndex', () => {
    const card = { kind: 'mc', correctIndex: 1 }
    expect(gradeCardAnswer(card, 1)).toBe(true)
    expect(gradeCardAnswer(card, 0)).toBe(false)
  })

  it('grades subnet case-insensitively', () => {
    const card = { kind: 'subnet', expectedAnswer: '10.0.0.1' }
    expect(gradeCardAnswer(card, '  10.0.0.1  ')).toBe(true)
    expect(gradeCardAnswer(card, '10.0.0.2')).toBe(false)
  })

  it('grades radix numeric expected', () => {
    const card = { kind: 'radix', expectedAnswer: 42 }
    expect(gradeCardAnswer(card, '42')).toBe(true)
    expect(gradeCardAnswer(card, '041')).toBe(false)
  })

  it('grades gap with all blanks', () => {
    const card = {
      kind: 'gap',
      template: 'A ___ B ___',
      answers: ['one', 'two'],
    }
    expect(gradeCardAnswer(card, ['one', 'two'])).toBe(true)
    expect(gradeCardAnswer(card, ['one', 'wrong'])).toBe(false)
    expect(gradeCardAnswer(card, ['one'])).toBe(false)
  })

  it('grades free text against acceptedAnswers', () => {
    const card = { kind: 'free', acceptedAnswers: ['Ja', 'OK'] }
    expect(gradeCardAnswer(card, '  ja  ')).toBe(true)
    expect(gradeCardAnswer(card, 'nein')).toBe(false)
    expect(gradeCardAnswer(card, '')).toBe(false)
  })

  it('grades order: indices must match positions', () => {
    const card = { kind: 'order', items: ['a', 'b', 'c'] }
    expect(gradeCardAnswer(card, [0, 1, 2])).toBe(true)
    expect(gradeCardAnswer(card, [1, 0, 2])).toBe(false)
  })

  it('grades match pairs', () => {
    const card = {
      kind: 'match',
      pairs: [
        { left: 'A', right: '1' },
        { left: 'B', right: '2' },
      ],
    }
    expect(gradeCardAnswer(card, ['1', '2'])).toBe(true)
    expect(gradeCardAnswer(card, ['2', '1'])).toBe(false)
  })
})
