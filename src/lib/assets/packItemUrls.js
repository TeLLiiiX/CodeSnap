/**
 * URLs zu 32×32-Items im mitgelieferten Pack (Ordner mit Leerzeichen → encodeURIComponent pro Segment).
 * Nur neutrale Item-Kacheln (Bücher, Schilde, …) – keine Portraits.
 */

const PACK_SEGMENTS = [
  'assets',
  'game',
  'Starterd Pack - 250K Waifus (2)',
  'Starterd Pack - 250K Waifus',
  'Items',
  '100 Items - 32x32',
]

/** Slug → [Unterordner, Dateiname] */
const HUB_SLUG_TO_ITEM = {
  grid: ['Books', '3.png'],
  boss: ['Shields', '2.png'],
  forge: ['Miscellaneous', '4.png'],
  trophy: ['Accessories', '5.png'],
  settings: ['Effects', '2.png'],
}

function joinPublicPath(baseUrl, segments) {
  const base = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`
  const path = segments.map(encodeURIComponent).join('/')
  return `${base}${path}`
}

/**
 * @param {string} slug hub-grid → grid, etc.
 * @returns {string|null}
 */
export function getPackHubIconUrl(slug) {
  const item = HUB_SLUG_TO_ITEM[slug]
  if (!item) return null
  const rawBase = import.meta.env.BASE_URL ?? '/'
  return joinPublicPath(rawBase, [...PACK_SEGMENTS, ...item])
}
