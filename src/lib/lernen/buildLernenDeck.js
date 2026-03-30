/**
 * Gemeinsame Kartenliste für Lernen-Hub und Lernen-Session.
 * Fallback ohne navigation.state: caller übergibt state.cards (kein statischer Bank-Import).
 */

import { cardMatchesLearnContentLayer, coerceLearnContentLayerSetting } from './learnContentLayer.js'

function sanitizeStudyCards(arr) {
  if (!Array.isArray(arr)) return []
  return arr.filter((c) => c != null && c.id != null && String(c.id).length > 0)
}

/**
 * @param {{
 *   modeDue: boolean,
 *   modeWeak: boolean,
 *   dueQueue: unknown[],
 *   weakQueue: unknown[],
 *   locationStateCards: unknown,
 *   fallbackDeck: unknown[],
 *   zoneFilter: string | null,
 *   zonePrefix: string | null,
 *   contentLayer?: string | null,
 * }} p
 */
export function buildLernenDeck(p) {
  let raw = []
  if (p.modeDue) raw = [...p.dueQueue]
  else if (p.modeWeak) raw = [...p.weakQueue]
  else {
    const fromState = p.locationStateCards
    const fallback = Array.isArray(p.fallbackDeck) ? p.fallbackDeck : []
    const picked = Array.isArray(fromState) ? fromState : fallback
    raw = Array.isArray(picked) ? [...picked] : [...fallback]
  }
  let baseDeck = sanitizeStudyCards(raw)

  let filtered = baseDeck
  if (p.zoneFilter) {
    let decoded = p.zoneFilter
    try {
      decoded = decodeURIComponent(p.zoneFilter)
    } catch {
      /* roh */
    }
    filtered = baseDeck.filter((c) => c.pathLabel === decoded)
  } else if (p.zonePrefix) {
    let decoded = p.zonePrefix
    try {
      decoded = decodeURIComponent(p.zonePrefix)
    } catch {
      /* roh */
    }
    filtered = baseDeck.filter((c) => c.pathLabel.startsWith(decoded))
  }

  const layer = coerceLearnContentLayerSetting(p.contentLayer)
  if (layer !== 'all') {
    filtered = filtered.filter((c) => cardMatchesLearnContentLayer(c.pathLabel, layer))
  }

  return sanitizeStudyCards(filtered)
}
