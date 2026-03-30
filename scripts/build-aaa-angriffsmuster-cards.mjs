/**
 * Angriffsmuster.docx.txt → genau die 10 Hauptkapitel als Flash-Karten (Whitelist).
 * Aufruf: node scripts/build-aaa-angriffsmuster-cards.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SRC_TXT = path.join(ROOT, 'docs', 'aaa-extracted', 'Angriffsmuster.docx.txt')
const OUT_JS = path.join(ROOT, 'src', 'data', 'cards', 'theme-aaa-angriffsmuster.js')

const PATH_LABEL = 'AAA · Angriffsmuster & Sofortmaßnahmen'

/** Reihenfolge = Kapitel im Dokument; Vergleich nach Normalisierung */
const MAIN_CHAPTER_TITLES = [
  'Netzwerk‑Scanning & Reconnaissance',
  'ARP‑Spoofing / Man‑in‑the‑Middle',
  'DNS‑Spoofing / DNS‑Hijacking',
  'Denial‑of‑Service (DoS/DDoS)',
  'Schwachstellen‑Exploitation',
  'WLAN‑Angriffe',
  'Passwort‑ und Authentifizierungsangriffe',
  'Social Engineering',
  'Malware & Ransomware',
  'Insider‑Threats',
]

function normKey(s) {
  return s
    .replace(/[\u2011\u2013\u2014\u2212\u00ad]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

const TITLE_KEYS = new Map(MAIN_CHAPTER_TITLES.map((t) => [normKey(t), t]))

function matchChapterTitle(trimmedLine) {
  const k = normKey(trimmedLine)
  return TITLE_KEYS.get(k) ?? null
}

/** @param {string} raw */
function parseCards(raw) {
  const lines = raw.replace(/\r\n/g, '\n').split('\n')
  const byTitle = new Map()

  let i = 0
  while (i < lines.length && !/^begriffserklärung$/i.test(lines[i].trim())) i++
  while (i < lines.length && lines[i].trim() !== '') i++

  while (i < lines.length) {
    const matched = matchChapterTitle(lines[i].trim())
    if (!matched) {
      i++
      continue
    }

    const canonicalTitle = matched
    i++
    while (i < lines.length && lines[i].trim() === '') i++

    const bodyLines = []
    while (i < lines.length) {
      const L = lines[i].trim()
      if (L === '') {
        i++
        continue
      }
      if (matchChapterTitle(L)) break
      bodyLines.push(L.replace(/\s+/g, ' '))
      i++
    }

    const body = bodyLines.join('\n').trim()
    if (body.length >= 40) byTitle.set(canonicalTitle, body)
  }

  return MAIN_CHAPTER_TITLES.filter((t) => byTitle.has(t)).map((front) => ({
    front,
    back: byTitle.get(front),
  }))
}

function main() {
  if (!fs.existsSync(SRC_TXT)) {
    console.error('Fehlt:', SRC_TXT)
    process.exit(1)
  }

  const raw = fs.readFileSync(SRC_TXT, 'utf8')
  const cards = parseCards(raw)

  const header = `/**
 * Automatisch erzeugt: node scripts/build-aaa-angriffsmuster-cards.mjs
 * Quelle: docs/aaa-extracted/Angriffsmuster.docx.txt
 * Anzahl: ${cards.length}
 */
import { flash } from './cardUtils.js'

const P = ${JSON.stringify(PATH_LABEL)}

export const aaaAngriffsmusterCards = [
`

  const body = cards
    .map((c, i) => {
      const id = `aaa-ang-${String(i + 1).padStart(3, '0')}`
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
