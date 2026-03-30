import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { CardMasterclass } from '../CardMasterclass.jsx'
import { cancelQuizSpeech, speakMcQuestionAndOptions, speakUtterance } from '../../lib/audio/quizSpeech.js'
import './LabQuizShow.css'

function isTypingTarget(el) {
  if (!el || typeof el !== 'object') return false
  const tag = el.tagName
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return true
  return Boolean(el.isContentEditable)
}

/**
 * Multiple Choice im Show-Look (LernAbenteuer) + optionale Sprachausgabe.
 * @param {{ displayOptions?: string[], optionPerm?: number[] }} props – optional: gemischte Anzeige (perm[display]=originalIndex)
 */
export function LabQuizShowMc({
  card,
  displayOptions: displayOptionsProp,
  optionPerm: optionPermProp,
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
    const q = String(card?.question ?? '').trim()
    if (!q) return
    const t = window.setTimeout(() => {
      if (ctrl.aborted) return
      speakUtterance(q).then(() => {})
    }, 550)
    return () => {
      window.clearTimeout(t)
      ctrl.aborted = true
    }
  }, [card?.id, speechEnabled, reducedMotion, examMode, card?.question, stopSpeech])

  const rawOpts = Array.isArray(card?.options) ? card.options : []
  const options = Array.isArray(displayOptionsProp) ? displayOptionsProp : rawOpts
  const perm = useMemo(() => {
    const n = options.length
    if (Array.isArray(optionPermProp) && optionPermProp.length === n) return optionPermProp
    return Array.from({ length: n }, (_, i) => i)
  }, [optionPermProp, options.length])

  const readAll = useCallback(() => {
    stopSpeech()
    const ctrl = { aborted: false }
    abortRef.current = ctrl
    const q = String(card?.question ?? '').trim()
    const opts = options.map(String)
    speakMcQuestionAndOptions(q, opts, { signal: ctrl }).catch(() => {})
  }, [card?.question, options, stopSpeech])

  useEffect(() => {
    const onKey = (e) => {
      if (e.defaultPrevented || e.repeat || e.altKey || e.ctrlKey || e.metaKey) return
      if (isTypingTarget(e.target)) return
      const n = options.length
      let idx = -1
      if (e.key >= '1' && e.key <= '9') idx = parseInt(e.key, 10) - 1
      else if (e.key >= 'a' && e.key <= 'z') idx = e.key.charCodeAt(0) - 97
      else if (e.key >= 'A' && e.key <= 'Z') idx = e.key.charCodeAt(0) - 65
      if (idx >= 0 && idx < n) {
        e.preventDefault()
        onAnswer(perm[idx])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [options.length, onAnswer, perm])

  return (
    <div className={`lab-quiz-show${motionClass}`}>
      <div className="lab-quiz-show__inner">
        {card.pathLabel && <p className="lab-quiz-show__path">{card.pathLabel}</p>}

        {speechEnabled && (
          <div className="lab-quiz-show__toolbar">
            <button type="button" className="lab-quiz-show__tool-btn" onClick={readAll}>
              <span aria-hidden>🔊</span> Frage &amp; Antworten vorlesen
            </button>
            <button type="button" className="lab-quiz-show__tool-btn" onClick={stopSpeech}>
              <span aria-hidden>⏹</span> Stopp
            </button>
          </div>
        )}

        <div className="lab-quiz-show__spotlight">
          <p className="lab-quiz-show__spotlight-label">Deine Frage</p>
          <p className="lab-quiz-show__question">{card.question}</p>
        </div>

        <div className="lab-quiz-show__grid" role="group" aria-label="Antwortmöglichkeiten">
          {options.map((opt, i) => {
            const letter = String.fromCharCode(65 + i)
            return (
              <button
                key={`${perm[i]}-${i}`}
                type="button"
                className="lab-quiz-show__opt"
                style={{ '--quiz-i': i }}
                onClick={() => onAnswer(perm[i])}
                aria-label={`Antwort ${letter}: ${opt}`}
              >
                <span className="lab-quiz-show__opt-badge" aria-hidden>
                  {letter}
                </span>
                <span className="lab-quiz-show__opt-text">{opt}</span>
              </button>
            )
          })}
        </div>

        <div className="lab-quiz-show__master">
          <CardMasterclass card={card} examMode={examMode} />
        </div>
      </div>
    </div>
  )
}
