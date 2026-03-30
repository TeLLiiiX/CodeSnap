import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { lernenSessionPath } from '../lib/lernen/lernenRoutes.js'
import { readBlitzPersonalBest } from '../lib/lernen/blitzMode.js'
import './BlitzSessionDebrief.css'

/**
 * @param {{
 *   variant: 'timeout' | 'cleared',
 *   maxCombo: number,
 *   correct: number,
 *   wrong: number,
 *   secondsTotal: number,
 *   deckKey: string,
 *   sessionSearch: string,
 *   locationState: object | null,
 *   reducedMotion?: boolean,
 * }} props
 */
export function BlitzSessionDebrief({
  variant,
  maxCombo,
  correct,
  wrong,
  secondsTotal,
  deckKey,
  sessionSearch,
  locationState,
  reducedMotion = false,
}) {
  const personalBest = useMemo(() => readBlitzPersonalBest(deckKey), [deckKey])

  const headline = variant === 'cleared' ? 'Stapel komplett gestürmt' : 'Zeit durch — was ein Lauf!'
  const sub =
    variant === 'cleared'
      ? 'Du hast alle Karten dieser Auswahl im Blitz-Modus geschafft. Chapeau.'
      : 'Der Blitz-Sturm ist verebbt. Jeder Sprint zählt — geh nochmal rein.'

  const replayTo = useMemo(() => lernenSessionPath(sessionSearch.replace(/^\?/, '')), [sessionSearch])

  const accentClass =
    maxCombo >= 10 ? 'blitz-debrief--god' : maxCombo >= 5 ? 'blitz-debrief--hot' : 'blitz-debrief--chill'

  return (
    <article className={`page blitz-debrief ${accentClass}${reducedMotion ? ' blitz-debrief--still' : ''}`}>
      <div className="blitz-debrief__aurora" aria-hidden />
      <div className="blitz-debrief__content">
        <p className="blitz-debrief__eyebrow">Blitz-Sturm · Debriefing</p>
        <h1 className="page__h1 blitz-debrief__h1">{headline}</h1>
        <p className="page__lead blitz-debrief__lead">{sub}</p>

        <dl className="blitz-debrief__stats">
          <div className="blitz-debrief__stat blitz-debrief__stat--hero">
            <dt>Max-Kette</dt>
            <dd>
              <span className="blitz-debrief__combo-val">×{maxCombo}</span>
            </dd>
          </div>
          <div className="blitz-debrief__stat">
            <dt>Richtig</dt>
            <dd>{correct}</dd>
          </div>
          <div className="blitz-debrief__stat">
            <dt>Falsch</dt>
            <dd>{wrong}</dd>
          </div>
          <div className="blitz-debrief__stat">
            <dt>Sprintfenster</dt>
            <dd>{secondsTotal}s</dd>
          </div>
        </dl>

        {personalBest && (
          <p className="blitz-debrief__pb" role="status">
            Persönlicher Rekord auf dieser Mischung: <strong>×{personalBest.maxCombo}</strong> Kette ·{' '}
            <strong>{personalBest.correct}</strong> richtig
          </p>
        )}

        <div className="page__actions blitz-debrief__actions">
          <Link to={replayTo} state={locationState ?? undefined} className="btn btn--primary">
            Noch ein Blitz
          </Link>
          <Link to="/lernen" className="btn btn--ghost">
            Missions-Hub
          </Link>
          <Link to="/" className="btn btn--ghost">
            Weltkarte
          </Link>
        </div>
      </div>
    </article>
  )
}
