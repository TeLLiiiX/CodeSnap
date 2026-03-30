/** Ohne 0, O, I, 1 – leichter vorlesbar. */
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

/**
 * @returns {string} 6 Zeichen
 */
export function generateRoomCode() {
  let s = ''
  for (let i = 0; i < 6; i++) {
    s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  }
  return s
}

/**
 * @param {string} raw
 * @returns {string | null}
 */
export function normalizeRoomCode(raw) {
  if (raw == null) return null
  const u = String(raw).trim().toUpperCase().replace(/[^0-9A-Z]/g, '')
  if (u.length !== 6) return null
  return u
}
