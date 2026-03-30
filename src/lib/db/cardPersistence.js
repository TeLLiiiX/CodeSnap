/**
 * Kompakte Karten-Persistenz: Standard-Fragenbank (deckId quest-ihk-master-bank)
 * liegt nicht redundant in IndexedDB — nur CSV-/Custom-Quest-Karten.
 */

import { DECK_ID } from '../../data/cards/cardUtils.js'

export const CARD_STORAGE_COMPACT = 'compact-v1'

/**
 * @param {object[]} defaultCards
 * @param {object[]} extraCards Nur Nicht-Masterbank-Karten (persistiert)
 */
export function mergeCompactExtraOntoDefault(defaultCards, extraCards) {
  const extra = Array.isArray(extraCards) ? extraCards : []
  const defaultIds = new Set(defaultCards.map((c) => c?.id).filter(Boolean))
  const out = [...defaultCards]
  for (const c of extra) {
    if (!c?.id) continue
    if (defaultIds.has(c.id)) continue
    out.push(c)
  }
  return out
}

/**
 * Aus IDB-Rohdaten volle Kartenliste für den Store rekonstruieren.
 */
export function hydrateCardsFromPersisted(saved, defaultCards) {
  if (!saved || typeof saved !== 'object') return [...defaultCards]
  if (saved.meta?.cardStorage === CARD_STORAGE_COMPACT) {
    return mergeCompactExtraOntoDefault(defaultCards, saved.cards)
  }
  const raw = saved.cards
  if (Array.isArray(raw) && raw.length > 0) return raw
  return [...defaultCards]
}

/**
 * Payload für IndexedDB: Masterbank-Karten entfernen, Meta setzen.
 */
export function stripCardsForPersistence(state) {
  if (!state || typeof state !== 'object') return state
  const cards = state.cards
  const extras = Array.isArray(cards) ? cards.filter((c) => c && c.deckId !== DECK_ID) : []
  const prevMeta = state.meta && typeof state.meta === 'object' ? state.meta : {}
  return {
    ...state,
    cards: extras,
    meta: { ...prevMeta, cardStorage: CARD_STORAGE_COMPACT },
  }
}

/** Einmalige Migration: alter Save ohne compact-Flag → neu wegschreiben */
export function shouldMigrateToCompactCardStorage(saved) {
  return !!(saved && typeof saved === 'object' && saved.meta?.cardStorage !== CARD_STORAGE_COMPACT)
}
