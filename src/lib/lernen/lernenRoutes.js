/** Zentrale Pfade für Quest / Lernen (Hub vs. Session). */

export const LERNEN_HUB_PATH = '/lernen'
export const LERNEN_SESSION_PATH = '/lernen/session'

/**
 * @param {string} [search] z. B. location.search inkl. "?"
 */
export function lernenSessionPath(search = '') {
  const s = search.startsWith('?') ? search.slice(1) : search
  return s ? `${LERNEN_SESSION_PATH}?${s}` : LERNEN_SESSION_PATH
}

/**
 * @param {URLSearchParams} params
 */
export function lernenSessionPathFromParams(params) {
  const q = params.toString()
  return q ? `${LERNEN_SESSION_PATH}?${q}` : LERNEN_SESSION_PATH
}
