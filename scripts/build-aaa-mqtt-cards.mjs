/**
 * MQTT 8.docx.txt → Glossar-Karten (Tabellenblock „Wichtige Begriffe“).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs', 'aaa-extracted', 'MQTT 8.docx.txt')
const OUT = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-mqtt.js')
const P = 'AAA · MQTT'

function main() {
  const lines = fs.readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n').split('\n')
  let i = 0
  while (i < lines.length && !/^wichtige begriffe\s*$/i.test(lines[i].trim())) i++
  i++
  while (
    i < lines.length &&
    (!lines[i].trim() || /^(begriff|erklärung)\s*$/i.test(lines[i].trim()))
  )
    i++

  const cards = []
  const seen = new Set()
  while (i < lines.length) {
    const term = lines[i].trim()
    if (!term) {
      i++
      continue
    }
    if (/^wie funktioniert mqtt/i.test(term)) break

    i++
    while (i < lines.length && !lines[i].trim()) i++
    if (i < lines.length && /^\([^)]+\)\s*$/.test(lines[i].trim())) i++
    while (i < lines.length && !lines[i].trim()) i++
    const expl = (lines[i]?.trim() ?? '') || ''
    i++

    if (term.length >= 2 && expl.length >= 8 && !seen.has(term.toLowerCase())) {
      seen.add(term.toLowerCase())
      cards.push({
        front: `MQTT: ${term.slice(0, 180)}`,
        back: expl.slice(0, 2000),
      })
    }
  }

  const header = `/**\n * Automatisch: node scripts/build-aaa-mqtt-cards.mjs\n * Anzahl: ${cards.length}\n */\nimport { flash } from './cardUtils.js'\n\nconst P = ${JSON.stringify(P)}\n\nexport const aaaMqttCards = [\n`
  const body = cards
    .map(
      (c, idx) =>
        `  flash(${JSON.stringify(`aaa-mqtt-${String(idx + 1).padStart(3, '0')}`)}, P, ${JSON.stringify(c.front)}, ${JSON.stringify(c.back)}, { masterclass: ${JSON.stringify(c.back)} }),`,
    )
    .join('\n')
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, `${header}${body}\n]\n`, 'utf8')
  console.log('MQTT:', cards.length)
}

main()
