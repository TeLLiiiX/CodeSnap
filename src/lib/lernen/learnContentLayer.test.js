import { describe, expect, it } from 'vitest'
import {
  cardMatchesLearnContentLayer,
  coerceLearnContentLayerSetting,
  normalizeLearnContentLayerParam,
} from './learnContentLayer.js'

describe('learnContentLayer', () => {
  it('normalize: leer = kein Override', () => {
    expect(normalizeLearnContentLayerParam(null)).toBeUndefined()
    expect(normalizeLearnContentLayerParam('')).toBeUndefined()
    expect(normalizeLearnContentLayerParam('  ')).toBeUndefined()
  })

  it('normalize: Synonyme', () => {
    expect(normalizeLearnContentLayerParam('ap2')).toBe('ap2')
    expect(normalizeLearnContentLayerParam('vertiefung')).toBe('ap2')
    expect(normalizeLearnContentLayerParam('all')).toBe('all')
  })

  it('coerce Setting', () => {
    expect(coerceLearnContentLayerSetting(undefined)).toBe('all')
    expect(coerceLearnContentLayerSetting('ap1')).toBe('ap1')
  })

  it('cardMatches', () => {
    expect(cardMatchesLearnContentLayer('AP2 · X', 'ap2')).toBe(true)
    expect(cardMatchesLearnContentLayer('AP1 · X', 'ap2')).toBe(false)
    expect(cardMatchesLearnContentLayer('Prüfungsbank · x', 'ap1')).toBe(true)
    expect(cardMatchesLearnContentLayer('Prüfungsbank · AP2 · x', 'ap1')).toBe(false)
  })
})
