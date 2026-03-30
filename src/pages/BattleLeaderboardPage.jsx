import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { fetchBattleLeaderboard, isBattleLeaderboardConfigured } from '../lib/battle/publishBattleLeaderboard.js'
import './BattlePages.css'

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })
  } catch {
    return ''
  }
}

export function BattleLeaderboardPage() {
  useDocumentTitle('Arena · Bestenliste')
  const [rows, setRows] = useState([])
  const [err, setErr] = useState(null)
  const [loading, setLoading] = useState(true)
  const configured = isBattleLeaderboardConfigured()

  useEffect(() => {
    let ok = true
    if (!configured) {
      setLoading(false)
      return undefined
    }
    void (async () => {
      const r = await fetchBattleLeaderboard(100)
      if (!ok) return
      if (!r.ok) {
        setErr(r.error || 'Laden fehlgeschlagen')
        setRows([])
      } else {
        setErr(null)
        setRows(r.rows || [])
      }
      setLoading(false)
    })()
    return () => {
      ok = false
    }
  }, [configured])

  return (
    <article className="page battle-hub battle-hub--arena battle-leaderboard">
      <p className="page__eyebrow battle-hub__eyebrow">Arena</p>
      <h1 className="page__h1">Bestenliste</h1>
      <p className="page__lead battle-hub__lead">
        Öffentliche Einträge aus veröffentlichten Live-Duell-Sessions. Moderation trägt nach dem Podium ein — wenn
        Supabase und die Tabelle <code className="battle-code">battle_leaderboard</code> eingerichtet sind.
      </p>

      {!configured ? (
        <div className="battle-callout battle-callout--warn" role="status">
          Supabase ist nicht konfiguriert (<code className="battle-code">VITE_SUPABASE_URL</code> /{' '}
          <code className="battle-code">VITE_SUPABASE_ANON_KEY</code>). Siehe{' '}
          <code className="battle-code">battle-leaderboard.sql</code>.
        </div>
      ) : null}

      {configured && loading ? (
        <p aria-busy="true">Lade Einträge …</p>
      ) : null}

      {err ? (
        <div className="battle-callout battle-callout--warn" role="status">
          {err}
        </div>
      ) : null}

      {configured && !loading && !err && rows.length === 0 ? (
        <p className="battle-leaderboard__empty">Noch keine veröffentlichten Sessions.</p>
      ) : null}

      {rows.length > 0 ? (
        <div className="battle-leaderboard__wrap">
          <table className="battle-leaderboard__table">
            <caption className="visually-hidden">Arena-Bestenliste</caption>
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Punkte</th>
                <th scope="col">Raum</th>
                <th scope="col">Zeit</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.id || `${r.player_id}-${i}`}>
                  <td>{i + 1}</td>
                  <td>{r.display_name}</td>
                  <td className="battle-leaderboard__score">{r.score}</td>
                  <td className="battle-arena__mono">{r.room_code || '—'}</td>
                  <td>{formatTime(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <p className="battle-hub__footer">
        <Link to="/battle" className="battle-link">
          ← Zum Live-Duell
        </Link>
      </p>
    </article>
  )
}
