/**
 * BTI Prüfungsthemen.docx.txt → Stichpunktkarten (kompakte Rückseite).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs', 'aaa-extracted', 'BTI Prüfungsthemen.docx.txt')
const OUT = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-bti-themen.js')
const P = 'AAA · BTI Prüfungsthemen'

const BACK_HINT =
  'BTI-Prüfungsthema: begründen, skizzieren oder ein typisches Anwendungsbeispiel nennen können (im Unterricht/Skript vertiefen).'

function main() {
  const lines = fs.readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n').split('\n')
  const cards = []
  const seen = new Set()

  for (const line of lines) {
    const t = line.trim().replace(/\s+/g, ' ')
    if (t.length < 18) continue
    if (/^bti-?prüfungsthemen/i.test(t)) continue
    if (/^themen-auswahl/i.test(t)) continue
    if (/^\d+\.\s/.test(t)) continue
    const k = t.toLowerCase().slice(0, 120)
    if (seen.has(k)) continue
    seen.add(k)
    cards.push({
      front: `BTI: ${t.slice(0, 200)}`,
      back: `${BACK_HINT}\n\nStichpunkt: ${t.slice(0, 500)}`,
    })
    if (cards.length >= 100) break
  }

  const header = `/**\n * Automatisch: node scripts/build-aaa-bti-cards.mjs\n * Anzahl: ${cards.length}\n */\nimport { flash } from './cardUtils.js'\n\nconst P = ${JSON.stringify(P)}\n\nexport const aaaBtiThemenCards = [\n`
  const bodyOut = cards
    .map(
      (c, idx) =>
        `  flash(${JSON.stringify(`aaa-bti-${String(idx + 1).padStart(4, '0')}`)}, P, ${JSON.stringify(c.front)}, ${JSON.stringify(c.back)}, { masterclass: ${JSON.stringify(c.back)} }),`,
    )
    .join('\n')
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, `${header}${bodyOut}\n]\n`, 'utf8')
  console.log('BTI:', cards.length)
}

main()
