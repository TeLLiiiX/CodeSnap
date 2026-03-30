import { ap1GrundlagenCards } from './theme-ap1-grundlagen.js'
import { ap1HardwareCards } from './theme-ap1-hardware.js'
import { ap1NetworkCards } from './theme-ap1-network.js'
import { ap1SecurityCards } from './theme-ap1-security.js'
import { ap2UmlCards } from './theme-ap2-uml.js'
import { ap2SqlCards } from './theme-ap2-sql.js'
import { ap2ApiCards } from './theme-ap2-api.js'
import { ap2PatternsCards } from './theme-ap2-patterns.js'
import { wisoCards } from './theme-wiso.js'
import { ihkPruefungCards } from './theme-ihk-pruefung.js'
import { pruefungsbankCards } from './theme-pruefungsbank.js'
import { bwApPillarsCards } from './theme-bw-ap-pillars.js'
import { allAaaThemeCards, aaaThemeCardCounts } from './aaaBundle.js'

/**
 * Alle Standard-Karten: mehrere Themen-Dateien (theme-*.js), pathLabel pro Karte.
 * Inkl. AP Schwerpunkte (BW) – vorher in THEME_CARD_COUNTS gezählt, aber nicht gemerged.
 */
export const ALL_DEFAULT_CARDS = [
  ...ap1GrundlagenCards,
  ...ap1HardwareCards,
  ...ap1NetworkCards,
  ...ap1SecurityCards,
  ...ap2UmlCards,
  ...ap2SqlCards,
  ...ap2ApiCards,
  ...ap2PatternsCards,
  ...wisoCards,
  ...ihkPruefungCards,
  ...pruefungsbankCards,
  ...bwApPillarsCards,
  ...allAaaThemeCards,
]

export const DEFAULT_CARD_COUNT = ALL_DEFAULT_CARDS.length

/** Mindestanzahl pro Themen-Datei (zur Dokumentation / Tests) */
export const THEME_CARD_COUNTS = {
  'AP1 · Grundlagen': ap1GrundlagenCards.length,
  'AP1 · Hardware': ap1HardwareCards.length,
  'AP1 · Netzwerk': ap1NetworkCards.length,
  'AP1 · Sicherheit & Datenschutz': ap1SecurityCards.length,
  'AP2 · UML & OOP': ap2UmlCards.length,
  'AP2 · SQL & Datenbanken': ap2SqlCards.length,
  'AP2 · API & HTTP': ap2ApiCards.length,
  'AP2 · Entwurfsmuster': ap2PatternsCards.length,
  WiSo: wisoCards.length,
  'IHK · Prüfung & Ausbildung': ihkPruefungCards.length,
  Prüfungsbank: pruefungsbankCards.length,
  'AP Schwerpunkte (BW)': bwApPillarsCards.length,
  ...aaaThemeCardCounts,
}
