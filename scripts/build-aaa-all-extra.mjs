/**
 * Führt alle AAA-Zusatz-Generator-Scripts aus (nach extract:docs-aaa).
 */
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const scripts = [
  'build-aaa-fachbegriffe-cards.mjs',
  'build-aaa-mqtt-cards.mjs',
  'build-aaa-html-cards.mjs',
  'build-aaa-pm-cards.mjs',
  'build-aaa-ki-cards.mjs',
  'build-aaa-bti-cards.mjs',
  'build-aaa-ap1ap2-themen-cards.mjs',
]

for (const s of scripts) {
  const r = spawnSync(process.execPath, [path.join(__dirname, s)], {
    cwd: ROOT,
    stdio: 'inherit',
  })
  if (r.status !== 0) process.exit(r.status ?? 1)
}
console.log('OK build-aaa-all-extra')
