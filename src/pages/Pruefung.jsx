import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useGamification } from '../context/GamificationContext.jsx'
import { useAppStore } from '../context/AppStore.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useSessionPauseControls } from '../hooks/useSessionPauseControls.js'
import { CardRenderer } from './components/CardRenderer.jsx'
import { StudyPauseVeil } from '../components/StudyPauseVeil.jsx'
import { checkAnswer, getCorrectAnswerText } from '../lib/exam/checkAnswer.js'
import { BOSS_DEFEAT_XP } from '../lib/gamification/constants.js'
import './Pruefung.css'

const EXAM_DURATION_SEC = 90 * 60
const POOL_MIN = 30
const POOL_MAX = 40
const BOSS_ID = 'boss-exam-ap'
const BOSS_TITLE = 'IHK Abschlussprüfung'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function PruefungPage() {
  useDocumentTitle('Boss Fight')
  const { defeatBoss } = useGamification()
  const { state } = useAppStore()

  const pool = useMemo(() => {
    const cards = state?.cards ?? []
    const gradable = cards.filter((c) =>
      ['flash', 'mc', 'subnet', 'radix', 'gap', 'free', 'match', 'order'].includes(c.kind)
    )
    const target = POOL_MIN + Math.floor(Math.random() * (POOL_MAX - POOL_MIN + 1))
    const count = Math.min(target, Math.max(1, gradable.length))
    return shuffle(gradable).slice(0, count)
  }, [state?.cards])

  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [flashRevealed, setFlashRevealed] = useState({})
  const [remainingSeconds, setRemainingSeconds] = useState(EXAM_DURATION_SEC)
  const [submitted, setSubmitted] = useState(false)
  const [results, setResults] = useState(null)
  const [timerPaused, setTimerPaused] = useState(false)

  const currentCard = pool[index]
  const hasCards = pool.length > 0

  const handleSubmit = useCallback(() => {
    if (submitted) return
    setSubmitted(true)
    let correct = 0
    const wrongCards = []
    pool.forEach((card) => {
      const userAnswer = answers[card.id]
      const isCorrect = checkAnswer(card, userAnswer)
      if (isCorrect) correct++
      else wrongCards.push({ card, userAnswer })
    })
    const score = pool.length > 0 ? (correct / pool.length) * 100 : 0
    const defeated = score >= 67
    if (defeated) {
      defeatBoss(BOSS_ID, BOSS_TITLE)
    }
    setResults({
      score,
      correct,
      total: pool.length,
      defeated,
      wrongCards,
    })
  }, [submitted, pool, answers, defeatBoss])

  useEffect(() => {
    if (submitted || !hasCards || timerPaused) return
    if (remainingSeconds <= 0) {
      handleSubmit()
      return
    }
    const t = setInterval(() => setRemainingSeconds((s) => s - 1), 1000)
    return () => clearInterval(t)
  }, [remainingSeconds, submitted, hasCards, handleSubmit, timerPaused])

  const handleAnswer = useCallback((cardId, userAnswer) => {
    setAnswers((prev) => ({ ...prev, [cardId]: userAnswer }))
  }, [])

  const handleFlashReveal = useCallback((cardId) => {
    setFlashRevealed((prev) => ({ ...prev, [cardId]: true }))
  }, [])

  const examActiveForPause = hasCards && !submitted && !results
  const pauseOnTabSwitch = state?.settings?.pauseOnTabSwitch ?? true

  useSessionPauseControls({
    setPaused: setTimerPaused,
    paused: timerPaused,
    keyboardEnabled: examActiveForPause,
    pauseOnHiddenEnabled: examActiveForPause && pauseOnTabSwitch,
  })

  if (!hasCards) {
    return (
      <article className="page pruefung">
        <h1 className="page__h1">Keine Karten für die Prüfung</h1>
        <p className="page__lead">
          Importiere zuerst Quests mit mindestens {POOL_MIN} Karten über den Quest Builder.
        </p>
        <Link to="/quests" className="btn btn--primary">Quest Builder</Link>
      </article>
    )
  }

  if (results) {
    return (
      <article className={`page pruefung pruefung--results ${results.defeated ? 'pruefung--victory' : 'pruefung--failure'}`}>
        {results.defeated ? (
          <section className="pruefung__result pruefung__result--victory">
            <div className="pruefung__victory-glow" aria-hidden />
            <h1 className="pruefung__victory-title">BOSS BESIEGT</h1>
            <p className="pruefung__victory-score">{Math.round(results.score)}% erreicht</p>
            <div className="pruefung__victory-badge">🏆</div>
            <p className="pruefung__victory-xp">+{BOSS_DEFEAT_XP} XP</p>
            <p className="pruefung__victory-badge-name">Abzeichen: {BOSS_TITLE}</p>
            <Link to="/lernen" className="btn btn--primary pruefung__result-btn">
              Weiter lernen
            </Link>
          </section>
        ) : (
          <section className="pruefung__result pruefung__result--failure">
            <h1 className="pruefung__failure-title">SYSTEM FAILURE</h1>
            <p className="pruefung__failure-subtitle">Prüfung nicht bestanden</p>
            <p className="pruefung__failure-score">
              {results.correct} / {results.total} ({Math.round(results.score)}%)
            </p>
            <p className="pruefung__failure-hint">
              Du brauchst mindestens 67% zum Bestehen. Übe diese Themen:
            </p>
            <ul className="pruefung__wrong-list">
              {results.wrongCards.map(({ card }) => (
                <li key={card.id} className="pruefung__wrong-item">
                  <span className="pruefung__wrong-domain">{card.pathLabel || 'Unbekannt'}</span>
                  <span className="pruefung__wrong-preview">
                    {card.kind === 'flash' && card.front}
                    {card.kind === 'mc' && card.question}
                    {card.kind === 'subnet' && `${card.ip}/${card.prefix} – ${card.task}`}
                    {card.kind === 'radix' && (card.binary ?? card.decimal)}
                    {card.kind === 'gap' && card.template}
                    {card.kind === 'free' && card.question}
                    {card.kind === 'order' && (card.items || []).join(' / ')}
                    {card.kind === 'match' && (card.pairs || []).map((p) => p.left).join(' / ')}
                  </span>
                  <span className="pruefung__wrong-answer">
                    ✓ {getCorrectAnswerText(card)}
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/lernen" className="btn btn--primary pruefung__result-btn">
              Im Lernen üben
            </Link>
          </section>
        )}
      </article>
    )
  }

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <article className="page pruefung">
      <div className="pruefung__header">
        <div className="pruefung__header-titles">
          <p className="pruefung__mode-eyebrow" role="status">
            Prüfungsmodus · zeitlimitiert · ohne Tiefenblick
          </p>
          <h1 className="pruefung__title">Boss Fight</h1>
        </div>
        <div className="pruefung__timer-row">
          <div className="pruefung__timer">
            <span className="pruefung__timer-label">
              {timerPaused ? 'Pausiert' : 'Verbleibend'}
            </span>
            <span
              className={`pruefung__timer-value ${!timerPaused && remainingSeconds < 300 ? 'pruefung__timer-value--urgent' : ''} ${timerPaused ? 'pruefung__timer-value--paused' : ''}`}
            >
              {formatTime(remainingSeconds)}
            </span>
          </div>
          <button
            type="button"
            className="btn btn--ghost pruefung__pause-btn"
            onClick={() => setTimerPaused((p) => !p)}
            aria-pressed={timerPaused}
            title="Leertaste: Pause / Fortsetzen. Escape: Fortsetzen bei Pause. Tab-Wechsel: optional in den Einstellungen."
          >
            {timerPaused ? 'Fortsetzen' : 'Pause'}
          </button>
        </div>
      </div>

      {!timerPaused && (
        <div className="pruefung__nav">
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
          >
            ← Zurück
          </button>
          <span className="pruefung__progress">
            {index + 1} / {pool.length}
          </span>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => setIndex((i) => Math.min(pool.length - 1, i + 1))}
            disabled={index === pool.length - 1}
          >
            Weiter →
          </button>
        </div>
      )}

      <section className={`pruefung__card-wrap${timerPaused ? ' pruefung__card-wrap--paused' : ''}`}>
        <div className="pruefung__card-stack" aria-hidden={timerPaused}>
          <CardRenderer
            card={currentCard}
            examMode
            onAnswer={(v) => handleAnswer(currentCard.id, v)}
            onReveal={() => handleFlashReveal(currentCard.id)}
            revealed={flashRevealed[currentCard.id]}
          />
        </div>
        {timerPaused && (
          <StudyPauseVeil variant="exam" onResume={() => setTimerPaused(false)} />
        )}
      </section>

      {!timerPaused && (
        <div className="pruefung__submit-wrap">
          <button
            type="button"
            className="btn pruefung__submit-btn"
            onClick={handleSubmit}
          >
            Prüfung abgeben
          </button>
        </div>
      )}
    </article>
  )
}
