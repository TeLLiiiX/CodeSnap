/**
 * Thema für Missions-Briefing aus ihk_map + aktueller Lernzone ableiten.
 */

/**
 * @param {string | null | undefined} zonePrefixDecoded decodeURIComponent-Ergebnis oder roh
 * @param {Array<{ zone_prefix?: string, topic?: string, id?: string }>} mapNodes
 * @param {string | undefined} samplePathLabel erste Karte pathLabel
 * @returns {{ topic: string, matchedNodeId: string | null }}
 */
export function resolveMissionBriefingTopic(zonePrefixDecoded, mapNodes, samplePathLabel) {
  const nodes = Array.isArray(mapNodes) ? mapNodes : []
  const path = typeof samplePathLabel === 'string' ? samplePathLabel : ''

  let best = null
  let bestLen = -1
  const zone = zonePrefixDecoded?.trim() || ''

  for (const n of nodes) {
    const p = n.zone_prefix
    if (!p || typeof n.topic !== 'string') continue
    if (zone && (zone === p || zone.startsWith(p))) {
      if (p.length > bestLen) {
        bestLen = p.length
        best = n
      }
    } else if (path && path.startsWith(p) && p.length > bestLen) {
      bestLen = p.length
      best = n
    }
  }

  if (best?.topic) {
    return { topic: best.topic, matchedNodeId: best.id ?? null }
  }

  if (zone) {
    return { topic: zone, matchedNodeId: null }
  }
  if (path) {
    return { topic: path.split('·')[0]?.trim() || path, matchedNodeId: null }
  }
  return { topic: 'die komplette IHK-Master-Fragenbank (alle Prüfungsbereiche)', matchedNodeId: null }
}

/**
 * @param {string | null | undefined} zonePrefixRaw
 * @param {string | null | undefined} zoneFilterRaw
 */
export function getMissionHubTitle(zonePrefixRaw, zoneFilterRaw) {
  const raw = zonePrefixRaw || zoneFilterRaw || ''
  if (!raw) return 'Basis-Citadelle'
  try {
    const d = decodeURIComponent(raw)
    if (d.includes('Grundlagen')) return 'Basis-Citadelle'
    const parts = d.split('·')
    const last = parts[parts.length - 1]?.trim()
    return last || d
  } catch {
    return 'Mission'
  }
}
