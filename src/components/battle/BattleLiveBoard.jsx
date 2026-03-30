import React, { useMemo } from 'react'

function topNEntries(scores, players, n) {
  const merged = { ...scores }
  for (const pid of Object.keys(players || {})) {
    if (merged[pid] == null) merged[pid] = 0
  }
  return Object.entries(merged)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
}

function BattleLiveBoardInner({
  scores,
  players,
  streaks = {},
  teams = {},
  teamsEnabled = false,
  highlightPlayerId = null,
  title = 'Live-Rangliste',
}) {
  const rows = useMemo(
    () => topNEntries(scores, players, 6),
    [scores, players]
  )

  if (rows.length === 0) return null
  return (
    <aside className="battle-live-board" aria-label={title}>
      <h3 className="battle-live-board__h">{title}</h3>
      <ol className="battle-live-board__ol">
        {rows.map(([id, pts], i) => {
          const st = Math.max(0, Math.floor(Number(streaks[id]) || 0))
          const tm = teamsEnabled ? teams[id] : null
          return (
            <li
              key={id}
              className={`battle-live-board__li${highlightPlayerId && id === highlightPlayerId ? ' battle-live-board__li--you' : ''}`}
            >
              <span className="battle-live-board__rank">{i + 1}</span>
              <span className="battle-live-board__name">
                {tm ? (
                  <span className={`battle-team-dot battle-team-dot--${tm}`} title={tm === 'sun' ? 'Team Sonne' : 'Team Mond'} aria-hidden />
                ) : null}
                {players[id]?.name || 'Spieler'}
              </span>
              <span className="battle-live-board__meta">
                {st >= 2 ? <span className="battle-live-streak">{st}×</span> : null}
                <span className="battle-live-board__pts">{pts}</span>
              </span>
            </li>
          )
        })}
      </ol>
    </aside>
  )
}

/**
 * @param {{
 *   scores: Record<string, number>,
 *   players: Record<string, { name: string }>,
 *   streaks?: Record<string, number>,
 *   teams?: Record<string, 'sun' | 'moon'>,
 *   teamsEnabled?: boolean,
 *   highlightPlayerId?: string | null,
 *   title?: string,
 * }} p
 */
export const BattleLiveBoard = React.memo(BattleLiveBoardInner)
