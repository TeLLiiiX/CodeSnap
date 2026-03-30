import { describe, expect, it } from 'vitest'
import { buildLernenDeck } from './buildLernenDeck.js'

const c = (id, pathLabel = 'Z') => ({ id, pathLabel })

describe('buildLernenDeck', () => {
  it('uses dueQueue when modeDue', () => {
    const deck = buildLernenDeck({
      modeDue: true,
      modeWeak: false,
      dueQueue: [c('1'), c('2')],
      weakQueue: [c('9')],
      locationStateCards: null,
      fallbackDeck: [],
      zoneFilter: null,
      zonePrefix: null,
    })
    expect(deck.map((x) => x.id)).toEqual(['1', '2'])
  })

  it('uses weakQueue when modeWeak', () => {
    const deck = buildLernenDeck({
      modeDue: false,
      modeWeak: true,
      dueQueue: [c('1')],
      weakQueue: [c('3')],
      locationStateCards: null,
      fallbackDeck: [],
      zoneFilter: null,
      zonePrefix: null,
    })
    expect(deck.map((x) => x.id)).toEqual(['3'])
  })

  it('uses locationStateCards when not due/weak', () => {
    const deck = buildLernenDeck({
      modeDue: false,
      modeWeak: false,
      dueQueue: [],
      weakQueue: [],
      locationStateCards: [c('a'), c('b')],
      fallbackDeck: [],
      zoneFilter: null,
      zonePrefix: null,
    })
    expect(deck.map((x) => x.id)).toEqual(['a', 'b'])
  })

  it('filters by zoneFilter (decoded pathLabel)', () => {
    const deck = buildLernenDeck({
      modeDue: false,
      modeWeak: false,
      dueQueue: [],
      weakQueue: [],
      locationStateCards: [c('1', 'A > B'), c('2', 'A > C')],
      zoneFilter: encodeURIComponent('A > B'),
      zonePrefix: null,
    })
    expect(deck).toHaveLength(1)
    expect(deck[0].id).toBe('1')
  })

  it('filters by zonePrefix', () => {
    const deck = buildLernenDeck({
      modeDue: false,
      modeWeak: false,
      dueQueue: [],
      weakQueue: [],
      locationStateCards: [c('1', 'Teil1/foo'), c('2', 'Teil2/bar')],
      fallbackDeck: [],
      zoneFilter: null,
      zonePrefix: 'Teil1',
    })
    expect(deck).toHaveLength(1)
    expect(deck[0].id).toBe('1')
  })

  it('drops cards without id', () => {
    const deck = buildLernenDeck({
      modeDue: true,
      modeWeak: false,
      dueQueue: [c('ok'), { pathLabel: 'x' }, null],
      weakQueue: [],
      locationStateCards: null,
      fallbackDeck: [],
      zoneFilter: null,
      zonePrefix: null,
    })
    expect(deck).toHaveLength(1)
    expect(deck[0].id).toBe('ok')
  })

  it('nutzt fallbackDeck wenn keine Session-Karten und nicht due/weak', () => {
    const deck = buildLernenDeck({
      modeDue: false,
      modeWeak: false,
      dueQueue: [],
      weakQueue: [],
      locationStateCards: null,
      fallbackDeck: [c('f1'), c('f2')],
      zoneFilter: null,
      zonePrefix: null,
    })
    expect(deck.map((x) => x.id)).toEqual(['f1', 'f2'])
  })

  it('filtert contentLayer ap2', () => {
    const deck = buildLernenDeck({
      modeDue: false,
      modeWeak: false,
      dueQueue: [],
      weakQueue: [],
      locationStateCards: [
        { id: '1', pathLabel: 'AP1 · Grundlagen' },
        { id: '2', pathLabel: 'AP2 · Netzwerk' },
      ],
      fallbackDeck: [],
      zoneFilter: null,
      zonePrefix: null,
      contentLayer: 'ap2',
    })
    expect(deck.map((x) => x.id)).toEqual(['2'])
  })

  it('contentLayer ap1 behält AP1 und Prüfungsbank ohne AP2', () => {
    const deck = buildLernenDeck({
      modeDue: false,
      modeWeak: false,
      dueQueue: [],
      weakQueue: [],
      locationStateCards: [
        { id: 'a', pathLabel: 'AP1 · Grundlagen' },
        { id: 'b', pathLabel: 'Prüfungsbank · AP Schwerpunkte · Wirtschaft' },
        { id: 'c', pathLabel: 'AP2 · Security' },
      ],
      fallbackDeck: [],
      zoneFilter: null,
      zonePrefix: null,
      contentLayer: 'ap1',
    })
    expect(deck.map((x) => x.id)).toEqual(['a', 'b'])
  })
})
