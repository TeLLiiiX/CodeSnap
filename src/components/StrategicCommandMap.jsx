import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  buildMindmapStatusMap,
  isMindmapEdgePathLive,
  isMindmapNodeAvailable,
  isMindmapNodeBlocked,
} from '../lib/ihk/ihkMasterMapProgress.js'
import {
  buildDependencyEdges,
  layoutStrategicMap,
  relevanceRgb,
} from '../lib/ihk/ihkStrategicMapLayout.js'
import './StrategicCommandMap.css'

function fitMapInView(vw, vh, lw, lh) {
  const margin = 48
  const kx = (vw - margin * 2) / lw
  const ky = (vh - margin * 2) / lh
  const k = Math.max(0.26, Math.min(Math.min(kx, ky), 0.92))
  return { tx: (vw - lw * k) / 2, ty: (vh - lh * k) / 2, k }
}

function computeFocusOnNode(vw, vh, geom, nodeId, baseK = 1.15) {
  const g = geom.get(nodeId)
  if (!g) return null
  const cx = g.x + g.w / 2
  const cy = g.y + g.h / 2
  const k = Math.max(0.45, Math.min(baseK, 2.1))
  return { tx: vw / 2 - cx * k, ty: vh / 2 - cy * k, k }
}

/**
 * @param {{
 *   data: { nodes?: unknown[], title?: string },
 *   studyState: unknown,
 *   fogOfWarEnabled: boolean,
 *   reducedMotion?: boolean,
 * }} props
 */
export function StrategicCommandMap({ data, studyState, fogOfWarEnabled, reducedMotion = false }) {
  const navigate = useNavigate()
  const viewportRef = useRef(null)
  const viewRef = useRef({ tx: 0, ty: 0, k: 0.6 })
  const panRef = useRef(null)

  const nodes = useMemo(() => (Array.isArray(data?.nodes) ? data.nodes : []), [data?.nodes])
  const layout = useMemo(() => layoutStrategicMap(nodes), [nodes])
  const edges = useMemo(() => buildDependencyEdges(nodes), [nodes])
  const nodesById = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes])
  const statusMap = useMemo(() => buildMindmapStatusMap(nodes, studyState), [nodes, studyState])

  const [view, setView] = useState({ tx: 0, ty: 0, k: 0.55 })
  const [briefing, setBriefing] = useState(null)
  const [animToken, setAnimToken] = useState(0)

  useEffect(() => {
    viewRef.current = view
  }, [view])

  const resetView = useCallback(() => {
    const vp = viewportRef.current
    if (!vp) return
    const next = fitMapInView(vp.clientWidth, vp.clientHeight, layout.width, layout.height)
    setView(next)
  }, [layout.height, layout.width])

  useLayoutEffect(() => {
    resetView()
  }, [resetView, layout.width, layout.height])

  const focusCameraOn = useCallback(
    (nodeId) => {
      const vp = viewportRef.current
      if (!vp) return () => {}
      const vw = vp.clientWidth
      const vh = vp.clientHeight
      const target = computeFocusOnNode(vw, vh, layout.geom, nodeId, reducedMotion ? 0.95 : 1.18)
      if (!target) return () => {}
      if (reducedMotion) {
        setView(target)
        return () => {}
      }
      const from = { ...viewRef.current }
      const start = performance.now()
      const duration = 560
      let raf = 0
      let cancelled = false
      const ease = (u) => 1 - (1 - u) ** 3
      const tick = (now) => {
        if (cancelled) return
        const t = ease(Math.min(1, (now - start) / duration))
        setView({
          tx: from.tx + (target.tx - from.tx) * t,
          ty: from.ty + (target.ty - from.ty) * t,
          k: from.k + (target.k - from.k) * t,
        })
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
      return () => {
        cancelled = true
        cancelAnimationFrame(raf)
      }
    },
    [layout.geom, reducedMotion]
  )

  useEffect(() => {
    if (!briefing?.id) return undefined
    return focusCameraOn(briefing.id)
  }, [briefing?.id, animToken, focusCameraOn])

  const onWheel = useCallback(
    (e) => {
      e.preventDefault()
      const vp = viewportRef.current
      if (!vp) return
      const rect = vp.getBoundingClientRect()
      const mx = e.clientX - rect.left
      const my = e.clientY - rect.top
      const factor = e.deltaY < 0 ? 1.085 : 1 / 1.085
      setView((prev) => {
        const newK = Math.max(0.22, Math.min(2.35, prev.k * factor))
        const wx = (mx - prev.tx) / prev.k
        const wy = (my - prev.ty) / prev.k
        return { tx: mx - wx * newK, ty: my - wy * newK, k: newK }
      })
    },
    []
  )

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return undefined
    const w = (e) => onWheel(e)
    el.addEventListener('wheel', w, { passive: false })
    return () => el.removeEventListener('wheel', w)
  }, [onWheel])

  const onPointerDown = useCallback((e) => {
    if (e.button !== 1 && !(e.button === 0 && e.altKey)) return
    e.preventDefault()
    const v = viewRef.current
    panRef.current = { px: e.clientX, py: e.clientY, tx: v.tx, ty: v.ty }
    e.currentTarget.setPointerCapture(e.pointerId)
  }, [])

  const onPointerMove = useCallback((e) => {
    const p = panRef.current
    if (!p) return
    const dx = e.clientX - p.px
    const dy = e.clientY - p.py
    setView((prev) => ({ ...prev, tx: p.tx + dx, ty: p.ty + dy }))
  }, [])

  const onPointerUp = useCallback((e) => {
    panRef.current = null
    try {
      e.currentTarget.releasePointerCapture(e.pointerId)
    } catch {
      /* ok */
    }
  }, [])

  const handleNodeActivate = useCallback(
    (n) => {
      setBriefing(n)
      setAnimToken((t) => t + 1)
    },
    []
  )

  useEffect(() => {
    if (!briefing) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setBriefing(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [briefing])

  const zoomBy = useCallback((delta) => {
    setView((prev) => ({
      ...prev,
      k: Math.max(0.22, Math.min(2.35, prev.k * delta)),
    }))
  }, [])

  return (
    <div className="scmap">
      <div className="scmap__toolbar">
        <div className="scmap__toolbar-cluster" aria-hidden>
          {(data?.clusters ?? []).map((c) => (
            <span key={c} className="scmap__cluster-pill">
              {c}
            </span>
          ))}
        </div>
        <div className="scmap__toolbar-actions">
          <button type="button" className="btn btn--ghost scmap__tool-btn" onClick={() => zoomBy(1.12)}>
            +
          </button>
          <button type="button" className="btn btn--ghost scmap__tool-btn" onClick={() => zoomBy(1 / 1.12)}>
            −
          </button>
          <button type="button" className="btn btn--ghost scmap__tool-btn" onClick={resetView}>
            Reset
          </button>
        </div>
        <p className="scmap__toolbar-hint">
          Mausrad = Zoom · mittlere Maustaste oder Alt+Ziehen = Schwenken · Knoten = Briefing
        </p>
      </div>

      <div
        ref={viewportRef}
        className={`scmap__viewport${fogOfWarEnabled ? ' scmap__viewport--fog-on' : ' scmap__viewport--fog-off'}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div
          className="scmap__world"
          style={{
            transform: `translate(${view.tx}px, ${view.ty}px) scale(${view.k})`,
            width: layout.width,
            height: layout.height,
          }}
        >
          <svg
            className="scmap__svg"
            width={layout.width}
            height={layout.height}
            aria-hidden
          >
            {edges.map((edge) => {
              const ga = layout.geom.get(edge.from)
              const gb = layout.geom.get(edge.to)
              if (!ga || !gb) return null
              const x1 = ga.x + ga.w / 2
              const y1 = ga.y + ga.h
              const x2 = gb.x + gb.w / 2
              const y2 = gb.y
              const mid = (y1 + y2) / 2
              const d = `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`
              const live =
                !reducedMotion && isMindmapEdgePathLive(edge, nodesById, statusMap)
              return (
                <path
                  key={`${edge.from}-${edge.to}`}
                  d={d}
                  className={`scmap__edge${live ? ' scmap__edge--pulse' : ''}`}
                />
              )
            })}
          </svg>

          {nodes.map((n) => {
            const g = layout.geom.get(n.id)
            if (!g) return null
            const st = statusMap[n.id]
            const blocked = isMindmapNodeBlocked(n, statusMap)
            const available = isMindmapNodeAvailable(n, statusMap)
            const rgb = relevanceRgb(n.relevance)

            const cls = [
              'scmap-node',
              st === 'mastered' && 'scmap-node--mastered',
              st === 'in_progress' && 'scmap-node--learning',
              available && 'scmap-node--available',
              fogOfWarEnabled && blocked && 'scmap-node--fogged',
              !fogOfWarEnabled && blocked && 'scmap-node--wireframe',
            ]
              .filter(Boolean)
              .join(' ')

            return (
              <button
                key={n.id}
                type="button"
                className={cls}
                style={{
                  left: g.x,
                  top: g.y,
                  width: g.w,
                  minHeight: g.h,
                  '--scmap-rgb': rgb,
                }}
                data-status={st}
                onClick={() => handleNodeActivate(n)}
              >
                <span className="scmap-node__topic">{n.topic}</span>
                <span className="scmap-node__meta">
                  <span className="scmap-node__cluster">{n.cluster}</span>
                  <span className="scmap-node__rel">{n.relevance}</span>
                  <span className="scmap-node__state">
                    {st === 'mastered' ? 'Erledigt' : st === 'in_progress' ? 'Läuft' : available ? 'Bereit' : 'Gesperrt'}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {briefing && (
        <aside className="scmap-briefing" role="dialog" aria-labelledby="scmap-briefing-title">
          <div className="scmap-briefing__panel">
            <button type="button" className="scmap-briefing__close" onClick={() => setBriefing(null)} aria-label="Schließen">
              ×
            </button>
            <p className="scmap-briefing__eyebrow">Mission Briefing · Code-Harvest</p>
            <h2 id="scmap-briefing-title" className="scmap-briefing__title">
              {briefing.topic}
            </h2>
            <dl className="scmap-briefing__dl">
              <div>
                <dt>Cluster</dt>
                <dd>{briefing.cluster}</dd>
              </div>
              <div>
                <dt>Prüfung</dt>
                <dd>{briefing.relevance}</dd>
              </div>
              <div>
                <dt>Zone</dt>
                <dd>{briefing.area}</dd>
              </div>
            </dl>
            <p className="scmap-briefing__body">
              Wähle „Mission starten“, um die zugehörigen Karten in <strong>Code-Harvest</strong> zu üben. Fortschritt
              und Streak werden wie gewohnt gezählt.
            </p>
            <div className="scmap-briefing__actions">
              <button type="button" className="btn btn--ghost" onClick={() => setBriefing(null)}>
                Zurück zur Map
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => {
                  const href = briefing.mission_link
                  if (href) navigate(href)
                }}
              >
                Mission starten
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  )
}
