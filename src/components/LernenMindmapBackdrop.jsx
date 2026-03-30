import React, { useMemo } from 'react'
import ihkMap from '../data/ihk_map.json'
import { getHighlightedMapNodeIds } from '../lib/ihk/lernenMindmapHighlight.js'
import { buildDependencyEdges, layoutStrategicMap } from '../lib/ihk/ihkStrategicMapLayout.js'
import './LernenMindmapBackdrop.css'

/**
 * @param {{
 *   zonePrefixDecoded: string | null,
 *   samplePathLabel?: string,
 *   showClusterGhost: boolean,
 *   reducedMotion?: boolean,
 * }} props
 */
export function LernenMindmapBackdrop({
  zonePrefixDecoded,
  samplePathLabel,
  showClusterGhost,
  reducedMotion = false,
}) {
  const nodes = useMemo(() => ihkMap.nodes ?? [], [])
  const layout = useMemo(() => layoutStrategicMap(nodes), [nodes])
  const edges = useMemo(() => buildDependencyEdges(nodes), [nodes])

  const highlightIds = useMemo(
    () => getHighlightedMapNodeIds(nodes, zonePrefixDecoded, samplePathLabel),
    [nodes, zonePrefixDecoded, samplePathLabel]
  )

  const { width, height, geom } = layout

  return (
    <div
      className={`lernen-map-bg${reducedMotion ? ' lernen-map-bg--reduced' : ''}`}
      aria-hidden
    >
      <div className="lernen-map-bg__frame">
        <svg
          className="lernen-map-bg__svg"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMid slice"
        >
          {edges.map((e) => {
            const ga = geom.get(e.from)
            const gb = geom.get(e.to)
            if (!ga || !gb) return null
            const x1 = ga.x + ga.w / 2
            const y1 = ga.y + ga.h
            const x2 = gb.x + gb.w / 2
            const y2 = gb.y
            const mid = (y1 + y2) / 2
            const d = `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`
            const hi = highlightIds.has(e.from) && highlightIds.has(e.to)
            return (
              <path
                key={`${e.from}-${e.to}`}
                d={d}
                className={`lernen-map-bg__edge${hi ? ' lernen-map-bg__edge--here' : ''}`}
              />
            )
          })}
          {nodes.map((n) => {
            const g = geom.get(n.id)
            if (!g) return null
            const hi = highlightIds.has(n.id)
            const ghost = showClusterGhost && !hi
            return (
              <rect
                key={n.id}
                x={g.x}
                y={g.y}
                width={g.w}
                height={g.h}
                rx={10}
                className={`lernen-map-bg__node${hi ? ' lernen-map-bg__node--you' : ''}${ghost ? ' lernen-map-bg__node--ghost' : ''}`}
              />
            )
          })}
        </svg>
      </div>
      <div className="lernen-map-bg__vignette" />
    </div>
  )
}
