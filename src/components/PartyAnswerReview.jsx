import React, { useEffect, useRef } from 'react'
import { CardMasterclass } from './CardMasterclass.jsx'
import './PartyAnswerReview.css'

/**
 * Übersicht nach einer Antwort im LernAbenteuer: Ergebnis + Musterlösung strukturiert.
 */
export function PartyAnswerReview({ correct, card, userAnswer, correctText, onContinue, reducedMotion }) {
  const continueRef = useRef(null)

  const cardId = card?.id
  useEffect(() => {
    if (reducedMotion || cardId == null) return
    continueRef.current?.focus()
  }, [reducedMotion, cardId])

  if (!card) return null

  const kindLabel =
    {
      flash: 'Karteikarte',
      mc: 'Multiple Choice',
      subnet: 'Subnetting',
      radix: 'Zahlensystem',
      gap: 'Lückentext',
      free: 'Freitext',
      order: 'Reihenfolge',
      match: 'Zuordnung',
    }[card.kind] || card.kind

  let detail = null
  if (card.kind === 'mc' && Array.isArray(card.options)) {
    detail = (
      <>
        {card.question ? <p className="party-review__question-recap">{card.question}</p> : null}
        <ul className="party-review__options party-review__options--show" aria-label="Antwortmöglichkeiten">
          {card.options.map((opt, i) => {
            const isCorrect = i === card.correctIndex
            const isPicked = userAnswer === i
            let rowClass = 'party-review__opt party-review__opt--show'
            if (isCorrect) rowClass += ' party-review__opt--correct'
            if (isPicked && !isCorrect) rowClass += ' party-review__opt--wrong'
            if (isPicked && isCorrect) rowClass += ' party-review__opt--picked-ok'
            return (
              <li key={i} className={rowClass} style={{ '--pr-i': i }}>
                <span className="party-review__opt-letter party-review__opt-letter--show" aria-hidden>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="party-review__opt-main">
                  <span className="party-review__opt-text">{opt}</span>
                  <span className="party-review__opt-tags">
                    {isCorrect && <span className="party-review__opt-tag">Lösung</span>}
                    {isPicked && !isCorrect && (
                      <span className="party-review__opt-tag party-review__opt-tag--bad">Deine Wahl</span>
                    )}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      </>
    )
  } else if (card.kind === 'flash') {
    detail = (
      <div className="party-review__block">
        <p className="party-review__k">Lösung / Rückseite</p>
        <p className="party-review__answer">{card.back || correctText}</p>
      </div>
    )
  } else if (card.kind === 'order' && Array.isArray(card.items)) {
    detail = (
      <div className="party-review__block">
        <p className="party-review__k">Richtige Reihenfolge</p>
        <ol className="party-review__order">
          {card.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ol>
      </div>
    )
  } else if (card.kind === 'gap' && card.template) {
    detail = (
      <div className="party-review__block">
        <p className="party-review__k">Vollständiger Satz</p>
        <p className="party-review__answer party-review__answer--multiline">{correctText}</p>
      </div>
    )
  } else if (card.kind === 'match' && Array.isArray(card.pairs)) {
    detail = (
      <ul className="party-review__match" aria-label="Musterzuordnung">
        {card.pairs.map((p, i) => (
          <li key={i}>
            <strong>{p.left}</strong>
            <span className="party-review__arrow" aria-hidden>
              →
            </span>
            {p.right}
          </li>
        ))}
      </ul>
    )
  } else {
    detail = (
      <div className="party-review__block">
        <p className="party-review__k">Musterlösung</p>
        <p className="party-review__answer">{correctText || '—'}</p>
      </div>
    )
  }

  return (
    <div
      className={`party-review${card.kind === 'mc' ? ' party-review--quizshow' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="party-review-title"
    >
      <div className={`party-review__banner${correct ? ' party-review__banner--ok' : ' party-review__banner--no'}`}>
        <span className="party-review__icon" aria-hidden>
          {correct ? '✓' : '✗'}
        </span>
        <div>
          <h2 id="party-review-title" className="party-review__title">
            {correct ? 'Richtig' : 'Leider falsch'}
          </h2>
          <p className="party-review__meta">
            {kindLabel}
            {card.pathLabel ? ` · ${card.pathLabel}` : ''}
          </p>
        </div>
      </div>

      <div className="party-review__body">{detail}</div>

      <div className="party-review__masterclass">
        <CardMasterclass card={card} examMode={false} flashRevealed />
      </div>

      <div className="party-review__actions">
        <button
          ref={continueRef}
          type="button"
          className="btn btn--primary party-review__btn"
          onClick={onContinue}
        >
          Weiter
        </button>
        <p className="party-review__hint">
          Tipp: Kurz die Lösung lesen – dann „Weiter“ oder automatisch nach ein paar Sekunden (wenn keine reduzierte
          Bewegung aktiv ist).
        </p>
      </div>
    </div>
  )
}
