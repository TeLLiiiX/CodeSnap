/**
 * KI Grundlagen 3.docx.txt → grobe Abschnittskarten (Leerzeilen-Blöcke).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs', 'aaa-extracted', 'KI Grundlagen 3.docx.txt')
const OUT = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-ki-grundlagen.js')
const P = 'AAA · KI-Grundlagen'

function main() {
  const text = fs.readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n')
  const chunks = text.split(/\n{3,}/).map((c) => c.trim()).filter(Boolean)
  const cards = []
  const seen = new Set()

  for (const ch of chunks) {
    const lines = ch.split('\n').map((l) => l.trim()).filter(Boolean)
    if (lines.length < 2) continue
    let title = lines[0].replace(/\s+/g, ' ')
    if (title.length < 12 || title.length > 140) continue
    if (/^https?:/i.test(title)) continue
    if (/^(rot|blau|grün):/i.test(title)) continue
    if (/^[a-z]/.test(title) && !title.startsWith('interpretierende')) continue

    let body = lines.slice(1).join('\n').trim()
    body = body.replace(/https?:\/\/\S+/g, '').trim()
    if (body.length < 80 || body.length > 4000) continue

    const k = title.toLowerCase()
    if (seen.has(k)) continue
    seen.add(k)
    cards.push({ front: title, back: body })
    if (cards.length >= 45) break
  }

  const header = `/**\n * Automatisch: node scripts/build-aaa-ki-cards.mjs\n * Anzahl: ${cards.length}\n */\nimport { flash } from './cardUtils.js'\n\nconst P = ${JSON.stringify(P)}\n\nexport const aaaKiGrundlagenCards = [\n`
  const bodyOut = cards
    .map(
      (c, idx) =>
        `  flash(${JSON.stringify(`aaa-ki-${String(idx + 1).padStart(3, '0')}`)}, P, ${JSON.stringify(c.front)}, ${JSON.stringify(c.back)}, { masterclass: ${JSON.stringify(c.back)} }),`,
    )
    .join('\n')
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, `${header}${bodyOut}\n]\n`, 'utf8')
  console.log('KI:', cards.length)
}

main()
