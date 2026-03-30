/**
 * Projektmanagement 6.docx.txt → Abschnitte (nummeriert + ausgewählte Titel).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs', 'aaa-extracted', 'Projektmanagement 6.docx.txt')
const OUT = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-projektmanagement.js')
const P = 'AAA · Projektmanagement'

const EXTRA_TITLES = /^(\s*Lastenheft\s*|Pflichtenheft\s*|Magisches Dreieck\s*|Zeitplanung mit Netzplantechnik\s*)$/i

function isNewSection(line) {
  const t = line.trim()
  if (EXTRA_TITLES.test(t)) return true
  return /^\d+\.\s+\S/.test(t)
}

function main() {
  const lines = fs.readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n').split('\n')
  const cards = []
  let title = null
  let body = []

  function flush() {
    if (!title) return
    const b = body.map((x) => x.trim()).filter(Boolean).join('\n').trim()
    if (b.length >= 40 && b.length <= 3500) cards.push({ front: title, back: b })
    title = null
    body = []
  }

  for (const line of lines) {
    const t = line.trim()
    if (!t) continue
    if (isNewSection(t)) {
      flush()
      title = t.replace(/\s+/g, ' ')
    } else if (title) {
      body.push(t)
    }
  }
  flush()

  const seen = new Set()
  const unique = []
  for (const c of cards) {
    const k = c.front.toLowerCase()
    if (seen.has(k)) continue
    seen.add(k)
    unique.push(c)
  }

  const header = `/**\n * Automatisch: node scripts/build-aaa-pm-cards.mjs\n * Anzahl: ${unique.length}\n */\nimport { flash } from './cardUtils.js'\n\nconst P = ${JSON.stringify(P)}\n\nexport const aaaProjektmanagementCards = [\n`
  const bodyOut = unique
    .map(
      (c, idx) =>
        `  flash(${JSON.stringify(`aaa-pm-${String(idx + 1).padStart(3, '0')}`)}, P, ${JSON.stringify(c.front.slice(0, 200))}, ${JSON.stringify(c.back)}, { masterclass: ${JSON.stringify(c.back)} }),`,
    )
    .join('\n')
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, `${header}${bodyOut}\n]\n`, 'utf8')
  console.log('Projektmanagement:', unique.length)
}

main()
