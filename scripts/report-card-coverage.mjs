#!/usr/bin/env node
/**
 * Übersicht Karten pro Thema – für Lernplan & Lückenanalyse.
 * Aufruf: npm run report:cards
 */
import { DEFAULT_CARD_COUNT, THEME_CARD_COUNTS } from '../src/data/cards/index.js'

const TARGET = 55

console.log(`\nGesamt: ${DEFAULT_CARD_COUNT} Karten in der Standard-Bank.\n`)
console.log(`Hinweis: Zielrichtung „ausreichend breit“ oft ≥ ${TARGET} pro großem Block (individuell anpassen).\n`)

const entries = Object.entries(THEME_CARD_COUNTS).sort((a, b) => a[0].localeCompare(b[0], 'de'))
let under = 0
for (const [name, n] of entries) {
  const mark = n < TARGET ? '  <' : '   '
  if (n < TARGET) under++
  console.log(`${mark} ${String(n).padStart(3)}  ${name}`)
}
if (under) {
  console.log(`\n→ ${under} Themen unter ${TARGET} Karten (Priorität beim Ausbauen).\n`)
} else {
  console.log('\n→ Alle gelisteten Themen ≥ Zielwert (nächster Schritt: Tiefe & Prüfungsnähe).\n')
}
