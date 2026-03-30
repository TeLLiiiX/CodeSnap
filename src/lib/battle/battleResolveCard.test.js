import { describe, expect, it } from 'vitest'
import { resolveBattleCard } from './battleResolveCard.js'

describe('resolveBattleCard', () => {
  it('bevorzugt embed', () => {
    const embed = { kind: 'mc', options: ['a', 'b'], correctIndex: 1, question: 'Q?', id: 'x' }
    const card = resolveBattleCard({ cardId: 'nope', embed }, {})
    expect(card?.correctIndex).toBe(1)
  })

  it('fällt auf cardById zurück', () => {
    const byId = { m1: { kind: 'mc', options: ['x'], correctIndex: 0, id: 'm1' } }
    expect(resolveBattleCard({ cardId: 'm1' }, byId)?.id).toBe('m1')
  })
})
