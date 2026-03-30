import React from 'react'
import './StudyPauseVeil.css'

/**
 * Vollflächige Pause über der Karte: kein sichtbarer Lern-/Prüfungsinhalt.
 */
export function StudyPauseVeil({ onResume, variant = 'learn' }) {
  const resumeLabel = variant === 'exam' ? 'Prüfung fortsetzen' : 'Session fortsetzen'
  return (
    <div
      className="study-pause-veil"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-pause-title"
      aria-describedby="study-pause-desc"
    >
      <div className="study-pause-veil__inner">
        <p id="study-pause-title" className="study-pause-veil__title">
          Pause
        </p>
        <p id="study-pause-desc" className="study-pause-veil__hint">
          Inhalt ausgeblendet – Timer steht.
          <span className="study-pause-veil__hint-sub">
            Leertaste: Pause oder Fortsetzen. Escape: Fortsetzen. Tab-Wechsel-Pause kannst du unter Einstellungen
            abschalten.
          </span>
        </p>
        <button type="button" className="btn btn--primary study-pause-veil__btn" onClick={onResume}>
          {resumeLabel}
        </button>
      </div>
    </div>
  )
}
