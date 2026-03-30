/**
 * Hervorhebung von Mindmap-Knoten für Lernen-Backdrop (Zone / Pfad).
 *
 * @param {unknown[]} nodes
 * @param {string | null} zonePrefixDecoded
 * @param {string | undefined} samplePathLabel
 * @returns {Set<string>}
 */
export function getHighlightedMapNodeIds(nodes, zonePrefixDecoded, samplePathLabel) {
  const ids = new Set()
  const zone = zonePrefixDecoded?.trim() || ''
  const path = samplePathLabel || ''

  for (const n of nodes) {
    const zp = n.zone_prefix
    if (!zp) continue
    if (zone && (zone === zp || zone.startsWith(zp))) ids.add(n.id)
    else if (!zone && path.startsWith(zp)) ids.add(n.id)
  }

  if (ids.size === 0) {
    for (const n of nodes) {
      if (n.cluster === 'META') ids.add(n.id)
    }
  }
  return ids
}
