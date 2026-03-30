import React, { useEffect, useRef } from 'react'
import { SRS_WRONG_INTERVAL_MINUTES } from '../lib/study/spacedRepetition.js'
import './SrsWrongIntervalPanel.css'

/**
 * @param {{ pathLabel?: string, onPick: (mode: number | 'sm2') => void, reducedMotion?: boolean }} props
 */
export function SrsWrongIntervalPanel({ pathLabel, onPick, reducedMotion = false }) {
  const firstBtn = useRef(null)

  useEffect(() => {
    firstBtn.current?.focus()
  }, [])

  return (
    <div
      className={`srs-wrong-interval${reducedMotion ? ' srs-wrong-interval--still' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="srs-wrong-interval-title"
    >
      <div className="srs-wrong-interval__panel">
        <h2 id="srs-wrong-interval-title" className="srs-wrong-interval__title">
          Wann wiederholen?
        </h2>
        <p className="srs-wrong-interval__lead">
          Wie bei Anki: kurz später nochmal = besser merken. Oder klassischen Rhythmus (SM-2) nutzen.
        </p>
        {pathLabel ? (
          <p className="srs-wrong-interval__topic">
            <span className="srs-wrong-interval__topic-label">Thema</span> {pathLabel}
          </p>
        ) : null}
        <div className="srs-wrong-interval__grid">
          {SRS_WRONG_INTERVAL_MINUTES.map((m, i) => (
            <button
              key={m}
              type="button"
              ref={i === 0 ? firstBtn : undefined}
              className="btn btn--primary srs-wrong-interval__btn"
              onClick={() => onPick(m)}
            >
              {m} Min
            </button>
          ))}
          <button
            type="button"
            className="btn btn--ghost srs-wrong-interval__btn srs-wrong-interval__btn--wide"
            onClick={() => onPick('sm2')}
          >
            Standard (nächster Rhythmus)
          </button>
        </div>
      </div>
    </div>
  )
}
