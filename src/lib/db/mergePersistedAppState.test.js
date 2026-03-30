import { describe, expect, it } from 'vitest'
import { APP_STATE_VERSION } from './appStateVersion.js'
import { mergePersistedAppState } from './mergePersistedAppState.js'

function minimalFresh() {
  return {
    version: APP_STATE_VERSION,
    settings: { soundEffectsEnabled: true, srsMaxPerSession: 36 },
    gamification: { xp: 0, level: 1 },
    cards: [],
    progress: {},
  }
}

describe('mergePersistedAppState', () => {
  it('ersetzt leere/fehlende Karten durch defaultCards und setzt needsPersist', () => {
    const fresh = minimalFresh()
    const defaultCards = [{ id: 'a', q: '1' }, { id: 'b', q: '2' }]
    const { merged, needsPersist } = mergePersistedAppState(
      fresh,
      { cards: [], progress: { a: 1 } },
      defaultCards,
      APP_STATE_VERSION,
    )
    expect(needsPersist).toBe(true)
    expect(merged.cards).toEqual(defaultCards)
    expect(merged.version).toBe(APP_STATE_VERSION)
    expect(merged.progress).toEqual({ a: 1 })
  })

  it('mischt neue Standard-Karten ein wenn version < stateVersion', () => {
    const fresh = minimalFresh()
    const savedCards = [{ id: 'a', user: 'keep' }]
    const defaultCards = [
      { id: 'a', user: 'replaced-by-saved' },
      { id: 'b', only: 'default' },
    ]
    const { merged, needsPersist } = mergePersistedAppState(
      fresh,
      { version: 1, cards: savedCards },
      defaultCards,
      APP_STATE_VERSION,
    )
    expect(needsPersist).toBe(true)
    expect(merged.version).toBe(APP_STATE_VERSION)
    const byId = Object.fromEntries(merged.cards.map((c) => [c.id, c]))
    expect(byId.a).toEqual({ id: 'a', user: 'keep' })
    expect(byId.b).toEqual({ id: 'b', only: 'default' })
  })

  it('lässt Karten unverändert wenn version aktuell und Karten vorhanden', () => {
    const fresh = minimalFresh()
    const savedCards = [{ id: 'x' }]
    const defaultCards = [{ id: 'x' }, { id: 'y' }]
    const { merged, needsPersist } = mergePersistedAppState(
      fresh,
      { version: APP_STATE_VERSION, cards: savedCards },
      defaultCards,
      APP_STATE_VERSION,
    )
    expect(needsPersist).toBe(false)
    expect(merged.cards).toEqual(savedCards)
  })

  it('deep-merged settings und gamification aus freshDefault als Basis', () => {
    const fresh = minimalFresh()
    const { merged } = mergePersistedAppState(
      fresh,
      {
        version: APP_STATE_VERSION,
        cards: [{ id: 'z' }],
        settings: { soundEffectsEnabled: false },
        gamification: { xp: 10 },
      },
      [{ id: 'z' }],
      APP_STATE_VERSION,
    )
    expect(merged.settings).toEqual({ soundEffectsEnabled: false, srsMaxPerSession: 36 })
    expect(merged.gamification).toEqual({ xp: 10, level: 1 })
  })
})
