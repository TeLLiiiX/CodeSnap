/**
 * IndexedDB wrapper for IHK LernApp – all data client-side
 * Alle Aufrufe mit try/catch – bei Fehler stilles Fallback (null / no-op)
 */

import { openDB } from 'idb'
import { stripCardsForPersistence } from './cardPersistence.js'

const DB_NAME = 'ihk-lernapp-gamified'
const DB_VERSION = 3
const STORE_MAIN = 'state'

export async function getDB() {
  try {
    return await openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        try {
          if (!db.objectStoreNames.contains(STORE_MAIN)) {
            db.createObjectStore(STORE_MAIN, { keyPath: 'key' })
          }
        } catch {
          /* upgrade darf nicht werfen */
        }
      },
    })
  } catch {
    return null
  }
}

export async function loadState() {
  try {
    const db = await getDB()
    if (!db) return null
    const row = await db.get(STORE_MAIN, 'app')
    return row?.value ?? null
  } catch {
    return null
  }
}

/**
 * @returns {Promise<boolean>} true wenn geschrieben, sonst false (Quota, Private Mode, …)
 */
export async function saveState(state) {
  try {
    const db = await getDB()
    if (!db || !state || typeof state !== 'object') return false
    await db.put(STORE_MAIN, { key: 'app', value: stripCardsForPersistence(state) })
    return true
  } catch {
    return false
  }
}
