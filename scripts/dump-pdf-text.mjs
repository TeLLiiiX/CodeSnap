/**
 * Extrahiert reinen Text aus PDF-Dateien (z. B. für manuelle Karten-Erstellung).
 * Kein OCR – gescannte Seiten bleiben leer oder unbrauchbar.
 *
 * Ausgabe immer unter tools/pdf-text-dumps/ (wird nicht ins Repo empfohlen).
 *
 * Aufruf:
 *   node scripts/dump-pdf-text.mjs "public/assets/game/aufgaben/2024_Sommer-Teil2/…/x.pdf"
 *   node scripts/dump-pdf-text.mjs "C:\Pfad\zur\Datei.pdf"
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'

const require = createRequire(import.meta.url)
const pdfParse = require('pdf-parse')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.join(__dirname, '..')

function safeDumpName(pdfPath) {
  const rel = path.isAbsolute(pdfPath) ? path.basename(pdfPath) : pdfPath
  return rel
    .replace(/^public[/\\]/, '')
    .replace(/[/\\]/g, '__')
    .replace(/\.pdf$/i, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
}

async function main() {
  const arg = process.argv[2]
  if (!arg) {
    console.error('Nutze: node scripts/dump-pdf-text.mjs <pfad-zur.pdf>')
    process.exit(1)
  }
  const pdfPath = path.isAbsolute(arg) ? arg : path.join(REPO_ROOT, arg)
  if (!fs.existsSync(pdfPath)) {
    console.error('Datei nicht gefunden:', pdfPath)
    process.exit(1)
  }
  const buf = fs.readFileSync(pdfPath)
  const data = await pdfParse(buf)
  const text = (data.text || '').trim()

  const dumps = path.join(REPO_ROOT, 'tools', 'pdf-text-dumps')
  fs.mkdirSync(dumps, { recursive: true })
  const outPath = path.join(dumps, `${safeDumpName(arg)}.txt`)

  fs.writeFileSync(outPath, text + (text ? '\n' : ''), 'utf8')
  console.log(`OK: ${text.length} Zeichen → ${outPath}`)
  if (!text.length) {
    console.warn('Hinweis: Kein Text extrahiert (evtl. gescannt oder verschlüsselt).')
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
