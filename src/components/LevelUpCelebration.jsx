import React, { useEffect, useRef, useState, useCallback } from 'react'
import { useGamification } from '../context/GamificationContext.jsx'
import { useAppStore } from '../context/AppStore.jsx'
import { playLevelUpFanfare } from '../lib/audio/playLevelUpFanfare.js'
import './LevelUpCelebration.css'

const CONFETTI_N = 28

export function LevelUpCelebration() {
  const { level, levelTitle } = useGamification()
  const { state } = useAppStore()
  const soundOn = state?.settings?.soundEffectsEnabled ?? true
  const reducedMotion = state?.settings?.reducedMotion ?? false

  const prev = useRef(null)
  const [open, setOpen] = useState(false)
  const [shownLevel, setShownLevel] = useState(null)

  useEffect(() => {
    if (prev.current === null) {
      prev.current = level
      return
    }
    if (level > prev.current) {
      setShownLevel(level)
      setOpen(true)
      if (soundOn && !reducedMotion) playLevelUpFanfare()
    }
    prev.current = level
  }, [level, soundOn, reducedMotion])

  const close = useCallback(() => {
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!open || reducedMotion) return
    const t = setTimeout(close, 5200)
    return () => clearTimeout(t)
  }, [open, reducedMotion, close])

  if (!open || shownLevel == null) return null

  return (
    <div
      className="level-up-celebration"
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-up-title"
      aria-live="assertive"
    >
      <button type="button" className="level-up-celebration__backdrop" aria-label="Schließen" onClick={close} />
      <div className={`level-up-celebration__panel${reducedMotion ? ' level-up-celebration__panel--static' : ''}`}>
        {!reducedMotion && (
          <div className="level-up-celebration__confetti" aria-hidden>
            {Array.from({ length: CONFETTI_N }, (_, i) => (
              <span
                key={i}
                className="level-up-celebration__confetti-piece"
                style={{
                  '--i': i,
                  '--delay': `${(i % 8) * 0.04}s`,
                  '--x': `${(i * 37) % 100}%`,
                }}
              />
            ))}
          </div>
        )}
        <p className="level-up-celebration__kicker">Neues Kapitel</p>
        <h2 id="level-up-title" className="level-up-celebration__title">
          Level {shownLevel}
        </h2>
        <p className="level-up-celebration__subtitle">{levelTitle}</p>
        <p className="level-up-celebration__flavor">Die Gitter der Prüfung beben vor Respekt.</p>
        <button type="button" className="btn btn--primary level-up-celebration__cta" onClick={close}>
          Weiterrocken
        </button>
      </div>
    </div>
  )
}
