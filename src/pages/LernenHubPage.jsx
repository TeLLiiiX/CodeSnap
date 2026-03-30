import React, { useLayoutEffect, useMemo, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useGamification } from '../context/GamificationContext.jsx'
import { useAppStore } from '../context/AppStore.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useStudyDue } from '../hooks/useStudyDue.js'
import { useStudyWeak } from '../hooks/useStudyWeak.js'
import ihkMap from '../data/ihk_map.json'
import { getMissionHubTitle, resolveMissionBriefingTopic } from '../lib/lernen/missionZoneTopic.js'
import { countZoneCardProgress } from '../lib/lernen/zoneCardProgress.js'
import { buildLernenDeck } from '../lib/lernen/buildLernenDeck.js'
import {
  coerceLearnContentLayerSetting,
  normalizeLearnContentLayerParam,
} from '../lib/lernen/learnContentLayer.js'
import { LERNEN_SESSION_PATH, lernenSessionPathFromParams } from '../lib/lernen/lernenRoutes.js'
import { LernenHubMindmap } from '../components/LernenHubMindmap.jsx'
import './LernenHubPage.css'

export function LernenHubPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const zoneFilter = searchParams.get('zone')
  const zonePrefix = searchParams.get('zonePrefix')
  const modeDue = searchParams.get('mode') === 'due'
  const modeWeak = searchParams.get('mode') === 'weak'

  const { state, updateState } = useAppStore()
  const { character } = useGamification()
  const { dueQueue } = useStudyDue(state)
  const { weakQueue } = useStudyWeak(state)
  const reducedMotion = state?.settings?.reducedMotion ?? false
  const fogOfWarEnabled = state?.settings?.fogOfWarEnabled ?? false

  const layerQs = searchParams.get('layer')
  const contentLayer = useMemo(() => {
    const fromUrl = normalizeLearnContentLayerParam(layerQs)
    if (fromUrl !== undefined) return fromUrl
    return coerceLearnContentLayerSetting(state?.settings?.learnContentLayer)
  }, [layerQs, state?.settings?.learnContentLayer])

  const cards = useMemo(
    () =>
      buildLernenDeck({
        modeDue,
        modeWeak,
        dueQueue,
        weakQueue,
        locationStateCards: location.state?.cards,
        fallbackDeck: state?.cards ?? [],
        zoneFilter,
        zonePrefix,
        contentLayer,
      }),
    [modeDue, modeWeak, dueQueue, weakQueue, location.state, state?.cards, zoneFilter, zonePrefix, contentLayer]
  )

  const zonePrefixDecoded = useMemo(() => {
    if (!zonePrefix) return null
    try {
      return decodeURIComponent(zonePrefix)
    } catch {
      return zonePrefix
    }
  }, [zonePrefix])

  const zoneFilterDecoded = useMemo(() => {
    if (!zoneFilter) return null
    try {
      return decodeURIComponent(zoneFilter)
    } catch {
      return zoneFilter
    }
  }, [zoneFilter])

  const decodedZone = useMemo(() => {
    if (zoneFilterDecoded) return zoneFilterDecoded
    if (zonePrefixDecoded) return `${zonePrefixDecoded} (Filter)`
    return null
  }, [zoneFilterDecoded, zonePrefixDecoded])

  const missionHubTitle = useMemo(() => getMissionHubTitle(zonePrefix, zoneFilter), [zonePrefix, zoneFilter])

  const missionBriefingTopic = useMemo(() => {
    const sample = cards[0]?.pathLabel
    return resolveMissionBriefingTopic(zonePrefixDecoded ?? zoneFilterDecoded, ihkMap.nodes ?? [], sample)
  }, [cards, zonePrefixDecoded, zoneFilterDecoded])

  const zoneProgressStats = useMemo(
    () => countZoneCardProgress(state?.progress, cards),
    [state?.progress, cards]
  )

  const [showClusterGhost, setShowClusterGhost] = useState(false)

  const sessionHref = lernenSessionPathFromParams(searchParams)
  const blitzSessionHref = useMemo(() => {
    const p = new URLSearchParams(searchParams)
    p.set('blitz', '90')
    const q = p.toString()
    return `${LERNEN_SESSION_PATH}?${q}`
  }, [searchParams])
  const redirectToSession = modeDue || modeWeak || location.state?.cards != null

  useLayoutEffect(() => {
    if (!redirectToSession) return
    navigate(sessionHref, { replace: true, state: location.state })
  }, [redirectToSession, navigate, sessionHref, location.state])

  useDocumentTitle(decodedZone ? `Missions-Hub – ${decodedZone}` : 'Missions-Hub · Quests / Lernen')

  if (redirectToSession) {
    return (
      <div className="page lernen-hub lernen-hub--redirect" aria-busy="true">
        <p className="visually-hidden">Session wird geladen …</p>
      </div>
    )
  }

  const toggleFog = () => {
    updateState((prev) => ({
      settings: { ...(prev.settings ?? {}), fogOfWarEnabled: !fogOfWarEnabled },
    }))
  }

  const total = Math.max(1, cards.length)
  const nextNum = Math.min(zoneProgressStats.touched + 1, total)
  const barRatio = Math.min(1, zoneProgressStats.touched / total)
  const strongRatio = Math.min(1, zoneProgressStats.strong / total)

  return (
    <article className="page lernen-hub">
      <div className="lernen-hub__map-wrap" aria-hidden={false}>
        <LernenHubMindmap
          zonePrefixDecoded={zonePrefixDecoded}
          samplePathLabel={cards[0]?.pathLabel}
          showClusterGhost={showClusterGhost}
          fogOfWarEnabled={fogOfWarEnabled}
          reducedMotion={reducedMotion}
        />
      </div>

      <div className="lernen-hub__panel">
        <header className="lernen-hub__header">
          <p className="lernen-hub__eyebrow">Missions-Hub · Quests / Lernen</p>
          <h1 className="page__h1 lernen-hub__h1">{missionHubTitle}</h1>
          {decodedZone && missionHubTitle !== decodedZone && (
            <p className="lernen-hub__sub">{decodedZone}</p>
          )}
        </header>

        {cards.length === 0 ? (
          <section className="lernen-hub__empty">
            <p className="page__lead">
              Für diese Auswahl liegen keine Karten bereit. Weltkarte oder AP-Schwerpunkte nutzen, oder eine Quest im
              Forge laden.
            </p>
            <div className="page__actions">
              <Link to="/" className="btn btn--primary">
                Zur Weltkarte
              </Link>
              <Link to="/quests" className="btn btn--ghost">
                Quest Builder
              </Link>
            </div>
          </section>
        ) : (
          <>
            <section className="lernen-hub__summary" aria-labelledby="hub-summary-label">
              <h2 id="hub-summary-label" className="visually-hidden">
                Kurzbriefing
              </h2>
              <p className="lernen-hub__summary-line">
                <strong>{cards.length}</strong> Karten in der Queue · Fortschritt in dieser Auswahl{' '}
                <span className="lernen-hub__summary-count">
                  {nextNum}/{total}
                </span>
              </p>
              <div className="lernen-hub__glow-track">
                <div className="lernen-hub__glow-fill lernen-hub__glow-fill--touched" style={{ width: `${barRatio * 100}%` }} />
                <div className="lernen-hub__glow-fill lernen-hub__glow-fill--strong" style={{ width: `${strongRatio * 100}%` }} />
              </div>
            </section>

            <section className="lernen-hub__guide" aria-labelledby="hub-guide-title">
              <h2 id="hub-guide-title" className="visually-hidden">
                Guide
              </h2>
              <div className="lernen-hub__guide-panel">
                <div className="lernen-hub__char">
                  <div className="lernen-hub__char-ring" aria-hidden />
                  <div
                    className={`lernen-hub__char-portrait${reducedMotion ? ' lernen-hub__char-portrait--still' : ''}`}
                  >
                    {character?.portraitUrl ? (
                      <img
                        src={character.portraitUrl}
                        alt=""
                        width={88}
                        height={88}
                        className="lernen-hub__char-img"
                        decoding="async"
                      />
                    ) : (
                      <div className="lernen-hub__char-fallback" aria-hidden>
                        ?
                      </div>
                    )}
                    <span className="lernen-hub__char-blink" aria-hidden />
                  </div>
                  {character?.name && <span className="lernen-hub__char-name">{character.name}</span>}
                </div>
                <div className="lernen-hub__guide-copy">
                  <p className="lernen-hub__guide-kicker">Operator</p>
                  <p className="lernen-hub__guide-text">
                    Modul-Fokus: <strong>{missionBriefingTopic.topic}</strong>. Auf der Karte kannst du zoomen und
                    schwenken; <strong>Fog of War</strong> blendet das Umfeld für den strategischen Überblick aus – in
                    der Session schaltest du dort in den Lern-Fokus.
                  </p>
                </div>
              </div>
            </section>

            <div className="lernen-hub__toggles">
              <label className="lernen-hub__toggle">
                <input
                  type="checkbox"
                  checked={fogOfWarEnabled}
                  onChange={toggleFog}
                />
                <span>Fog of War (Karte)</span>
              </label>
              <label className="lernen-hub__toggle">
                <input
                  type="checkbox"
                  checked={showClusterGhost}
                  onChange={(e) => setShowClusterGhost(e.target.checked)}
                />
                <span>Cluster-Gitter (Draht)</span>
              </label>
            </div>

            <div className="lernen-hub__cta">
              <Link to={sessionHref} state={location.state} className="btn btn--primary lernen-hub__cta-main">
                Mission starten
              </Link>
              <Link
                to={blitzSessionHref}
                state={location.state}
                className="btn btn--ghost lernen-hub__cta-blitz"
                title="90 Sekunden Sprint: Combo-Kette, schnellere Karten, vereinfachte SRS"
              >
                Blitz-Sturm (90s)
              </Link>
              <Link to="/" className="btn btn--ghost">
                Zurück zum Hub
              </Link>
            </div>
          </>
        )}
      </div>
    </article>
  )
}
