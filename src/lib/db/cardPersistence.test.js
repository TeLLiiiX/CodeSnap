import { describe, expect, it } from 'vitest'
import { DECK_ID } from '../../data/cards/cardUtils.js'
import {
  CARD_STORAGE_COMPACT,
  hydrateCardsFromPersisted,
  mergeCompactExtraOntoDefault,
  shouldMigrateToCompactCardStorage,
  stripCardsForPersistence,
} from './cardPersistence.js'

describe('cardPersistence', () => {
  const d1 = { id: 'a', deckId: DECK_ID, kind: 'flash' }
  const d2 = { id: 'b', deckId: DECK_ID, kind: 'flash' }
  const custom = { id: 'csv-1', deckId: 'quest-custom', kind: 'flash' }

  it('mergeCompactExtraOntoDefault hängt nur unbekannte IDs an', () => {
    const merged = mergeCompactExtraOntoDefault([d1, d2], [custom, { id: 'a', deckId: 'x' }])
    expect(merged).toHaveLength(3)
    expect(merged[0]).toEqual(d1)
    expect(merged[1]).toEqual(d2)
    expect(merged[2]).toEqual(custom)
  })

  it('hydrateCardsFromPersisted: compact', () => {
    const out = hydrateCardsFromPersisted(
      { meta: { cardStorage: CARD_STORAGE_COMPACT }, cards: [custom] },
      [d1, d2],
    )
    expect(out).toHaveLength(3)
    expect(out[2]).toEqual(custom)
  })

  it('hydrateCardsFromPersisted: Legacy volle Liste', () => {
    const full = [d1, d2, custom]
    expect(hydrateCardsFromPersisted({ cards: full }, [d1])).toEqual(full)
  })

  it('stripCardsForPersistence behält nur Nicht-Masterbank-Karten', () => {
    const state = {
      version: 3,
      cards: [d1, custom],
      meta: {},
      progress: { a: { nextReview: '2099-01-01' } },
    }
    const stripped = stripCardsForPersistence(state)
    expect(stripped.cards).toEqual([custom])
    expect(stripped.meta.cardStorage).toBe(CARD_STORAGE_COMPACT)
    expect(stripped.progress).toEqual(state.progress)
  })

  it('shouldMigrateToCompactCardStorage false wenn schon compact', () => {
    expect(shouldMigrateToCompactCardStorage({ meta: { cardStorage: CARD_STORAGE_COMPACT } })).toBe(false)
    expect(shouldMigrateToCompactCardStorage({ meta: {}, cards: [d1] })).toBe(true)
  })
})
