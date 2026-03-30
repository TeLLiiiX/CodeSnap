import React from 'react'
import './BlitzStormAmbience.css'

/**
 * @param {{ combo: number, reducedMotion?: boolean }} props
 */
export function BlitzStormAmbience({ combo = 0, reducedMotion = false }) {
  const tier = combo >= 10 ? 3 : combo >= 5 ? 2 : combo >= 2 ? 1 : 0

  return (
    <div
      className={`blitz-ambience blitz-ambience--tier-${tier}${reducedMotion ? ' blitz-ambience--still' : ''}`}
      aria-hidden
    >
      <div className="blitz-ambience__mesh" />
      <div className="blitz-ambience__bolts" />
      <div className="blitz-ambience__ring" />
      {tier >= 2 && !reducedMotion && <div className="blitz-ambience__pulse" />}
    </div>
  )
}
