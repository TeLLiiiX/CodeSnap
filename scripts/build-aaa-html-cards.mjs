/**
 * HTML 5 / 7 / 8.docx.txt → Flash (Befehl / Bedeutung zeilenweise).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const FILES = ['HTML 5.docx.txt', 'HTML 7.docx.txt', 'HTML 8.docx.txt']
const OUT = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-html.js')
const P = 'AAA · HTML'

const SKIP = new Set(
  [
    'befehl',
    'bedeutung',
    'html',
    'grundaufbau',
    'html-befehle',
    'strukturierung und ausrichtung',
    'schriftbild',
    'externer link',
    'bereiche definieren',
    'formulare & benutzereingaben',
    'multimedia & einbindungen',
    'semantisches html',
    'tabellen',
    'listen',
  ].map((s) => s.toLowerCase()),
)

function looksCommandLine(t) {
  if (t.length < 3 || t.length > 200) return false
  if (SKIP.has(t.toLowerCase())) return false
  return t.includes('<') || t.includes('<!DOCTYPE')
}

function main() {
  const cards = []
  const seen = new Set()
  let fileIdx = 0

  for (const fn of FILES) {
    const fp = path.join(ROOT, 'docs', 'aaa-extracted', fn)
    if (!fs.existsSync(fp)) continue
    const lines = fs.readFileSync(fp, 'utf8').replace(/\r\n/g, '\n').split('\n')
    let pending = null
    for (const line of lines) {
      const t = line.trim()
      if (!t) continue
      const tl = t.toLowerCase()
      if (SKIP.has(tl)) {
        pending = null
        continue
      }
      if (pending == null && looksCommandLine(t)) {
        pending = t
        continue
      }
      if (pending != null) {
        if (looksCommandLine(t)) {
          pending = t
          continue
        }
        const front = `${pending.replace(/\s+/g, ' ')} (${path.basename(fn)})`
        const back = t.replace(/\s+/g, ' ')
        const k = front.toLowerCase()
        if (!seen.has(k) && back.length >= 4) {
          seen.add(k)
          cards.push({
            front: front.slice(0, 220),
            back: back.slice(0, 2000),
          })
        }
        pending = null
      }
    }
    fileIdx++
  }

  const header = `/**\n * Automatisch: node scripts/build-aaa-html-cards.mjs\n * Quellen: ${FILES.join(', ')}\n * Anzahl: ${cards.length}\n */\nimport { flash } from './cardUtils.js'\n\nconst P = ${JSON.stringify(P)}\n\nexport const aaaHtmlCards = [\n`
  const body = cards
    .map(
      (c, idx) =>
        `  flash(${JSON.stringify(`aaa-html-${String(idx + 1).padStart(4, '0')}`)}, P, ${JSON.stringify(c.front)}, ${JSON.stringify(c.back)}, { masterclass: ${JSON.stringify(c.back)} }),`,
    )
    .join('\n')
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, `${header}${body}\n]\n`, 'utf8')
  console.log('HTML:', cards.length)
}

main()
