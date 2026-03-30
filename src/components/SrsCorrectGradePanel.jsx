import React, { useEffect, useRef } from 'react'
import './SrsCorrectGradePanel.css'

/**
 * Nach richtiger Antwort: SM-2-Qualität wie Anki (Schwer 3 / Gut 4 / Einfach 5).
 * @param {{ pathLabel?: string, onPick: (grade: 'hard' | 'good' | 'easy') => void, reducedMotion?: boolean }} props
 */
export function SrsCorrectGradePanel({ pathLabel, onPick, reducedMotion = false }) {
  const midBtn = useRef(null)

  useEffect(() => {
    midBtn.current?.focus()
  }, [])

  return (
    <div
      className={`srs-correct-grade${reducedMotion ? ' srs-correct-grade--still' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="srs-correct-grade-title"
    >
      <div className="srs-correct-grade__panel">
        <h2 id="srs-correct-grade-title" className="srs-correct-grade__title">
          Wie gut saß die Antwort?
        </h2>
        <p className="srs-correct-grade__lead">
          Beeinflusst den nächsten Abstand im Rhythmus (spaced repetition) — wie &quot;Schwer / Gut /
          Einfach&quot; bei Anki.
        </p>
        {pathLabel ? (
          <p className="srs-correct-grade__topic">
            <span className="srs-correct-grade__topic-label">Thema</span> {pathLabel}
          </p>
        ) : null}
        <div className="srs-correct-grade__grid">
          <button type="button" className="btn btn--ghost srs-correct-grade__btn" onClick={() => onPick('hard')}>
            Schwer
            <span className="srs-correct-grade__hint">kurz wiederholen</span>
          </button>
          <button
            type="button"
            ref={midBtn}
            className="btn btn--primary srs-correct-grade__btn"
            onClick={() => onPick('good')}
          >
            Gut
            <span className="srs-correct-grade__hint">normal</span>
          </button>
          <button type="button" className="btn btn--ghost srs-correct-grade__btn" onClick={() => onPick('easy')}>
            Einfach
            <span className="srs-correct-grade__hint">längerer Abstand</span>
          </button>
        </div>
      </div>
    </div>
  )
}
