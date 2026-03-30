import React, { useMemo } from 'react'

/**
 * Einmaliger Konfetti-Burst beim Podium (nur wenn reducedMotion aus).
 */
export function BattlePodiumCelebration() {
  const bits = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const cx = ((i * 47 + 11) % 86) + 5
        const cd = ((i * 0.11) % 0.55) + i * 0.02
        const dur = 2.4 + (i % 5) * 0.18
        const ccw = i % 2 === 1
        return { cx, cd, dur, ccw, tone: i % 3 }
      }),
    []
  )

  return (
    <div className="battle-podium-celebration" aria-hidden="true">
      {bits.map((b, i) => (
        <span
          key={i}
          className={`battle-confetti__bit battle-confetti__bit--tone-${b.tone}${b.ccw ? ' battle-confetti__bit--ccw' : ''}`}
          style={{
            left: `${b.cx}%`,
            animationDelay: `${b.cd}s`,
            animationDuration: `${b.dur}s`,
          }}
        />
      ))}
    </div>
  )
}
