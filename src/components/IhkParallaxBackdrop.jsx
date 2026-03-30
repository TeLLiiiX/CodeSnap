import React, { useEffect, useMemo, useState } from 'react'
import ihkMap from '../data/ihk_map.json'
import { buildDependencyEdges, layoutStrategicMap } from '../lib/ihk/ihkStrategicMapLayout.js'
import './IhkParallaxBackdrop.css'

const LAYER_FAR = 0.35
const LAYER_MID = 0.65
const LAYER_NEAR = 1

/**
 * Dezente IHK-Mindmap im globalen Hintergrund + Maus-Parallax (Tiefe).
 */
export function IhkParallaxBackdrop({ reducedMotion = false }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const nodes = useMemo(() => ihkMap.nodes ?? [], [])
  const layout = useMemo(() => layoutStrategicMap(nodes), [nodes])
  const edges = useMemo(() => buildDependencyEdges(nodes), [nodes])
  const { width, height, geom } = layout

  useEffect(() => {
    if (reducedMotion) return undefined

    const onMove = (e) => {
      const w = window.innerWidth || 1
      const h = window.innerHeight || 1
      setMouse({
        x: (e.clientX / w - 0.5) * 2,
        y: (e.clientY / h - 0.5) * 2,
      })
    }

    const onLeave = () => setMouse({ x: 0, y: 0 })

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseleave', onLeave)
    }
  }, [reducedMotion])

  const farStyle = reducedMotion
    ? undefined
    : {
        transform: `translate3d(${mouse.x * 6 * LAYER_FAR}px, ${mouse.y * 4 * LAYER_FAR}px, 0) scale(1.08)`,
      }
  const midStyle = reducedMotion
    ? undefined
    : {
        transform: `translate3d(${mouse.x * 10 * LAYER_MID}px, ${mouse.y * 7 * LAYER_MID}px, 0) scale(1.05)`,
      }
  const nearStyle = reducedMotion
    ? undefined
    : {
        transform: `translate3d(${mouse.x * 14 * LAYER_NEAR}px, ${mouse.y * 9 * LAYER_NEAR}px, 0) scale(1.02)`,
      }

  return (
    <div className="ihk-parallax" aria-hidden>
      <div className="ihk-parallax__glow ihk-parallax__glow--deep" style={farStyle} />
      <div className="ihk-parallax__map ihk-parallax__map--far" style={farStyle}>
        <svg className="ihk-parallax__svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice">
          {edges.map((edge) => {
            const ga = geom.get(edge.from)
            const gb = geom.get(edge.to)
            if (!ga || !gb) return null
            const x1 = ga.x + ga.w / 2
            const y1 = ga.y + ga.h
            const x2 = gb.x + gb.w / 2
            const y2 = gb.y
            const mid = (y1 + y2) / 2
            const d = `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`
            return (
              <path
                key={`f-${edge.from}-${edge.to}`}
                d={d}
                className="ihk-parallax__edge ihk-parallax__edge--far"
              />
            )
          })}
        </svg>
      </div>
      <div className="ihk-parallax__map ihk-parallax__map--mid" style={midStyle}>
        <svg className="ihk-parallax__svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice">
          {edges.map((edge) => {
            const ga = geom.get(edge.from)
            const gb = geom.get(edge.to)
            if (!ga || !gb) return null
            const x1 = ga.x + ga.w / 2
            const y1 = ga.y + ga.h
            const x2 = gb.x + gb.w / 2
            const y2 = gb.y
            const mid = (y1 + y2) / 2
            const d = `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`
            return (
              <path
                key={`m-${edge.from}-${edge.to}`}
                d={d}
                className="ihk-parallax__edge ihk-parallax__edge--mid"
              />
            )
          })}
          {nodes.map((n) => {
            const g = geom.get(n.id)
            if (!g) return null
            return (
              <rect
                key={n.id}
                x={g.x}
                y={g.y}
                width={g.w}
                height={g.h}
                rx={10}
                className="ihk-parallax__node"
              />
            )
          })}
        </svg>
      </div>
      <div className="ihk-parallax__vignette" style={nearStyle} />
    </div>
  )
}
