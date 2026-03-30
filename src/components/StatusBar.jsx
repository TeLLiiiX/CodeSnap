/**
 * StatusBar – persistent [LEVEL X] [====XP====] [STREAK: X DAYS] + Avatar
 */

import React from 'react'
import { useGamification } from '../context/GamificationContext.jsx'
import './StatusBar.css'

export function StatusBar() {
  const { level, levelTitle, xp, xpProgress, xpToNext, currentStreak, character } = useGamification()

  return (
    <header className="status-bar status-bar--game-hud" role="banner" aria-label="Spieler-Status">
      <div className="status-bar__inner">
        <div className="status-bar__avatar-wrap" title={character?.name ?? 'Charakter'}>
          <img
            src={character?.portraitUrl}
            alt=""
            className="status-bar__avatar"
            width={32}
            height={32}
            decoding="async"
          />
        </div>
        <div className="status-bar__level" title={levelTitle}>
          <span className="status-bar__level-label">LVL</span>
          <span className="status-bar__level-value">{level}</span>
        </div>
        <div className="status-bar__xp status-bar__xp--hud">
          <div className="status-bar__xp-glow" aria-hidden />
          <div className="status-bar__xp-fill" style={{ width: `${xpProgress * 100}%` }} />
          <span className="status-bar__xp-text">
            {xp} XP {xpToNext != null && <>(+{xpToNext} bis Lv.{level + 1})</>}
          </span>
        </div>
        <div className="status-bar__streak" title="Lern-Streak in Tagen">
          <span className="status-bar__streak-icon">🔥</span>
          <span className="status-bar__streak-value">{currentStreak}</span>
          <span className="status-bar__streak-label">Tage</span>
        </div>
      </div>
    </header>
  )
}
