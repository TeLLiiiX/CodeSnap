/**
 * Fachbegriffe DE/EN aus docs/aaa-extracted → Flash-Karten.
 * Zeilenformat: Deutsch → English — Erklärung
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs', 'aaa-extracted', 'Fachbegriffe mit Erklärung Englisch und Deutsch.docx.txt')
const OUT = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-fachbegriffe.js')
const P = 'AAA · Fachbegriffe DE/EN'

const RE = /^(.+?)\s*→\s*(.+?)\s*—\s*(.+)$/

function main() {
  const raw = fs.readFileSync(SRC, 'utf8').replace(/\r\n/g, '\n')
  const cards = []
  const seen = new Set()
  for (const line of raw.split('\n')) {
    const t = line.trim()
    const m = t.match(RE)
    if (!m) continue
    const front = `${m[1].trim()} → ${m[2].trim()}`
    const back = m[3].trim()
    if (front.length < 4 || back.length < 6) continue
    const k = front.toLowerCase()
    if (seen.has(k)) continue
    seen.add(k)
    cards.push({ front: front.slice(0, 220), back: back.slice(0, 2000) })
  }

  const header = `/**
 * Automatisch: node scripts/build-aaa-fachbegriffe-cards.mjs
 * Anzahl: ${cards.length}
 */
import { flash } from './cardUtils.js'

const P = ${JSON.stringify(P)}

export const aaaFachbegriffeCards = [
`
  const body = cards
    .map(
      (c, i) =>
        `  flash(${JSON.stringify(`aaa-fb-${String(i + 1).padStart(4, '0')}`)}, P, ${JSON.stringify(c.front)}, ${JSON.stringify(c.back)}, { masterclass: ${JSON.stringify(c.back)} }),`,
    )
    .join('\n')
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, `${header}${body}\n]\n`, 'utf8')
  console.log('Fachbegriffe:', cards.length)
}

main()
