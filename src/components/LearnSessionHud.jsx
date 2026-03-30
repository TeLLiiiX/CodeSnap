import React from 'react'
import { FocusShield } from './FocusShield.jsx'
import './LearnSessionHud.css'

/**
 * @param {{
 *   remainingSeconds: number,
 *   totalSeconds: number,
 *   wrongCount: number,
 *   paused: boolean,
 *   onTogglePause: () => void,
 *   cardIndex: number,
 *   queueLength: number,
 *   level: number,
 *   levelTitle: string,
 *   xpProgress: number,
 *   xpToNext: number,
 *   xpTotal: number,
 *   blitzMode?: boolean,
 *   combo?: number,
 * }} props
 */
export function LearnSessionHud({
  remainingSeconds,
  totalSeconds,
  wrongCount,
  paused,
  onTogglePause,
  cardIndex,
  queueLength,
  level,
  levelTitle,
  xpProgress,
  xpToNext,
  xpTotal,
  blitzMode = false,
  combo = 0,
}) {
  const pct = Math.max(0, Math.min(100, (xpProgress ?? 0) * 100))

  return (
    <div className="learn-session-hud" role="group" aria-label="Session-Anzeige">
      <div className={`learn-session-hud__deck-rail${blitzMode ? ' learn-session-hud__deck-rail--blitz' : ''}`}>
        <FocusShield
          className="learn-session-hud__shield"
          remainingSeconds={remainingSeconds}
          totalSeconds={totalSeconds}
          wrongCount={wrongCount}
          paused={paused}
          variant={blitzMode ? 'blitz' : 'focus'}
        />
        <div className="learn-session-hud__rail-body">
          <div className="learn-session-hud__rail-top">
            <span
              className="learn-session-hud__level-pill"
              title={blitzMode ? `${levelTitle} · Lv ${level}` : levelTitle}
            >
              {blitzMode ? 'Blitz' : `Lv ${level}`}
            </span>
            {blitzMode && combo >= 2 && (
              <span className="learn-session-hud__combo" aria-live="polite">{`Kette ×${combo}`}</span>
            )}
            <span className="learn-session-hud__round">
              Run <strong>{cardIndex + 1}</strong>
              <span className="learn-session-hud__round-sep">/</span>
              {queueLength}
            </span>
            <button
              type="button"
              className="learn-session-hud__pause btn btn--ghost"
              onClick={onTogglePause}
              aria-pressed={paused}
              title="Leertaste: Pause / Fortsetzen. Escape: Fortsetzen bei Pause."
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
          </div>
          <div className="learn-session-hud__xp-track" aria-hidden>
            <div className="learn-session-hud__xp-labels">
              <span>XP</span>
              <span>
                {xpToNext == null
                  ? 'Max-Level'
                  : `noch ${Math.max(0, Math.round(xpToNext))} XP → Lv ${level + 1}`}
              </span>
            </div>
            <div className="learn-session-hud__xp-bar">
              <div className="learn-session-hud__xp-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="learn-session-hud__xp-total" title="Gesamt-XP">
              Σ {xpTotal}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
