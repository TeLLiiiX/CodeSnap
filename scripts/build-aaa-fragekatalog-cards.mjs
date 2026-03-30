/**
 * Liest docs/aaa-extracted/Fragekatalog Teil1 5.docx.txt und erzeugt
 * src/data/cards/theme-aaa-fragekatalog.js (flash-Karten + masterclass = Rückseite).
 *
 * Aufruf: node scripts/build-aaa-fragekatalog-cards.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC_TXT = path.join(ROOT, 'docs', 'aaa-extracted', 'Fragekatalog Teil1 5.docx.txt')
const OUT_JS = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-fragekatalog.js')

const MAX_CARDS = 450
const PATH_LABEL = 'AAA · Fragekatalog mündlich (Teil 1)'

/** @param {string} line */
function isLikelyQuestion(line) {
  const t = line.trim()
  if (t.length < 8 || t.length > 320) return false
  if (/^fragen\s+zur\s+mündlichen/i.test(t)) return false
  if (/^inhalt$/i.test(t)) return false
  if (/^antwort:\s*/i.test(t)) return false
  if (/^warum:\s*/i.test(t)) return false
  if (/^\d+\s*$/i.test(t)) return false
  if (/^seite\s+\d/i.test(t)) return false

  if (/^[–\-•*]\s*\S/.test(t)) return false
  if (/^\d+\//.test(t)) return false
  if (/^\d+\.\d+\s/.test(t)) return false

  if (/\?\s*$/.test(t)) return true
  if (/(^|\s)erklären\??\s*$/i.test(t)) return true
  if (/^(nenne|welche|was ist|was sind|was bedeutet|was gibt es|erkläre|beschreibe|definiere|unterscheide|vergleiche|wofür|warum|wie |geben sie|nennen sie|unterschied zwischen)/i.test(t))
    return true
  if (/^erkläre und formuliere/i.test(t)) return true
  if (/^raid\s+erklären/i.test(t)) return true
  if (/^nenne alle\b/i.test(t)) return true
  if (/^symmetrisches und\b/i.test(t)) return true

  if (/^\d+\.\s*[A-ZÄÖÜ][A-Za-zÄÖÜ0-9]*\s*$/.test(t)) return true

  if (/^\d+\.\s+[A-Za-zÄÖÜ]/.test(t) && !/^\d+\.\s+\d+/.test(t)) {
    const rest = t.replace(/^\d+\.\s+/, '')
    if (/^[Ff]ragen|^Teil |^Kapitel /i.test(rest)) return false
    if (/^protokoll\b/i.test(rest)) return false
    if (/^[a-zäöüß]/.test(rest)) return false
    return /^[A-ZÄÖÜ]/.test(rest)
  }

  if (/:\s*$/.test(t) && t.length < 140 && !/[—–-]\s*[^—–-]+$/.test(t)) return true

  return false
}

/** @param {string} raw */
function parseCards(raw) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n')
  const cards = []
  let currentQ = null
  const answerParts = []

  function shouldSkipPair(front, back) {
    const f = front.trim()
    if (/^antwort:?\s*$/i.test(f)) return true
    if (/^frage:?\s*$/i.test(f)) return true
    if (front.length < 10 && /^\d+\.\s+\S+$/.test(f)) return true
    if (/primärschlüssel/i.test(f) && /^antwort:\s*ein fremdschlüssel/i.test(back.trim())) return true
    if (/^warum:\s*/i.test(f)) return true
    return false
  }

  function flushAnswer() {
    if (!currentQ) return
    const back = answerParts
      .map((l) => l.trimEnd())
      .filter((l) => l.length > 0)
      .join('\n')
      .trim()
    const front = currentQ.trim()
    if (front.length >= 8 && back.length >= 12 && !shouldSkipPair(front, back)) cards.push({ front, back })
  }

  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.length === 0) {
      if (currentQ) answerParts.push('')
      continue
    }

    if (isLikelyQuestion(trimmed) && currentQ != null) {
      flushAnswer()
      answerParts.length = 0
      currentQ = trimmed
      continue
    }

    if (currentQ == null) {
      if (isLikelyQuestion(trimmed)) currentQ = trimmed
      continue
    }

    answerParts.push(trimmed)
  }

  flushAnswer()

  const seen = new Set()
  const unique = []
  for (const c of cards) {
    const key = `${c.front}\n${c.back}`.slice(0, 200)
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(c)
  }

  return unique.slice(0, MAX_CARDS)
}

function escapeTemplate(str) {
  return JSON.stringify(str)
}

function main() {
  if (!fs.existsSync(SRC_TXT)) {
    console.error('Fehlt:', SRC_TXT)
    process.exit(1)
  }

  const raw = fs.readFileSync(SRC_TXT, 'utf8')
  const cards = parseCards(raw)

  const header = `/**
 * Automatisch erzeugt: node scripts/build-aaa-fragekatalog-cards.mjs
 * Quelle: docs/aaa-extracted/Fragekatalog Teil1 5.docx.txt
 * Anzahl: ${cards.length}
 */
import { flash } from './cardUtils.js'

const P = ${escapeTemplate(PATH_LABEL)}

export const aaaFragekatalogCards = [
`

  const body = cards
    .map((c, i) => {
      const id = `aaa-fk-${String(i + 1).padStart(4, '0')}`
      const f = escapeTemplate(c.front)
      const b = escapeTemplate(c.back)
      return `  flash(${escapeTemplate(id)}, P, ${f}, ${b}, { masterclass: ${b} }),`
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
