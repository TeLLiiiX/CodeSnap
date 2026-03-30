import { describe, expect, it, vi } from 'vitest'
import { interleaveDeckByTopic } from './interleaveDeckByTopic.js'

describe('interleaveDeckByTopic', () => {
  it('returns empty or single as copy', () => {
    expect(interleaveDeckByTopic([])).toEqual([])
    const one = [{ id: '1', pathLabel: 'A' }]
    expect(interleaveDeckByTopic(one)).toEqual(one)
    expect(interleaveDeckByTopic(one)).not.toBe(one)
  })

  it('alternates two topics when counts match (deterministic rng)', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.3)
    const cards = [
      { id: 'a1', pathLabel: 'TopicA' },
      { id: 'a2', pathLabel: 'TopicA' },
      { id: 'b1', pathLabel: 'TopicB' },
      { id: 'b2', pathLabel: 'TopicB' },
    ]
    const out = interleaveDeckByTopic(cards)
    const labels = out.map((c) => c.pathLabel)
    for (let i = 0; i < labels.length - 1; i++) {
      expect(labels[i]).not.toBe(labels[i + 1])
    }
    vi.restoreAllMocks()
  })
})
