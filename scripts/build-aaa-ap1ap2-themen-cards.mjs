/**
 * AP1 und AP2 Themen.docx.txt → Gliederungskarten (nur Hauptinhalt, ohne TOC).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC = path.join(ROOT, 'docs', 'aaa-extracted', 'AP1 und AP2 Themen.docx.txt')
const OUT = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-ap1ap2-themen.js')
const P = 'AAA · AP1/AP2 Überblick (BWL · BTI · BTS)'

function extractContentBody(raw) {
  const marker = '3.4 Programmierung & Entwicklung (FIAE stark; FISI leicht)'
  const i = raw.indexOf(marker)
  if (i < 0) return raw
  const tail = raw.slice(i)
  const j = tail.indexOf('\n\n1. BWL – Betriebswirtschaftslehre')
  if (j < 0) return raw
  return tail.slice(j + 2)
}

/** @param {string} line */
function stripToc(line) {
  return line.replace(/\t\d+\s*$/u, '').trim()
}

/** @param {string} text */
function parseCards(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n')
  const cards = []
  let title = null
  let buf = []

  function flush() {
    if (!title) return
    const back = buf.map((l) => l.trim()).filter(Boolean).join('\n').trim()
    if (back.length >= 12) cards.push({ front: title.replace(/\s+/g, ' '), back })
    title = null
    buf = []
  }

  for (const line of lines) {
    const t = stripToc(line)
    if (!t) continue
    if (/^\d+(?:\.\d+)*\s+\S/u.test(t)) {
      flush()
      title = t
    } else if (title) buf.push(t)
  }
  flush()
  return cards
}

function main() {
  const raw = fs.readFileSync(SRC, 'utf8')
  const body = extractContentBody(raw)
  const cards = parseCards(body)

  const header = `/**\n * Automatisch: node scripts/build-aaa-ap1ap2-themen-cards.mjs\n * Anzahl: ${cards.length}\n */\nimport { flash } from './cardUtils.js'\n\nconst P = ${JSON.stringify(P)}\n\nexport const aaaAp1ap2ThemenCards = [\n`
  const linesOut = cards
    .map(
      (c, idx) =>
        `  flash(${JSON.stringify(`aaa-ap-${String(idx + 1).padStart(3, '0')}`)}, P, ${JSON.stringify(c.front.slice(0, 220))}, ${JSON.stringify(c.back.slice(0, 3500))}, { masterclass: ${JSON.stringify(c.back.slice(0, 3500))} }),`,
    )
    .join('\n')
  fs.mkdirSync(path.dirname(OUT), { recursive: true })
  fs.writeFileSync(OUT, `${header}${linesOut}\n]\n`, 'utf8')
  console.log('AP1/AP2 Themen:', cards.length)
}

main()
