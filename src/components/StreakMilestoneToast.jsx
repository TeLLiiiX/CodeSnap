import React, { useEffect, useRef, useState } from 'react'
import { useGamification } from '../context/GamificationContext.jsx'
import { useAppStore } from '../context/AppStore.jsx'
import './StreakMilestoneToast.css'

const MILESTONES = [3, 7, 14, 30, 100]

const MESSAGES = {
  3: 'Dreierserie – Routine baut sich auf.',
  7: 'Eine Woche Streak. Legendär diszipliniert.',
  14: 'Zwei Wochen am Stück. Der Grid merkt sich deinen Namen.',
  30: '30 Tage. Du bist die Konstante im Chaos der Prüfung.',
  100: '100 Tage Streak. Mythisch. Die IHK flüstert deinen Namen.',
}

export function StreakMilestoneToast() {
  const { currentStreak } = useGamification()
  const { state } = useAppStore()
  const reducedMotion = state?.settings?.reducedMotion ?? false

  const prev = useRef(null)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (prev.current === null) {
      prev.current = currentStreak
      return
    }
    if (currentStreak > prev.current && MILESTONES.includes(currentStreak)) {
      setToast({ days: currentStreak, text: MESSAGES[currentStreak] ?? `Streak: ${currentStreak} Tage!` })
    }
    prev.current = currentStreak
  }, [currentStreak])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), reducedMotion ? 4000 : 5500)
    return () => clearTimeout(t)
  }, [toast, reducedMotion])

  if (!toast) return null

  return (
    <div className="streak-milestone" role="status" aria-live="polite">
      <div className={`streak-milestone__inner${reducedMotion ? ' streak-milestone__inner--static' : ''}`}>
        <span className="streak-milestone__fire" aria-hidden>
          🔥
        </span>
        <p className="streak-milestone__title">{toast.days} Tage Streak</p>
        <p className="streak-milestone__text">{toast.text}</p>
      </div>
    </div>
  )
}
