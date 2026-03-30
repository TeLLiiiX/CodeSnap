/**
 * Verhindert doppelte Profil-XP für dieselbe LernAbenteuer-Session (Strict Mode / Re-Renders).
 */
const XP_KEY = 'ihk-lernapp-lab-party-xp-v1'
const MAX_IDS = 120

/**
 * @param {string} sessionId
 * @returns {boolean} true wenn neu markiert (XP soll genau einmal gutgeschrieben werden)
 */
export function tryMarkPartyXpGranted(sessionId) {
  if (!sessionId || typeof sessionId !== 'string') return false
  try {
    const raw = localStorage.getItem(XP_KEY)
    const data = raw ? JSON.parse(raw) : { grantedSessionIds: [] }
    const ids = Array.isArray(data.grantedSessionIds) ? data.grantedSessionIds : []
    if (ids.includes(sessionId)) return false
    const next = [...ids, sessionId].slice(-MAX_IDS)
    localStorage.setItem(XP_KEY, JSON.stringify({ grantedSessionIds: next }))
    return true
  } catch {
    return false
  }
}

export function clearPartyXpMarks() {
  try {
    localStorage.removeItem(XP_KEY)
  } catch {
    /* ignore */
  }
}
