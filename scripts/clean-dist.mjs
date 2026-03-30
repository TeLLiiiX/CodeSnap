#!/usr/bin/env node
/**
 * Leert dist/ vor vite build – mit Retries gegen Windows EBUSY (OneDrive, Explorer, Vorschau).
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

try {
  await fs.access(dist)
} catch {
  process.exit(0)
}

try {
  await fs.rm(dist, {
    recursive: true,
    force: true,
    maxRetries: 20,
    retryDelay: 300,
  })
} catch (err) {
  console.error(
    '\n[build] dist/ konnte nicht gelösch werden (EBUSY / Datei gesperrt).\n' +
      'Typisch unter Windows: OneDrive-Sync, Explorer im Ordner „dist“, Bildvorschau.\n' +
      '→ Explorer zu „dist“ schließen, OneDrive kurz pausieren, ggf. „npm run build“ erneut.\n'
  )
  console.error(String(err?.message || err))
  process.exit(1)
}
