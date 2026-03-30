/**
 * AAA-Lernpaket: alle theme-aaa-*.js zentral gebündelt (ein Import in index.js).
 * Neue AAA-Themes: Datei anlegen, hier importieren + aaaThemeCardCounts ergänzen.
 */
import { aaaFragekatalogCards } from './theme-aaa-fragekatalog.js'
import { aaaCmdCards } from './theme-aaa-cmd.js'
import { aaaAngriffsmusterCards } from './theme-aaa-angriffsmuster.js'
import { aaaFachbegriffeCards } from './theme-aaa-fachbegriffe.js'
import { aaaMqttCards } from './theme-aaa-mqtt.js'
import { aaaHtmlCards } from './theme-aaa-html.js'
import { aaaProjektmanagementCards } from './theme-aaa-projektmanagement.js'
import { aaaKiGrundlagenCards } from './theme-aaa-ki-grundlagen.js'
import { aaaBtiThemenCards } from './theme-aaa-bti-themen.js'
import { aaaAp1ap2ThemenCards } from './theme-aaa-ap1ap2-themen.js'

/** Alle AAA-Karten in stabiler Reihenfolge für ALL_DEFAULT_CARDS */
export const allAaaThemeCards = [
  ...aaaFragekatalogCards,
  ...aaaCmdCards,
  ...aaaAngriffsmusterCards,
  ...aaaFachbegriffeCards,
  ...aaaMqttCards,
  ...aaaHtmlCards,
  ...aaaProjektmanagementCards,
  ...aaaKiGrundlagenCards,
  ...aaaBtiThemenCards,
  ...aaaAp1ap2ThemenCards,
]

/** Einträge für THEME_CARD_COUNTS (Report / Dokumentation) */
export const aaaThemeCardCounts = {
  'AAA · Fragekatalog mündlich (Teil 1)': aaaFragekatalogCards.length,
  'AAA · Windows CMD & Shortcuts': aaaCmdCards.length,
  'AAA · Angriffsmuster & Sofortmaßnahmen': aaaAngriffsmusterCards.length,
  'AAA · Fachbegriffe DE/EN': aaaFachbegriffeCards.length,
  'AAA · MQTT': aaaMqttCards.length,
  'AAA · HTML': aaaHtmlCards.length,
  'AAA · Projektmanagement': aaaProjektmanagementCards.length,
  'AAA · KI-Grundlagen': aaaKiGrundlagenCards.length,
  'AAA · BTI Prüfungsthemen': aaaBtiThemenCards.length,
  'AAA · AP1/AP2 Überblick (BWL · BTI · BTS)': aaaAp1ap2ThemenCards.length,
}
