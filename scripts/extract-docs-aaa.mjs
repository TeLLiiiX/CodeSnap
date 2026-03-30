/**
 * Liest docs/aaa rekursiv: .docx / .potx → Klartext, .xlsx → Tab-Text,
 * .zip → Auspacken, darin .docx + .pdf.
 *
 * Ausgabe: docs/aaa-extracted/
 */
import { createRequire } from 'module'
import fs from 'fs'
import path from 'path'
import mammoth from 'mammoth'
import XLSX from 'xlsx'
import AdmZip from 'adm-zip'

const require = createRequire(import.meta.url)
const pdfParse = require('pdf-parse')

const root = path.join(process.cwd(), 'docs', 'aaa')
const outRoot = path.join(process.cwd(), 'docs', 'aaa-extracted')

function safeName(name) {
  return name.replace(/[<>:"/\\|?*]/g, '_').slice(0, 180)
}

function relToOutKey(rel) {
  return safeName(rel.split(path.sep).join('__'))
}

/** @returns {{ full: string, rel: string }[]} */
function walkAllFiles(dir, base = dir) {
  const list = []
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) list.push(...walkAllFiles(full, base))
    else list.push({ full, rel: path.relative(base, full) })
  }
  return list
}

async function docxToText(fullPath) {
  const buf = fs.readFileSync(fullPath)
  const { value } = await mammoth.extractRawText({ buffer: buf })
  return value || ''
}

function xlsxToText(fullPath) {
  const wb = XLSX.readFile(fullPath, { cellDates: true })
  let text = ''
  for (const sn of wb.SheetNames) {
    text += `\n\n### ${sn}\n\n`
    const sheet = wb.Sheets[sn]
    text += XLSX.utils.sheet_to_csv(sheet, { FS: '\t' })
  }
  return text
}

function zipInventoryList(zipPath) {
  const zip = new AdmZip(zipPath)
  return zip
    .getEntries()
    .filter((e) => !e.isDirectory)
    .map((e) => e.entryName)
    .join('\n')
}

function unzipTo(zipPath, destDir) {
  if (fs.existsSync(destDir)) fs.rmSync(destDir, { recursive: true, force: true })
  fs.mkdirSync(destDir, { recursive: true })
  const zip = new AdmZip(zipPath)
  zip.extractAllTo(destDir, true)
}

async function pdfToText(fullPath) {
  const buf = fs.readFileSync(fullPath)
  const data = await pdfParse(buf)
  return data.text || ''
}

function walkExt(dir, exts) {
  /** @type {string[]} */
  const out = []
  if (!fs.existsSync(dir)) return out
  const stack = [dir]
  while (stack.length) {
    const cur = stack.pop()
    for (const name of fs.readdirSync(cur, { withFileTypes: true })) {
      const full = path.join(cur, name.name)
      if (name.isDirectory()) stack.push(full)
      else if (exts.includes(path.extname(name.name).toLowerCase())) out.push(full)
    }
  }
  return out
}

async function main() {
  if (!fs.existsSync(root)) {
    console.error('Nicht gefunden:', root)
    process.exit(1)
  }
  fs.mkdirSync(outRoot, { recursive: true })

  const summary = []
  const entries = walkAllFiles(root, root)

  /** @type {{ full: string, rel: string }[]} */
  const zips = []
  for (const { full, rel } of entries) {
    const ext = path.extname(rel).toLowerCase()
    const key = relToOutKey(rel)

    try {
      if (ext === '.zip') {
        zips.push({ full, rel })
        continue
      }

      if (ext === '.docx') {
        const text = await docxToText(full)
        const outFile = path.join(outRoot, `${key}.txt`)
        fs.writeFileSync(outFile, text, 'utf8')
        summary.push({ rel, out: path.relative(process.cwd(), outFile), chars: text.length })
      } else if (ext === '.xlsx' || ext === '.xls') {
        const text = xlsxToText(full)
        const outFile = path.join(outRoot, `${key}.txt`)
        fs.writeFileSync(outFile, text, 'utf8')
        summary.push({ rel, out: path.relative(process.cwd(), outFile), chars: text.length })
      } else if (ext === '.pdf') {
        try {
          const text = await pdfToText(full)
          const outFile = path.join(outRoot, `${key}.txt`)
          fs.writeFileSync(outFile, text, 'utf8')
          summary.push({ rel, out: path.relative(process.cwd(), outFile), chars: text.length })
        } catch {
          const outFile = path.join(outRoot, `${key}.PDF_ERROR.txt`)
          fs.writeFileSync(outFile, 'PDF nicht lesbar (Scan/Verschlüsselung).\n', 'utf8')
          summary.push({ rel, pdf_error: true })
        }
      } else if (ext === '.potx') {
        try {
          const text = await docxToText(full)
          const outFile = path.join(outRoot, `${key}.txt`)
          fs.writeFileSync(outFile, text, 'utf8')
          summary.push({ rel, out: path.relative(process.cwd(), outFile), chars: text.length })
        } catch {
          const msg =
            '[PowerPoint-Vorlage .potx]\n\nMammoth kann keine POTX-Inhalte lesen. Bitte in PowerPoint öffnen oder als PDF/DOCX exportieren.\n'
          const outFile = path.join(outRoot, `${key}__HINWEIS.txt`)
          fs.writeFileSync(outFile, msg, 'utf8')
          summary.push({ rel, note: 'potx — siehe HINWEIS', out: path.relative(process.cwd(), outFile) })
        }
      } else {
        summary.push({ rel, skipped: ext || 'no-ext' })
      }
    } catch (err) {
      const errFile = path.join(outRoot, `${key}__ERROR.txt`)
      fs.writeFileSync(errFile, `${rel}\n\n${err.stack || err}`, 'utf8')
      summary.push({ rel, error: path.relative(process.cwd(), errFile) })
    }
  }

  for (const { full, rel } of zips) {
    const ext = '.zip'
    const key = relToOutKey(rel)
    const zipLabel = safeName(path.basename(rel, ext))
    try {
      const inv = zipInventoryList(full)
      const invFile = path.join(outRoot, `${key}__ZIP_INVENTORY.txt`)
      fs.writeFileSync(invFile, inv, 'utf8')
      const unzipDir = path.join(outRoot, `${key}__unpacked`)
      console.log('Entpacke ZIP:', rel)
      unzipTo(full, unzipDir)

      const innerDocx = walkExt(unzipDir, ['.docx'])
      const innerPdf = walkExt(unzipDir, ['.pdf'])
      const innerSheets = walkExt(unzipDir, ['.xlsx', '.xls'])
      let charsDocx = 0
      let charsPdf = 0
      let charsSheets = 0
      let pdfErrors = 0

      for (const p of innerDocx) {
        const r = path.relative(unzipDir, p)
        const outName = `${relToOutKey(path.join(zipLabel, r))}.txt`
        const outFile = path.join(outRoot, 'from-zip', zipLabel, outName)
        fs.mkdirSync(path.dirname(outFile), { recursive: true })
        try {
          const text = await docxToText(p)
          fs.writeFileSync(outFile, text, 'utf8')
          charsDocx += text.length
        } catch (err) {
          fs.writeFileSync(outFile + '.ERROR.txt', String(err), 'utf8')
        }
      }

      for (const p of innerPdf) {
        const r = path.relative(unzipDir, p)
        const outName = `${relToOutKey(path.join(zipLabel, r))}.txt`
        const outFile = path.join(outRoot, 'from-zip', zipLabel, outName)
        fs.mkdirSync(path.dirname(outFile), { recursive: true })
        try {
          const text = await pdfToText(p)
          fs.writeFileSync(outFile, text, 'utf8')
          charsPdf += text.length
        } catch {
          pdfErrors += 1
          fs.writeFileSync(
            outFile + '.PDF_ERROR.txt',
            'PDF konnte nicht gelesen werden (verschlüsselt, Bild-Scan oder defekt).\n',
            'utf8'
          )
        }
      }

      for (const p of innerSheets) {
        const r = path.relative(unzipDir, p)
        const outName = `${relToOutKey(path.join(zipLabel, r))}.txt`
        const outFile = path.join(outRoot, 'from-zip', zipLabel, outName)
        fs.mkdirSync(path.dirname(outFile), { recursive: true })
        try {
          const text = xlsxToText(p)
          fs.writeFileSync(outFile, text, 'utf8')
          charsSheets += text.length
        } catch (err) {
          fs.writeFileSync(outFile + '.ERROR.txt', String(err), 'utf8')
        }
      }

      summary.push({
        rel,
        zip_inventory: path.relative(process.cwd(), invFile),
        unpacked: path.relative(process.cwd(), unzipDir),
        inner_docx: innerDocx.length,
        inner_pdf: innerPdf.length,
        inner_sheets: innerSheets.length,
        chars_docx: charsDocx,
        chars_pdf: charsPdf,
        chars_sheets: charsSheets,
        pdf_errors: pdfErrors,
      })
    } catch (err) {
      const errFile = path.join(outRoot, `${key}__ZIP_ERROR.txt`)
      fs.writeFileSync(errFile, `${rel}\n\n${err.stack || err}`, 'utf8')
      summary.push({ rel, error: path.relative(process.cwd(), errFile) })
    }
  }

  fs.writeFileSync(path.join(outRoot, '_index.json'), JSON.stringify(summary, null, 2), 'utf8')
  console.log('Fertig. Index:', path.join(outRoot, '_index.json'))
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
