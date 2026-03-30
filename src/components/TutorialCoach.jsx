import React, { useEffect, useState, useCallback, useRef } from 'react'
import './TutorialCoach.css'

function formatStepText(text) {
  if (!text) return null
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    const lines = part.split('\n')
    return lines.map((line, j) => (
      <React.Fragment key={`${i}-${j}`}>
        {j > 0 && <br />}
        {line}
      </React.Fragment>
    ))
  })
}

export function TutorialCoach({ open, title, steps = [], footnote, onComplete, reducedMotion }) {
  const [idx, setIdx] = useState(0)
  const panelRef = useRef(null)
  const nextBtnRef = useRef(null)
  const prevActiveRef = useRef(null)
  const idxRef = useRef(0)
  idxRef.current = idx

  useEffect(() => {
    if (open) setIdx(0)
  }, [open, steps])

  const total = steps.length
  const isLast = idx >= total - 1

  const next = useCallback(() => {
    if (isLast) {
      onComplete?.()
    } else {
      setIdx((n) => Math.min(n + 1, total - 1))
    }
  }, [isLast, onComplete, total])

  /* Fokus: beim Öffnen Primary-Button, beim Schließen zurück; Falle + Pfeiltasten */
  useEffect(() => {
    if (!open) return
    prevActiveRef.current = document.activeElement
    const id = window.requestAnimationFrame(() => {
      nextBtnRef.current?.focus()
    })
    return () => window.cancelAnimationFrame(id)
  }, [open])

  useEffect(() => {
    if (open) return
    const el = prevActiveRef.current
    if (el && typeof el.focus === 'function') {
      try {
        el.focus()
      } catch {
        /* ignore */
      }
    }
  }, [open])

  const handleDialogKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onComplete?.()
        return
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setIdx((n) => Math.max(0, n - 1))
        return
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault()
        if (idxRef.current >= total - 1) {
          onComplete?.()
        } else {
          setIdx((n) => Math.min(n + 1, total - 1))
        }
        return
      }

      if (e.key !== 'Tab' || !panelRef.current) return

      const root = panelRef.current
      const list = root.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      const focusables = [...list].filter((el) => el.offsetParent !== null || el === document.activeElement)
      if (focusables.length === 0) return

      const first = focusables[0]
      const last = focusables[focusables.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else if (document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    },
    [onComplete, total]
  )

  useEffect(() => {
    if (!open || total === 0) return
    const onDocKeyDown = (e) => handleDialogKeyDown(e)
    document.addEventListener('keydown', onDocKeyDown)
    return () => document.removeEventListener('keydown', onDocKeyDown)
  }, [open, total, handleDialogKeyDown])

  if (!open || total === 0) return null

  return (
    <div
      className="tutorial-coach"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-coach-title"
      aria-describedby="tutorial-coach-body"
    >
      <div className="tutorial-coach__backdrop" aria-hidden onClick={() => onComplete?.()} />
      <div
        ref={panelRef}
        className={`tutorial-coach__panel${reducedMotion ? ' tutorial-coach__panel--static' : ''}`}
        tabIndex={-1}
      >
        <div className="tutorial-coach__badge">Tutorial</div>
        <h2 id="tutorial-coach-title" className="tutorial-coach__title">
          {title}
        </h2>
        <div className="tutorial-coach__progress" aria-hidden>
          {steps.map((_, i) => (
            <span
              key={i}
              className={`tutorial-coach__dot${i === idx ? ' tutorial-coach__dot--active' : ''}${i < idx ? ' tutorial-coach__dot--done' : ''}`}
            />
          ))}
        </div>
        <p className="tutorial-coach__step-label">
          Schritt {idx + 1} von {total}
        </p>
        <div
          id="tutorial-coach-body"
          className="tutorial-coach__body"
          key={idx}
          aria-live="polite"
          aria-atomic="true"
        >
          {formatStepText(steps[idx])}
        </div>
        {footnote && isLast && <p className="tutorial-coach__footnote">{footnote}</p>}
        <p className="tutorial-coach__kbd-hint">
          <kbd>←</kbd> <kbd>→</kbd> Schritte · <kbd>Esc</kbd> schließen · <kbd>Tab</kbd> fokussiert Buttons
        </p>
        <div className="tutorial-coach__actions">
          <button type="button" className="btn btn--ghost tutorial-coach__skip" onClick={() => onComplete?.()}>
            Überspringen
          </button>
          <button ref={nextBtnRef} type="button" className="btn btn--primary tutorial-coach__next" onClick={next}>
            {isLast ? 'Alles klar – weiter' : 'Weiter'}
          </button>
        </div>
      </div>
    </div>
  )
}
