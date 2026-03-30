import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { generateRoomCode, normalizeRoomCode } from '../lib/battle/roomCode.js'
import { getBattleTransportMode } from '../lib/battle/createBattleTransport.js'
import './BattlePages.css'

const DISPLAY_KEY = 'battleDisplayName'

export function BattleHubPage() {
  useDocumentTitle('Live-Duell · Kahoot-Style')
  const navigate = useNavigate()
  const [name, setName] = useState(() => {
    try {
      return sessionStorage.getItem(DISPLAY_KEY) || ''
    } catch {
      return ''
    }
  })
  const [joinCode, setJoinCode] = useState('')
  const transportMode = useMemo(() => getBattleTransportMode(), [])
  const namePersistTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (namePersistTimer.current) window.clearTimeout(namePersistTimer.current)
    }
  }, [])

  const flushDisplayName = (raw) => {
    const t = String(raw).trim().slice(0, 40)
    try {
      sessionStorage.setItem(DISPLAY_KEY, t)
    } catch {
      /* ignore */
    }
  }

  const onNameChange = (e) => {
    const t = e.target.value.slice(0, 40)
    setName(t)
    if (namePersistTimer.current) window.clearTimeout(namePersistTimer.current)
    namePersistTimer.current = window.setTimeout(() => flushDisplayName(t), 400)
  }

  const onNameBlur = () => {
    if (namePersistTimer.current) window.clearTimeout(namePersistTimer.current)
    namePersistTimer.current = null
    flushDisplayName(name)
  }

  const createRoom = () => {
    const code = generateRoomCode()
    const nm = name.trim() || 'Moderator'
    flushDisplayName(nm)
    navigate(`/battle/arena?room=${code}&role=host`, { replace: false })
  }

  const joinRoom = () => {
    const code = normalizeRoomCode(joinCode)
    if (!code) return
    const nm = name.trim() || 'Spieler'
    flushDisplayName(nm)
    navigate(`/battle/arena?room=${code}&role=player`, { replace: false })
  }

  const joinSpectator = () => {
    const code = normalizeRoomCode(joinCode)
    if (!code) return
    navigate(`/battle/arena?room=${code}&role=spectator`, { replace: false })
  }

  return (
    <article className="page battle-hub battle-hub--arena">
      <p className="page__eyebrow battle-hub__eyebrow">Arena · Echtzeit-Duelle</p>
      <h1 className="page__h1 battle-hub__title-glow">Live-Duell</h1>
      <p className="battle-hub__teaser" aria-hidden="true">
        Los geht’s im Licht der Arena
      </p>
      <p className="page__lead battle-hub__lead">
        Wie bei Kahoot: Du moderierst eine Runde Multiple-Choice, Freund:innen treten mit Raumcode bei – mit
        Zeitbonus und Live-Punkten.
      </p>

      {transportMode === 'none' && (
        <div className="battle-callout battle-callout--warn" role="status">
          <strong>Online-Modus nicht konfiguriert.</strong> Lege in der Projektwurzel eine{' '}
          <code className="battle-code">.env</code> mit{' '}
          <code className="battle-code">VITE_SUPABASE_URL</code> und{' '}
          <code className="battle-code">VITE_SUPABASE_ANON_KEY</code> an (Supabase-Projekt, Realtime aktiv). Im
          Entwicklungsmodus funktioniert ein Test ohne Supabase in <strong>zwei Tabs</strong> desselben Browsers.
        </div>
      )}
      {transportMode === 'local-channel' && (
        <div className="battle-callout battle-callout--info" role="status">
          <strong>Dev-Modus:</strong> Sync nur zwischen Tabs dieses Browsers. Für echte Einladungen Supabase-Keys
          setzen.
        </div>
      )}

      <div className="battle-panel">
        <label className="battle-field">
          <span className="battle-field__label">Anzeigename</span>
          <input
            className="battle-field__input"
            value={name}
            onChange={onNameChange}
            onBlur={onNameBlur}
            placeholder="Wie heißt du in der Rangliste?"
            autoComplete="nickname"
            maxLength={40}
          />
        </label>

        <div className="battle-hub__actions">
          <div className="battle-hub__card">
            <h2 className="battle-hub__h2">Raum eröffnen</h2>
            <p className="battle-hub__hint">Du bist Moderator:in, steuerst Fragen und siehst Antworten.</p>
            <button type="button" className="btn btn--primary battle-hub__btn" onClick={createRoom}>
              Neuen Raum erstellen
            </button>
          </div>
          <div className="battle-hub__card">
            <h2 className="battle-hub__h2">Raum beitreten</h2>
            <p className="battle-hub__hint">Code von deiner Lerngruppe eingeben (6 Zeichen).</p>
            <div className="battle-join-block">
              <div className="battle-join-row">
                <input
                  className="battle-field__input battle-join-row__input"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                  placeholder="z. B. K7PX2M"
                  maxLength={8}
                  aria-label="Raumcode"
                />
              </div>
              <div className="battle-join-actions">
                <button type="button" className="btn btn--primary battle-hub__btn" onClick={joinRoom}>
                  Beitreten
                </button>
                <button type="button" className="btn btn--ghost battle-hub__btn" onClick={joinSpectator}>
                  Nur zuschauen
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="battle-hub__footer battle-hub__footer--split">
          <Link to="/battle/leaderboard" className="battle-link">
            Globale Bestenliste
          </Link>
          <Link to="/lernen" className="battle-link">
            ← Zurück zu Quests / Lernen
          </Link>
        </p>
      </div>
    </article>
  )
}
