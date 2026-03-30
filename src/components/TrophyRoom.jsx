/**
 * TrophyRoom – Stats page with achievements, XP graph, 365-day heatmap
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { useGamification } from '../context/GamificationContext.jsx'
import './TrophyRoom.css'

export function TrophyRoom({ milestones = [], heatmapData = {} }) {
  const { level, levelTitle, xp, xpProgress, currentStreak, longestStreak, badges, character } = useGamification()

  return (
    <article className="page page--wide trophy-room">
      <div className="trophy-room__intro">
        <div className="trophy-room__intro-avatar" aria-hidden>
          <img src={character?.portraitUrl} alt="" width={56} height={56} className="trophy-room__intro-img" />
        </div>
        <div className="trophy-room__intro-copy">
          <p className="page__eyebrow">Trophy Room</p>
          <h1 className="page__h1 trophy-room__h1">Deine Erfolge</h1>
          {character?.name && <p className="trophy-room__intro-agent">{character.name}</p>}
          <p className="trophy-room__intro-hint">
            Charakter im <Link to="/">Hub</Link> oder unter <Link to="/einstellungen">Einstellungen</Link>.
          </p>
        </div>
      </div>

      <section className="trophy-room__stats" aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="visually-hidden">Übersicht</h2>
        <div className="trophy-room__grid">
          <div className="trophy-room__card trophy-room__card--level">
            <span className="trophy-room__label">Level</span>
            <span className="trophy-room__value">{level}</span>
            <span className="trophy-room__sublabel">{levelTitle}</span>
          </div>
          <div className="trophy-room__card trophy-room__card--xp">
            <span className="trophy-room__label">Gesamt-XP</span>
            <span className="trophy-room__value">{xp}</span>
            <div className="trophy-room__bar">
              <div className="trophy-room__bar-fill" style={{ width: `${xpProgress * 100}%` }} />
            </div>
          </div>
          <div className="trophy-room__card trophy-room__card--streak">
            <span className="trophy-room__label">Aktuelle Streak</span>
            <span className="trophy-room__value">🔥 {currentStreak}</span>
            <span className="trophy-room__sublabel">Tage</span>
          </div>
          <div className="trophy-room__card trophy-room__card--longest">
            <span className="trophy-room__label">Längste Streak</span>
            <span className="trophy-room__value">{longestStreak}</span>
            <span className="trophy-room__sublabel">Tage</span>
          </div>
        </div>
      </section>

      {badges?.length > 0 && (
        <section className="trophy-room__badges" aria-labelledby="badges-heading">
          <h2 id="badges-heading" className="trophy-room__section-title">Boss-Abzeichen</h2>
          <ul className="trophy-room__badge-list">
            {badges.map((b) => (
              <li key={b.id} className="trophy-room__badge">
                <span className="trophy-room__badge-icon">🏆</span>
                <span className="trophy-room__badge-title">{b.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {milestones.length > 0 && (
        <section className="trophy-room__achievements" aria-labelledby="achievements-heading">
          <h2 id="achievements-heading" className="trophy-room__section-title">Achievements</h2>
          <ul className="trophy-room__achievement-list">
            {milestones.map((m) => (
              <li key={m.id} className={`trophy-room__achievement ${m.unlocked ? 'trophy-room__achievement--unlocked' : ''}`}>
                <span className="trophy-room__achievement-icon">{m.unlocked ? '✓' : '○'}</span>
                <div>
                  <strong>{m.title}</strong>
                  <p>{m.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="trophy-room__heatmap" aria-labelledby="heatmap-heading">
        <h2 id="heatmap-heading" className="trophy-room__section-title">Aktivitäts-Heatmap (365 Tage)</h2>
        <div className="trophy-room__heatmap-grid">
          {generateHeatmapCells(heatmapData)}
        </div>
        <p className="trophy-room__heatmap-legend">
          <span className="trophy-room__heatmap-legend-item trophy-room__heatmap-legend-item--0">0</span>
          <span className="trophy-room__heatmap-legend-item trophy-room__heatmap-legend-item--1">1+</span>
          <span className="trophy-room__heatmap-legend-item trophy-room__heatmap-legend-item--2">5+</span>
          <span className="trophy-room__heatmap-legend-item trophy-room__heatmap-legend-item--3">10+</span>
          <span className="trophy-room__heatmap-legend-item trophy-room__heatmap-legend-item--4">15+</span>
          Karten/Tag
        </p>
      </section>
    </article>
  )
}

function generateHeatmapCells(heatmapData) {
  const days = 365
  const today = new Date()
  const cells = []

  for (let i = 0; i < days; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() - (days - 1 - i))
    const key = d.toISOString().slice(0, 10)
    const count = heatmapData[key] ?? 0
    let intensity = 0
    if (count >= 15) intensity = 4
    else if (count >= 10) intensity = 3
    else if (count >= 5) intensity = 2
    else if (count >= 1) intensity = 1
    cells.push(
      <div
        key={key}
        className={`trophy-room__heatmap-cell trophy-room__heatmap-cell--${intensity}`}
        title={`${key}: ${count} Karten`}
      />
    )
  }
  return cells
}
