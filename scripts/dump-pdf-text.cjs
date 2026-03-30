/* One-off / tooling: extract PDF text. Usage: node scripts/dump-pdf-text.cjs file1.pdf … */
const fs = require('fs')
const pdf = require('pdf-parse')

async function main() {
  const files = process.argv.slice(2)
  if (!files.length) {
    console.error('Usage: node scripts/dump-pdf-text.cjs <pdf> …')
    process.exit(1)
  }
  for (const f of files) {
    const buf = fs.readFileSync(f)
    const d = await pdf(buf)
    process.stdout.write(`\n\n===== ${f} (${d.numpages} pages) =====\n\n`)
    process.stdout.write(d.text)
    process.stdout.write('\n')
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
