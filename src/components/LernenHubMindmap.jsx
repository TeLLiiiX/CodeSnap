import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import ihkMap from '../data/ihk_map.json'
import { buildDependencyEdges, layoutStrategicMap } from '../lib/ihk/ihkStrategicMapLayout.js'
import { getHighlightedMapNodeIds } from '../lib/ihk/lernenMindmapHighlight.js'
import './LernenHubMindmap.css'

function fitMap(vw, vh, lw, lh) {
  const m = 24
  const k = Math.max(0.22, Math.min((vw - m * 2) / lw, (vh - m * 2) / lh, 0.88))
  return { tx: (vw - lw * k) / 2, ty: (vh - lh * k) / 2, k }
}

/**
 * Interaktive Mindmap (Pan/Zoom) für den Missions-Hub.
 * @param {{
 *   zonePrefixDecoded: string | null,
 *   samplePathLabel?: string,
 *   showClusterGhost: boolean,
 *   fogOfWarEnabled: boolean,
 *   reducedMotion?: boolean,
 * }} props
 */
export function LernenHubMindmap({
  zonePrefixDecoded,
  samplePathLabel,
  showClusterGhost,
  fogOfWarEnabled,
  reducedMotion = false,
  className = '',
}) {
  const viewportRef = useRef(null)
  const viewRef = useRef({ tx: 0, ty: 0, k: 0.5 })
  const panRef = useRef(null)

  const nodes = useMemo(() => ihkMap.nodes ?? [], [])
  const layout = useMemo(() => layoutStrategicMap(nodes), [nodes])
  const edges = useMemo(() => buildDependencyEdges(nodes), [nodes])
  const highlightIds = useMemo(
    () => getHighlightedMapNodeIds(nodes, zonePrefixDecoded, samplePathLabel),
    [nodes, zonePrefixDecoded, samplePathLabel]
  )

  const [view, setView] = useState({ tx: 0, ty: 0, k: 0.5 })

  useEffect(() => {
    viewRef.current = view
  }, [view])

  const resetView = useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    setView(fitMap(vp.clientWidth, vp.clientHeight, layout.width, layout.height))
  }, [layout.height, layout.width])

  useLayoutEffect(() => {
    resetView()
  }, [resetView, layout.width, layout.height])

  const onWheel = useCallback((e) => {
    e.preventDefault()
    const vp = viewportRef.current
    if (!vp) return
    const rect = vp.getBoundingClientRect()
    const mx = e.clientX - rect.left
    const my = e.clientY - rect.top
    const factor = e.deltaY < 0 ? 1.09 : 1 / 1.09
    setView((prev) => {
      const newK = Math.max(0.18, Math.min(2.2, prev.k * factor))
      const wx = (mx - prev.tx) / prev.k
      const wy = (my - prev.ty) / prev.k
      return { tx: mx - wx * newK, ty: my - wy * newK, k: newK }
    })
  }, [])

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return undefined
    const w = (e) => onWheel(e)
    el.addEventListener('wheel', w, { passive: false })
    return () => el.removeEventListener('wheel', w)
  }, [onWheel])

  const onPointerDown = useCallback((e) => {
    if (e.button !== 0 && e.button !== 1) return
    if (e.button === 0 && e.target.closest('button')) return
    e.preventDefault()
    const v = viewRef.current
    panRef.current = { px: e.clientX, py: e.clientY, tx: v.tx, ty: v.ty }
    e.currentTarget.setPointerCapture(e.pointerId)
  }, [])

  const onPointerMove = useCallback((e) => {
    const p = panRef.current
    if (!p) return
    setView((prev) => ({
      ...prev,
      tx: p.tx + (e.clientX - p.px),
      ty: p.ty + (e.clientY - p.py),
    }))
  }, [])

  const onPointerUp = useCallback((e) => {
    panRef.current = null
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      /* ok */
    }
  }, [])

  const { width, height, geom } = layout

  return (
    <div
      className={`lern-hub-map${fogOfWarEnabled ? ' lern-hub-map--fog' : ''}${reducedMotion ? ' lern-hub-map--reduced' : ''}${className ? ` ${className}` : ''}`}
    >
      <div className="lern-hub-map__chrome">
        <span className="lern-hub-map__label">Taktische Karte · Heilbronn-Franken</span>
        <button type="button" className="lern-hub-map__reset btn btn--ghost" onClick={resetView}>
          Ansicht
        </button>
      </div>
      <div
        ref={viewportRef}
        className="lern-hub-map__viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {fogOfWarEnabled && <div className="lern-hub-map__fog" aria-hidden />}
        <div
          className="lern-hub-map__world"
          style={{
            transform: `translate(${view.tx}px, ${view.ty}px) scale(${view.k})`,
            width,
            height,
          }}
        >
          <svg className="lern-hub-map__svg" width={width} height={height} aria-hidden>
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
                  className={`lern-hub-map__edge${hi ? ' lern-hub-map__edge--active' : ''}`}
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
                  className={`lern-hub-map__node${hi ? ' lern-hub-map__node--here' : ''}${ghost ? ' lern-hub-map__node--ghost' : ''}`}
                />
              )
            })}
          </svg>
        </div>
      </div>
      <p className="lern-hub-map__hint">Ziehen · Mausrad zoom · Fog schaltet Fokus</p>
    </div>
  )
}
