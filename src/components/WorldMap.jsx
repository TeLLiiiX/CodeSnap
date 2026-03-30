import React from 'react'
import { Link } from 'react-router-dom'
import { ADVENTURE_ZONES } from '../data/story/adventureNarrative.js'
import './WorldMap.css'

export function WorldMap() {
  return (
    <section className="world-map" aria-labelledby="world-map-title">
      <div className="world-map__header">
        <h2 id="world-map-title" className="world-map__title">
          Weltkarte
        </h2>
        <p className="world-map__subtitle">
          Wähle eine Region – du startest Lernen nur mit Karten aus diesem Thema.
        </p>
      </div>
      <div className="world-map__canvas">
        <div className="world-map__grid" aria-hidden>
          {Array.from({ length: 48 }).map((_, i) => (
            <span key={i} className="world-map__grid-cell" />
          ))}
        </div>
        <svg className="world-map__routes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <defs>
            <linearGradient id="world-map-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(228,184,122,0)" />
              <stop offset="35%" stopColor="rgba(228,184,122,0.35)" />
              <stop offset="65%" stopColor="rgba(99,102,241,0.25)" />
              <stop offset="100%" stopColor="rgba(52,211,153,0)" />
            </linearGradient>
          </defs>
          <path
            className="world-map__path"
            d="M 8 78 Q 28 52 48 48 T 92 22"
            fill="none"
            stroke="url(#world-map-line)"
            strokeWidth="0.35"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ul className="world-map__nodes">
          {ADVENTURE_ZONES.map((z, i) => {
            const q = encodeURIComponent(z.pathLabel)
            return (
              <li key={z.pathLabel} className="world-map__node-wrap" style={{ '--i': i }}>
                <Link className="world-map__node" to={`/lernen?zone=${q}`} title={z.pathLabel}>
                  <span className="world-map__node-glow" aria-hidden />
                  <span className="world-map__node-emblem" aria-hidden>
                    {z.emblem}
                  </span>
                  <span className="world-map__node-region">{z.region}</span>
                  <span className="world-map__node-path">{z.pathLabel}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
      <p className="world-map__footer">
        <Link to="/lernen" className="world-map__all-link">
          Alle Themen mischen →
        </Link>
      </p>
    </section>
  )
}
