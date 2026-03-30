/**
 * FocusShield – Pomodoro visualization that "depletes"
 * Completing full session with zero wrong = Perfect Focus bonus
 */

import React from 'react'
import './FocusShield.css'

export function FocusShield({
  remainingSeconds,
  totalSeconds,
  wrongCount,
  paused = false,
  className = '',
  variant = 'focus',
}) {
  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0
  const isPerfect = wrongCount === 0
  const blitz = variant === 'blitz'

  const ariaLabel = paused
    ? `${blitz ? 'Blitz-Sturm' : 'Fokus-Session'} pausiert bei ${Math.ceil(remainingSeconds)} Sekunden`
    : blitz
      ? `Blitz-Sturm: ${Math.ceil(remainingSeconds)} Sekunden auf der Uhr`
      : remainingSeconds <= 0
        ? 'Fokus-Zeit vorbei – du kannst die Karten der Runde zu Ende üben'
        : `Fokus-Shield: ${Math.ceil(remainingSeconds)} Sekunden verbleibend`

  return (
    <div
      className={`focus-shield${blitz ? ' focus-shield--blitz' : ''}${paused ? ' focus-shield--paused' : ''}${
        className ? ` ${className}` : ''
      }`}
      aria-label={ariaLabel}
    >
      <div className="focus-shield__ring">
        <div
          className="focus-shield__fill"
          style={{
            '--progress': progress,
          }}
        />
      </div>
      <div className="focus-shield__center">
        {paused ? (
          <span className="focus-shield__paused-label">Pause</span>
        ) : (
          <span className="focus-shield__time">
            {Math.floor(remainingSeconds / 60)}:{(remainingSeconds % 60).toString().padStart(2, '0')}
          </span>
        )}
        {!paused && isPerfect && (
          <span className="focus-shield__perfect" title="Keine Fehler – Perfect Focus Bonus möglich">
            ✨
          </span>
        )}
      </div>
    </div>
  )
}
