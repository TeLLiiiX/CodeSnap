/**
 * Lokale Bestenliste (nur dieser Browser) für LernAbenteuer
 */
const HALL_CHANGED_EVENT = 'ihk-lab-hall-changed'

export function notifyLabHallChanged() {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new Event(HALL_CHANGED_EVENT))
  }
}

/** @param {() => void} handler */
export function subscribeLabHallChanged(handler) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(HALL_CHANGED_EVENT, handler)
  return () => window.removeEventListener(HALL_CHANGED_EVENT, handler)
}

const STORAGE_KEY = 'ihk-lernapp-lab-hof-v1'
const MAX_ENTRIES = 28

/**
 * @typedef {{
 *   id: string
 *   sessionId?: string
 *   at: string
 *   filterLabel: string
 *   playerCount: number
 *   roundsPerPlayer: number
 *   winnerName: string
 *   winnerScore: number
 *   standings: { name: string, score: number }[]
 * }} LabHallEntry
 */

export function clearHallOfFame() {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
  notifyLabHallChanged()
}

export function readHallOfFame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

/** @param {Omit<LabHallEntry, 'id'>} entry @returns {boolean} */
export function appendHallOfFame(entry) {
  const prev = readHallOfFame()
  if (entry.sessionId && prev.some((e) => e.sessionId === entry.sessionId)) return false
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  const next = [{ ...entry, id }, ...prev].slice(0, MAX_ENTRIES)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    notifyLabHallChanged()
    return true
  } catch {
    /* Quota / private mode */
    return false
  }
}

/** Nach Siegerpunkten, dann Datum */
export function topByWinnerScore(entries, n = 6) {
  return [...entries]
    .sort((a, b) => {
      const ws = (b.winnerScore ?? 0) - (a.winnerScore ?? 0)
      if (ws !== 0) return ws
      return String(b.at).localeCompare(String(a.at))
    })
    .slice(0, n)
}
