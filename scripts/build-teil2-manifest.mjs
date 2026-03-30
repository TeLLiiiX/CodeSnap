/**
 * Scannt public/assets/game/aufgaben rekursiv nach PDFs,
 * paart Aufgaben- und Lösungs-PDFs (gleiches Verzeichnis, Dateinamen),
 * schreibt public/assets/game/aufgaben/manifest.json
 *
 * Aufruf: node scripts/build-teil2-manifest.mjs
 */
import fs from 'fs'
import path from 'path'

const ROOT = path.join(process.cwd(), 'public', 'assets', 'game', 'aufgaben')
const OUT_SRC = path.join(process.cwd(), 'src', 'data', 'teil2-pdf-manifest.json')

/** @param {string} name */
function isSolutionPdf(name) {
  const n = name.toLowerCase()
  return /-lös\.pdf$/i.test(name) || /-loes\.pdf$/i.test(name) || /_loes\.pdf$/i.test(n)
}

/** @param {string} name */
function stem(name) {
  return name.replace(/\.pdf$/i, '')
}

/**
 * @param {string} solutionName
 */
function taskStemFromSolution(solutionName) {
  let s = stem(solutionName)
  s = s.replace(/-lös$/i, '').replace(/-loes$/i, '').replace(/_loes$/i, '')
  return s
}

/** Vergleichs-Stem: Unterstriche ↔ Bindestriche, klein */
function normStem(s) {
  return s.toLowerCase().replace(/_/g, '-').replace(/\s+/g, ' ').trim()
}

/**
 * @param {string} dir abs path
 * @param {string} baseRel posix relative from aufgaben root
 */
function walk(dir, baseRel = '') {
  /** @type {{ rel: string, name: string, full: string }[]} */
  const out = []
  if (!fs.existsSync(dir)) return out
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = baseRel ? `${baseRel}/${ent.name}` : ent.name
    const full = path.join(dir, ent.name)
    if (ent.isDirectory()) out.push(...walk(full, rel))
    else if (ent.name.toLowerCase().endsWith('.pdf')) out.push({ rel, name: ent.name, full })
  }
  return out
}

function main() {
  const all = walk(ROOT)
  const byDir = new Map()
  for (const p of all) {
    const d = path.posix.dirname(p.rel)
    if (!byDir.has(d)) byDir.set(d, [])
    byDir.get(d).push(p)
  }

  /** @type {{ id: string, sectionLabel: string, folderLabel: string, stemLabel: string, taskRel: string | null, solutionRel: string | null }[]} */
  const bundles = []

  for (const [dir, files] of byDir) {
    const tasks = files.filter((f) => !isSolutionPdf(f.name))
    const sols = files.filter((f) => isSolutionPdf(f.name))
    const usedSol = new Set()

    const sectionLabel = dir.includes('/') ? dir.split('/')[0] : dir
    const folderLabel = dir.includes('/') ? dir.slice(dir.indexOf('/') + 1) : dir

    for (const t of tasks) {
      const ts = stem(t.name)
      const nTs = normStem(ts)
      const hit = sols.find(
        (s) => !usedSol.has(s.rel) && normStem(taskStemFromSolution(s.name)) === nTs
      )
      if (hit) usedSol.add(hit.rel)
      const id = `${dir}/${ts}`.replace(/[^a-zA-Z0-9/_-]+/g, '_')
      bundles.push({
        id,
        sectionLabel,
        folderLabel,
        stemLabel: ts,
        taskRel: t.rel,
        solutionRel: hit ? hit.rel : null,
      })
    }

    for (const s of sols) {
      if (usedSol.has(s.rel)) continue
      const ts = taskStemFromSolution(s.name)
      const id = `${dir}/${ts}-nur-loesung`.replace(/[^a-zA-Z0-9/_-]+/g, '_')
      bundles.push({
        id,
        sectionLabel,
        folderLabel,
        stemLabel: ts,
        taskRel: null,
        solutionRel: s.rel,
      })
    }
  }

  bundles.sort((a, b) => {
    const s = a.sectionLabel.localeCompare(b.sectionLabel, 'de')
    if (s !== 0) return s
    const f = a.folderLabel.localeCompare(b.folderLabel, 'de')
    if (f !== 0) return f
    return a.stemLabel.localeCompare(b.stemLabel, 'de')
  })

  const manifest = {
    version: 1,
    generatedAt: new Date().toISOString(),
    basePath: 'assets/game/aufgaben',
    pdfCount: all.length,
    bundles,
  }

  fs.mkdirSync(ROOT, { recursive: true })
  fs.mkdirSync(path.dirname(OUT_SRC), { recursive: true })
  fs.writeFileSync(OUT_SRC, JSON.stringify(manifest, null, 2), 'utf8')
  console.log(`OK: ${all.length} PDFs → ${bundles.length} Einträge → ${OUT_SRC}`)
}

main()
