import React, { useCallback, useEffect, useRef } from 'react'
import { CardMasterclass } from '../CardMasterclass.jsx'
import { cancelQuizSpeech, speakUtterance } from '../../lib/audio/quizSpeech.js'
import './LabQuizShow.css'

export function LabQuizShowFlash({
  card,
  revealed,
  onReveal,
  onAnswer,
  speechEnabled,
  reducedMotion,
  examMode,
}) {
  const abortRef = useRef(null)
  const motionClass = reducedMotion ? '' : ' lab-quiz-show--motion'

  const stopSpeech = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.aborted = true
      abortRef.current = null
    }
    cancelQuizSpeech()
  }, [])

  useEffect(() => {
    return () => stopSpeech()
  }, [stopSpeech])

  useEffect(() => {
    if (!speechEnabled || reducedMotion || !examMode) return
    stopSpeech()
    const ctrl = { aborted: false }
    abortRef.current = ctrl
    const t = window.setTimeout(() => {
      if (ctrl.aborted) return
      const line = revealed
        ? `Die Antwort lautet: ${String(card?.back ?? '').trim()}`
        : String(card?.front ?? '').trim()
      if (line) speakUtterance(line).then(() => {})
    }, 500)
    return () => {
      window.clearTimeout(t)
      ctrl.aborted = true
    }
  }, [card?.id, revealed, speechEnabled, reducedMotion, examMode, card?.front, card?.back, stopSpeech])

  const readAgain = useCallback(() => {
    stopSpeech()
    const text = revealed
      ? `Die Antwort lautet: ${String(card?.back ?? '').trim()}`
      : String(card?.front ?? '').trim()
    if (text) speakUtterance(text).then(() => {})
  }, [revealed, card?.front, card?.back, stopSpeech])

  const handleReveal = () => {
    if (revealed) return
    onReveal?.()
  }

  return (
    <div className={`lab-quiz-show${motionClass}`}>
      <div className="lab-quiz-show__inner">
        {card.pathLabel && <p className="lab-quiz-show__path">{card.pathLabel}</p>}

        {speechEnabled && (
          <div className="lab-quiz-show__toolbar">
            <button type="button" className="lab-quiz-show__tool-btn" onClick={readAgain}>
              <span aria-hidden>🔊</span> {revealed ? 'Antwort vorlesen' : 'Karte vorlesen'}
            </button>
            <button type="button" className="lab-quiz-show__tool-btn" onClick={stopSpeech}>
              <span aria-hidden>⏹</span> Stopp
            </button>
          </div>
        )}

        <div className="lab-quiz-show__spotlight">
          <p className="lab-quiz-show__spotlight-label">{revealed ? 'Lösung' : 'Karteikarte'}</p>
          {!revealed ? (
            <p className="lab-quiz-show__question">{card.front}</p>
          ) : (
            <>
              <p className="lab-quiz-show__question" style={{ fontSize: '0.95rem', opacity: 0.75 }}>
                {card.front}
              </p>
              <div className="lab-quiz-show__answer-block">
                <p className="lab-quiz-show__answer-label">Antwort</p>
                <p className="lab-quiz-show__answer-text">{card.back}</p>
              </div>
            </>
          )}
        </div>

        {!revealed ? (
          <div className="lab-quiz-show__reveal-wrap">
            <button type="button" className="lab-quiz-show__reveal" onClick={handleReveal}>
              Antwort aufdecken
            </button>
          </div>
        ) : (
          examMode &&
          onAnswer && (
            <div className="lab-quiz-show__final">
              <button
                type="button"
                className="lab-quiz-show__final-btn lab-quiz-show__final-btn--yes"
                onClick={() => onAnswer(true)}
              >
                Gewusst
              </button>
              <button
                type="button"
                className="lab-quiz-show__final-btn lab-quiz-show__final-btn--no"
                onClick={() => onAnswer(false)}
              >
                Nicht gewusst
              </button>
            </div>
          )
        )}

        {revealed && (
          <div className="lab-quiz-show__master">
            <CardMasterclass card={card} examMode={examMode} flashRevealed={revealed} />
          </div>
        )}
      </div>
    </div>
  )
}
