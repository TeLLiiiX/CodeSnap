import React, { useEffect, useState, useRef } from 'react'
import { getAdventureBeat } from '../data/story/adventureNarrative.js'
import './AdventureHud.css'

export function AdventureHud({
  enabled,
  pathLabel,
  cardIndex,
  totalCards,
  introDismissed,
  onDismissIntro,
  reducedMotion,
}) {
  const beat = getAdventureBeat(pathLabel)
  const [regionToast, setRegionToast] = useState(null)
  const prevLabel = useRef(pathLabel)

  useEffect(() => {
    if (!enabled) return
    if (cardIndex === 0) {
      prevLabel.current = pathLabel
      return
    }
    if (pathLabel && prevLabel.current && pathLabel !== prevLabel.current) {
      setRegionToast(beat.zoneEnter)
      const t = setTimeout(() => setRegionToast(null), reducedMotion ? 100 : 5200)
      prevLabel.current = pathLabel
      return () => clearTimeout(t)
    }
    prevLabel.current = pathLabel
  }, [pathLabel, cardIndex, enabled, beat.zoneEnter, reducedMotion])

  if (!enabled) return null

  const showIntroPanel = !introDismissed && cardIndex === 0

  return (
    <>
      {showIntroPanel && (
        <div className="adventure-intro" role="dialog" aria-labelledby="adventure-intro-title">
          <div className="adventure-intro__panel">
            <span className="adventure-intro__emblem" aria-hidden>
              {beat.emblem}
            </span>
            <p className="adventure-intro__kicker">Kapitelstart</p>
            <h2 id="adventure-intro-title" className="adventure-intro__title">
              {beat.region}
            </h2>
            <p className="adventure-intro__text">{beat.intro}</p>
            <p className="adventure-intro__mentor">„{beat.mentor}“</p>
            <button type="button" className="btn btn--primary adventure-intro__go" onClick={onDismissIntro}>
              Quest beginnen
            </button>
          </div>
        </div>
      )}

      <div className="adventure-hud" aria-label="Abenteuer-Status">
        <div className="adventure-hud__row">
          <span className="adventure-hud__emblem" aria-hidden>
            {beat.emblem}
          </span>
          <div className="adventure-hud__meta">
            <span className="adventure-hud__region">{beat.region}</span>
            <span className="adventure-hud__path">{pathLabel || 'Unbekanntes Gebiet'}</span>
          </div>
          <span className="adventure-hud__count">
            Runde {cardIndex + 1}/{totalCards}
          </span>
        </div>
        {regionToast && (
          <p className="adventure-hud__toast" role="status">
            {regionToast}
          </p>
        )}
      </div>
    </>
  )
}
