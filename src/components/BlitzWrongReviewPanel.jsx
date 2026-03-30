import React, { useEffect, useRef } from 'react'
import './BlitzWrongReviewPanel.css'

/**
 * Blitz-Sturm: nach falscher Antwort Zeit zum Nachlesen; Timer läuft in der App weiter nicht.
 */
export function BlitzWrongReviewPanel({ pathLabel, correctText, reducedMotion, onContinue }) {
  const btnRef = useRef(null)

  useEffect(() => {
    btnRef.current?.focus()
  }, [])

  if (!correctText?.trim()) {
    return (
      <div
        className={`blitz-wrong-review ${reducedMotion ? 'blitz-wrong-review--still' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="blitz-wrong-review-title"
      >
        <div className="blitz-wrong-review__panel">
          <h2 id="blitz-wrong-review-title" className="blitz-wrong-review__title">
            Weiter
          </h2>
          <p className="blitz-wrong-review__lead">Die nächste Karte wartet schon.</p>
          <button ref={btnRef} type="button" className="btn btn--primary blitz-wrong-review__btn" onClick={onContinue}>
            Weiter zur nächsten Karte
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`blitz-wrong-review ${reducedMotion ? 'blitz-wrong-review--still' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="blitz-wrong-review-title"
      aria-describedby="blitz-wrong-review-answer"
    >
      <div className="blitz-wrong-review__panel">
        {pathLabel ? (
          <p className="blitz-wrong-review__path" id="blitz-wrong-review-path">
            {pathLabel}
          </p>
        ) : null}
        <h2 id="blitz-wrong-review-title" className="blitz-wrong-review__title">
          So ist es richtig
        </h2>
        <p id="blitz-wrong-review-answer" className="blitz-wrong-review__answer">
          {correctText}
        </p>
        <p className="blitz-wrong-review__hint">Lies in Ruhe nach – der Timer steht, bis du weitermachst.</p>
        <button ref={btnRef} type="button" className="btn btn--primary blitz-wrong-review__btn" onClick={onContinue}>
          Weiter zur nächsten Karte
        </button>
      </div>
    </div>
  )
}
