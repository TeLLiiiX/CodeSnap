/**
 * CardFeedback – particles, slight screen shake on correct answer
 * Respects settings.soundEffectsEnabled and settings.reducedMotion
 */

import React, { useEffect, useRef, useState } from 'react'
import './CardFeedback.css'

export function CardFeedback({ correct, wrongPulse = 0, soundEnabled = true, reducedMotion = false }) {
  const [particles, setParticles] = useState([])
  const [wrongShake, setWrongShake] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    if (!wrongPulse) return
    if (reducedMotion) return
    setWrongShake(true)
    const t = window.setTimeout(() => setWrongShake(false), 420)
    return () => window.clearTimeout(t)
  }, [wrongPulse, reducedMotion])

  useEffect(() => {
    if (!wrongPulse || !soundEnabled) return
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 147
      osc.type = 'sawtooth'
      gain.gain.setValueAtTime(0.08, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.12)
    } catch {
      /* optional */
    }
  }, [wrongPulse, soundEnabled])

  useEffect(() => {
    if (!correct) return
    if (reducedMotion) return

    const count = 8
    const next = Array.from({ length: count }, (_, i) => ({
      id: i,
      angle: (360 / count) * i + Math.random() * 20,
      delay: i * 30,
    }))
    setParticles(next)

    const t = setTimeout(() => setParticles([]), 600)
    return () => clearTimeout(t)
  }, [correct, reducedMotion])

  useEffect(() => {
    if (!correct || !soundEnabled) return
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.frequency.value = 523.25
      osc.type = 'sine'
      gain.gain.setValueAtTime(0.15, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15)
      osc.start(ctx.currentTime)
      osc.stop(ctx.currentTime + 0.15)
    } catch {
      /* AudioContext optional / Autoplay policies */
    }
  }, [correct, soundEnabled])

  if (!correct && !wrongShake) return null

  return (
    <>
      {correct && (
        <div
          ref={containerRef}
          className={`card-feedback ${reducedMotion ? '' : 'card-feedback--shake'}`}
          aria-hidden
        >
          {particles.map((p) => (
            <span
              key={p.id}
              className="card-feedback__particle"
              style={{
                '--angle': `${p.angle}deg`,
                '--delay': `${p.delay}ms`,
              }}
            />
          ))}
        </div>
      )}
      {wrongShake && (
        <div
          className={`card-feedback ${reducedMotion ? '' : 'card-feedback--shake-wrong'}`}
          aria-hidden
        />
      )}
    </>
  )
}
