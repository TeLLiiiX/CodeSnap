/** Voreingestellte „Schicht“: Fokus AP1 vs. AP2 vs. alles (inkl. Prüfungsbank-Schwerpunkte dort, wo sinnvoll). */

/** @typedef {'all' | 'ap1' | 'ap2'} LearnContentLayer */

/**
 * @param {string | null | undefined} raw z. B. Query ?layer=ap1
 * @returns {LearnContentLayer | undefined} undefined = kein / leerer Parameter → Caller nutzt Settings
 */
export function normalizeLearnContentLayerParam(raw) {
  if (raw == null || String(raw).trim() === '') return undefined
  const s = String(raw)
    .trim()
    .toLowerCase()
  if (s === 'all' || s === 'mixed') return 'all'
  if (s === 'ap1' || s === 'einsteiger' || s === 'grundlagen') return 'ap1'
  if (s === 'ap2' || s === 'vertiefung') return 'ap2'
  return undefined
}

/**
 * @param {string | null | undefined} raw Settings-Wert
 * @returns {LearnContentLayer}
 */
export function coerceLearnContentLayerSetting(raw) {
  if (raw == null || String(raw).trim() === '') return 'all'
  const s = String(raw).trim().toLowerCase()
  if (s === 'ap1' || s === 'einsteiger' || s === 'grundlagen') return 'ap1'
  if (s === 'ap2' || s === 'vertiefung') return 'ap2'
  return 'all'
}

/**
 * @param {string | null | undefined} pathLabel
 * @param {LearnContentLayer} layer
 */
export function cardMatchesLearnContentLayer(pathLabel, layer) {
  if (!layer || layer === 'all') return true
  const pl = String(pathLabel || '')
  if (layer === 'ap2') return pl.includes('AP2')
  if (layer === 'ap1') {
    return pl.includes('AP1') || (pl.includes('Prüfungsbank') && !pl.includes('AP2'))
  }
  return true
}
