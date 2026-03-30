/**
 * Prüft: Jede Standard-Karte hat nutzbaren Tiefenblick; getMasterclassForCard liefert Blöcke.
 * Aufruf: node scripts/validate-masterclass.mjs
 */
import { ALL_DEFAULT_CARDS } from '../src/data/cards/index.js'
import { DEFAULT_CARD_COUNT as EXPECTED_CARD_COUNT } from '../src/data/defaultCardCount.js'
import { getMasterclassForCard } from '../src/lib/study/buildMasterclass.js'

if (ALL_DEFAULT_CARDS.length !== EXPECTED_CARD_COUNT) {
  console.error(
    `\n❌ defaultCardCount.js (${EXPECTED_CARD_COUNT}) ≠ ALL_DEFAULT_CARDS.length (${ALL_DEFAULT_CARDS.length}).\n` +
      'src/data/defaultCardCount.js anpassen oder Kartenbank prüfen.\n',
  )
  process.exit(1)
}

function isNonEmptyMasterclassSource(card) {
  const mc = card.masterclass
  if (mc == null) return false
  if (typeof mc === 'string') return mc.trim().length > 0
  if (typeof mc === 'object' && Array.isArray(mc.blocks)) return mc.blocks.length > 0
  return false
}

let errors = 0
const missingSource = []
const missingRender = []

for (const card of ALL_DEFAULT_CARDS) {
  if (!isNonEmptyMasterclassSource(card)) {
    missingSource.push(card.id)
    errors++
    continue
  }
  const data = getMasterclassForCard(card)
  if (!data?.blocks?.length) {
    missingRender.push(card.id)
    errors++
  }
}

if (errors) {
  if (missingSource.length) {
    console.error(`\n❌ Karten ohne masterclass-Quelle (${missingSource.length}):`)
    console.error(missingSource.join(', '))
  }
  if (missingRender.length) {
    console.error(`\n❌ getMasterclassForCard leer (${missingRender.length}):`)
    console.error(missingRender.join(', '))
  }
  console.error(`\nGesamt: ${ALL_DEFAULT_CARDS.length} Karten, ${errors} Fehler.\n`)
  process.exit(1)
}

console.log(
  `OK: ${ALL_DEFAULT_CARDS.length} Karten – jeweils Masterclass-Quelle und gerenderte Tiefenblick-Blöcke.`,
)
