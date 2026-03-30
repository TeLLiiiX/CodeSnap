import React, { useEffect, useRef, useState } from 'react'
import { playUiBeep } from '../../lib/ui/uiFeedback.js'
import { BattleMcPanel } from './BattleMcPanel.jsx'

/**
 * Frage-Phase: rAF mit gedrosseltem setState (~15/s, letzte Sekunde öfter) — weniger Last als fester Intervall-Timer.
 *
 * @param {{
 *   deadlineMs: number,
 *   roundIndex: number,
 *   roundsLength: number,
 *   roundSeconds: number,
 *   card: object,
 *   optionPerm: number[],
 *   role: 'host' | 'player' | 'spectator',
 *   reducedMotion: boolean,
 *   revealed: boolean,
 *   hasAnswered: boolean,
 *   pendingAnswerCount: number,
 *   playerCount: number,
 *   onPickMc: (originalIndex: number) => void,
 *   onHostCloseRound: () => void,
 *   soundEnabled: boolean,
 * }} p
 */
export function BattleQuestionStage({
  deadlineMs,
  roundIndex,
  roundsLength,
  roundSeconds,
  card,
  optionPerm,
  role,
  reducedMotion,
  revealed,
  hasAnswered,
  pendingAnswerCount,
  playerCount,
  onPickMc,
  onHostCloseRound,
  soundEnabled,
}) {
  const [clockMs, setClockMs] = useState(() => Date.now())

  /** rAF + ~15 fps: flüssiger Balken, weniger React-Rerenders als 150-ms-Intervall (~6,7 Hz). */
  useEffect(() => {
    let raf = 0
    let lastCommit = 0
    const tick = () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') {
        raf = requestAnimationFrame(tick)
        return
      }
      const now = Date.now()
      const commit =
        lastCommit === 0 ||
        now - lastCommit >= 64 ||
        (Number.isFinite(deadlineMs) &&
          deadlineMs > 0 &&
          Math.max(0, deadlineMs - now) < 900)
      if (commit) {
        lastCommit = now
        setClockMs(now)
      }
      raf = requestAnimationFrame(tick)
    }
    lastCommit = 0
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [roundIndex, deadlineMs])

  const remainingMs =
    Number.isFinite(deadlineMs) && deadlineMs > 0 ? Math.max(0, Number(deadlineMs) - clockMs) : 0
  const timerRatio = roundSeconds > 0 ? remainingMs / (roundSeconds * 1000) : 0

  const warned5sRef = useRef(false)
  useEffect(() => {
    if (!soundEnabled || role !== 'player') {
      warned5sRef.current = false
      return
    }
    if (remainingMs <= 5000 && remainingMs > 400 && !warned5sRef.current) {
      warned5sRef.current = true
      playUiBeep('soft', soundEnabled)
    }
    if (remainingMs > 5200) warned5sRef.current = false
  }, [remainingMs, role, soundEnabled])

  return (
    <section className="battle-stage battle-glass battle-stage--question" aria-label="Frage">
      <div
        className={`battle-timer battle-timer--premium${remainingMs < 5000 && remainingMs > 0 ? ' battle-timer--urgent' : ''}`}
        role="timer"
        aria-live="polite"
      >
        <div className="battle-timer__track">
          <div className="battle-timer__bar" style={{ transform: `scaleX(${Math.max(0, timerRatio)})` }} />
        </div>
        <span className="battle-timer__label">
          Frage {roundIndex + 1} / {roundsLength} · <strong>{(remainingMs / 1000).toFixed(1)}</strong> s
        </span>
      </div>
      <BattleMcPanel
        card={card}
        optionPerm={optionPerm}
        disabled={role !== 'player' || hasAnswered || revealed}
        reducedMotion={reducedMotion}
        reveal={null}
        onPick={onPickMc}
      />
      {role === 'host' ? (
        <div className="battle-host-hud">
          <p>
            Antworten: {pendingAnswerCount} · Spieler: {playerCount}
          </p>
          <button type="button" className="btn btn--ghost" onClick={onHostCloseRound}>
            Sofort auflösen
          </button>
        </div>
      ) : null}
      {role === 'player' && hasAnswered ? (
        <p className="battle-wait">Antwort gespeichert – Warte auf Auswertung …</p>
      ) : null}
      {role === 'spectator' ? (
        <p className="battle-wait battle-wait--spectator">Zuschau-Modus — keine Antwort möglich.</p>
      ) : null}
    </section>
  )
}
