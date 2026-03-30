/**
 * Liest docs/aaa-extracted/CMD Befehle.docx.txt → Windows-CMD/Shortcuts als Flash-Karten.
 * Aufruf: node scripts/build-aaa-cmd-cards.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC_TXT = path.join(ROOT, 'docs', 'aaa-extracted', 'CMD Befehle.docx.txt')
const OUT_JS = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-cmd.js')

const PATH_LABEL = 'AAA · Windows CMD & Shortcuts'

/** @param {string} line */
function cleanLine(line) {
  let t = line.trim()
  t = t.replace(/\s+itfux24\.com\s*$/i, '')
  t = t.replace(/\s+[a-z0-9-]+\.[a-z]{2,}\s*$/i, '')
  return t.trim()
}

/** @param {string} line */
function tryParseCard(line) {
  const t = cleanLine(line)
  if (t.length < 12) return null

  if (/\t\d+\s*$/.test(t)) return null
  if (/^inhalt$/i.test(t)) return null
  if (t === 'CMD-Befehle') return null
  if (/^kategorie$/i.test(t)) return null
  if (/^wichtigste befehle$/i.test(t)) return null

  const mdash = '\u2014' // —
  const endash = '\u2013' // –
  if (t.includes(mdash)) {
    const i = t.indexOf(mdash)
    const front = t.slice(0, i).trim()
    const back = t.slice(i + mdash.length).trim()
    if (front.length >= 3 && back.length >= 8) return { front, back }
  }
  if (t.includes(endash)) {
    const i = t.indexOf(endash)
    const front = t.slice(0, i).trim()
    const back = t.slice(i + endash.length).trim()
    if (front.length >= 3 && back.length >= 8) return { front, back }
  }

  const hyphen = /^(.+?)\s+-\s+(.+)$/
  const hm = t.match(hyphen)
  if (hm && hm[1].length >= 4 && hm[2].length >= 8 && /\s/.test(hm[1]) === false) {
    return { front: hm[1].trim(), back: hm[2].trim() }
  }

  if (/:/.test(t)) {
    const looksShortcut = /^Win\s+\+/i.test(t) || /^Alt\s+\+/i.test(t) || /^Ctrl\s+\+/i.test(t)
    const looksCmd =
      /^[a-z0-9_[./\\|<>\s]+:\s+/i.test(t) ||
      /^nslookup\s+\+/i.test(t) ||
      /^netsh\s+/i.test(t) ||
      /^[a-z]+\s+[a-z]+\s+[a-z]+:/i.test(t)
    if (looksShortcut || /^nvidia-smi:/i.test(t) || looksCmd) {
      const m = t.match(/^(.+?):\s+(.+)$/)
      if (m && m[1].length >= 4 && m[2].length >= 8) return { front: m[1].trim(), back: m[2].trim() }
    }
  }

  return null
}

/** @param {string} raw */
function parseCards(raw) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n')
  const cards = []
  const seen = new Set()

  for (const line of lines) {
    const card = tryParseCard(line)
    if (!card) continue
    if (card.front.length > 220) continue
    if (card.back.length > 2000) continue
    const key = card.front.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    cards.push(card)
  }

  return cards
}

function main() {
  if (!fs.existsSync(SRC_TXT)) {
    console.error('Fehlt:', SRC_TXT)
    process.exit(1)
  }

  const raw = fs.readFileSync(SRC_TXT, 'utf8')
  const cards = parseCards(raw)

  const header = `/**
 * Automatisch erzeugt: node scripts/build-aaa-cmd-cards.mjs
 * Quelle: docs/aaa-extracted/CMD Befehle.docx.txt
 * Anzahl: ${cards.length}
 */
import { flash } from './cardUtils.js'

const P = ${JSON.stringify(PATH_LABEL)}

export const aaaCmdCards = [
`

  const body = cards
    .map((c, i) => {
      const id = `aaa-cmd-${String(i + 1).padStart(4, '0')}`
      const f = JSON.stringify(c.front)
      const b = JSON.stringify(c.back)
      return `  flash(${JSON.stringify(id)}, P, ${f}, ${b}, { masterclass: ${b} }),`
    })
    .join('\n')

  const footer = `
]
`

  fs.mkdirSync(path.dirname(OUT_JS), { recursive: true })
  fs.writeFileSync(OUT_JS, header + body + footer, 'utf8')
  console.log(`OK: ${cards.length} Karten → ${path.relative(ROOT, OUT_JS)}`)
}

main()
