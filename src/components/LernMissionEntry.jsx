import React from 'react'
import { Link } from 'react-router-dom'
import { LernenMindmapBackdrop } from './LernenMindmapBackdrop.jsx'
import './LernMissionEntry.css'

/**
 * @param {{
 *   missionTitle: string,
 *   missionSubtitle?: string,
 *   topicLine: string,
 *   portraitUrl?: string,
 *   characterName?: string,
 *   totalCards: number,
 *   progressTouched: number,
 *   progressStrong: number,
 *   showClusterGhost: boolean,
 *   onToggleClusterGhost: (v: boolean) => void,
 *   onStartMission: () => void,
 *   reducedMotion?: boolean,
 *   zonePrefixDecoded?: string | null,
 *   samplePathLabel?: string,
 * }} props
 */
export function LernMissionEntry({
  missionTitle,
  missionSubtitle,
  topicLine,
  portraitUrl,
  characterName,
  totalCards,
  progressTouched,
  progressStrong,
  showClusterGhost,
  onToggleClusterGhost,
  onStartMission,
  reducedMotion = false,
  zonePrefixDecoded = null,
  samplePathLabel = '',
}) {
  const total = Math.max(1, totalCards)
  const nextNum = Math.min(progressTouched + 1, total)
  const barRatio = Math.min(1, progressTouched / total)
  const strongRatio = Math.min(1, progressStrong / total)

  return (
    <article className="page lern-mission-entry">
      <LernenMindmapBackdrop
        zonePrefixDecoded={zonePrefixDecoded}
        samplePathLabel={samplePathLabel}
        showClusterGhost={showClusterGhost}
        reducedMotion={reducedMotion}
      />
      <div className="lern-mission-entry__inner">
        <header className="lern-mission-entry__header">
          <p className="lern-mission-entry__eyebrow">Missions-Auswahl · Entry Hub</p>
          <h1 className="lern-mission-entry__h1">{missionTitle}</h1>
          {missionSubtitle && <p className="lern-mission-entry__sub">{missionSubtitle}</p>}
        </header>

        <section className="lern-mission-entry__progress-block" aria-labelledby="mission-progress-label">
          <div className="lern-mission-entry__progress-label-row">
            <span id="mission-progress-label" className="lern-mission-entry__progress-label">
              Fortschritt in dieser Auswahl
            </span>
            <span className="lern-mission-entry__progress-count" aria-live="polite">
              <span className="lern-mission-entry__progress-current">{nextNum}</span>
              <span className="lern-mission-entry__progress-sep">/</span>
              <span className="lern-mission-entry__progress-total">{total}</span>
            </span>
          </div>
          <div className="lern-mission-entry__glow-track">
            <div
              className="lern-mission-entry__glow-fill lern-mission-entry__glow-fill--touched"
              style={{ width: `${barRatio * 100}%` }}
            />
            <div
              className="lern-mission-entry__glow-fill lern-mission-entry__glow-fill--strong"
              style={{ width: `${strongRatio * 100}%` }}
            />
          </div>
          <p className="lern-mission-entry__progress-hint">
            {progressTouched === 0
              ? 'Noch keine Karte in dieser Auswahl wiederholt – Start bei Position 1.'
              : `${progressTouched} Karten bereits im Rhythmus · ${progressStrong} solide im Profil.`}
          </p>
        </section>

        <section className="lern-mission-entry__briefing" aria-labelledby="briefing-title">
          <h2 id="briefing-title" className="visually-hidden">
            Missions-Briefing
          </h2>
          <div className="lern-mission-entry__briefing-panel">
            <div className="lern-mission-entry__char">
              <div className="lern-mission-entry__char-ring" aria-hidden />
              <img
                src={portraitUrl}
                alt=""
                width={96}
                height={96}
                className="lern-mission-entry__char-img"
                decoding="async"
              />
              {characterName && <span className="lern-mission-entry__char-name">{characterName}</span>}
            </div>
            <div className="lern-mission-entry__briefing-copy">
              <p className="lern-mission-entry__briefing-kicker">Operator</p>
              <p className="lern-mission-entry__briefing-text">
                Bereit für das nächste Modul? Wir behandeln heute:{' '}
                <strong className="lern-mission-entry__briefing-topic">{topicLine}</strong>
                <span className="lern-mission-entry__briefing-pdf-note">
                  {' '}
                  (Inhalte an die IHK-Prüfungslogik und deine Fragenbank gekoppelt.)
                </span>
              </p>
            </div>
          </div>
        </section>

        <div className="lern-mission-entry__cluster-toggle">
          <label className="lern-mission-entry__toggle">
            <input
              type="checkbox"
              checked={showClusterGhost}
              onChange={(e) => onToggleClusterGhost(e.target.checked)}
            />
            <span>Nächste Cluster in der Map-Vorschau (Drahtgitter)</span>
            <small>Aus = weniger Reize · Fokus auf dein aktuelles Modul</small>
          </label>
        </div>

        <div className="lern-mission-entry__actions">
          <Link to="/" className="btn btn--ghost">
            ← Hub
          </Link>
          <button type="button" className="btn btn--primary lern-mission-entry__cta" onClick={onStartMission}>
            Mission starten
          </button>
        </div>
      </div>
    </article>
  )
}
