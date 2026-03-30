import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAppStore } from '../context/AppStore.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { normalizeRoomCode } from '../lib/battle/roomCode.js'
import { buildBattleDeckRounds, buildBattleRounds } from '../lib/battle/buildBattleRounds.js'
import {
  hostAdvanceAfterResult,
  hostAppendChatMessage,
  hostCloseRound,
  hostRematchToLobby,
  hostStartGame,
} from '../lib/battle/battleHostLogic.js'
import {
  isBattleLeaderboardConfigured,
  publishBattleSessionToLeaderboard,
} from '../lib/battle/publishBattleLeaderboard.js'
import { resolveBattleCard } from '../lib/battle/battleResolveCard.js'
import { getBattleTransportMode } from '../lib/battle/createBattleTransport.js'
import { useBattleRoom, getOrCreateBattlePlayerId } from '../lib/battle/useBattleRoom.js'
import { playUiBeep } from '../lib/ui/uiFeedback.js'
import { BattleMcPanel } from '../components/battle/BattleMcPanel.jsx'
import { BattleLiveBoard } from '../components/battle/BattleLiveBoard.jsx'
import { BattleJoinQr } from '../components/battle/BattleJoinQr.jsx'
import { BattleArenaChat } from '../components/battle/BattleArenaChat.jsx'
import { BattleQuestionStage } from '../components/battle/BattleQuestionStage.jsx'
import { BattlePodiumCelebration } from '../components/battle/BattlePodiumCelebration.jsx'
import './BattlePages.css'

const DISPLAY_KEY = 'battleDisplayName'
const PROJECTOR_KEY = 'ihk-battle-projector'

function podiumEntries(battle) {
  const scores = { ...battle.scores }
  for (const pid of Object.keys(battle.players || {})) {
    if (scores[pid] == null) scores[pid] = 0
  }
  return Object.entries(scores).sort((a, b) => b[1] - a[1])
}

/**
 * @param {{ room: string, role: 'host'|'player'|'spectator' }} p
 */
function BattleArenaInner({ room, role }) {
  const { state } = useAppStore()
  const soundEnabled = state?.settings?.soundEffectsEnabled ?? true
  const reducedMotion = state?.settings?.reducedMotion ?? false

  const displayName = useMemo(() => {
    try {
      const raw = sessionStorage.getItem(DISPLAY_KEY)?.trim()
      if (raw) return raw.slice(0, 40)
    } catch {
      /* ignore */
    }
    if (role === 'host') return 'Moderator'
    if (role === 'spectator') return 'Zuschauer'
    return 'Spieler'
  }, [role])

  const cardById = useMemo(() => {
    const cards = Array.isArray(state?.cards) ? state.cards : []
    const m = {}
    for (const c of cards) {
      if (c && c.id != null) m[String(c.id)] = c
    }
    return m
  }, [state?.cards])

  const cardByIdRef = useRef(cardById)
  useEffect(() => {
    cardByIdRef.current = cardById
  }, [cardById])

  const mcCards = useMemo(
    () => (Array.isArray(state?.cards) ? state.cards.filter((c) => c?.kind === 'mc') : []),
    [state?.cards]
  )
  const flashCards = useMemo(
    () => (Array.isArray(state?.cards) ? state.cards.filter((c) => c?.kind === 'flash') : []),
    [state?.cards]
  )
  const sessionCards = useMemo(
    () => (Array.isArray(state?.cards) ? state.cards : []),
    [state?.cards]
  )

  const [projector, setProjector] = useState(() => {
    try {
      return typeof localStorage !== 'undefined' && localStorage.getItem(PROJECTOR_KEY) === '1'
    } catch {
      return false
    }
  })
  const toggleProjector = useCallback(() => {
    setProjector((p) => {
      const n = !p
      try {
        localStorage.setItem(PROJECTOR_KEY, n ? '1' : '0')
      } catch {
        /* ignore */
      }
      return n
    })
  }, [])

  const { battle, connection, pushBattle, submitAnswer, pickTeam, playerId } = useBattleRoom({
    roomCode: room,
    role,
    displayName,
  })

  const teamTotals = useMemo(() => {
    if (!battle?.teamsEnabled) return null
    let sun = 0
    let moon = 0
    for (const [p, pts] of Object.entries(battle.scores || {})) {
      const t = battle.teams?.[p]
      const n = Number(pts) || 0
      if (t === 'sun') sun += n
      else if (t === 'moon') moon += n
    }
    return { sun, moon }
  }, [battle?.teamsEnabled, battle?.scores, battle?.teams])

  const battleRef = useRef(battle)
  useEffect(() => {
    battleRef.current = battle
  }, [battle])

  const pushBattleRef = useRef(pushBattle)
  useEffect(() => {
    pushBattleRef.current = pushBattle
  }, [pushBattle])

  /**
   * Runde zum Deadline-Zeitpunkt schließen (ein Timeout statt 300-ms-Polling).
   * Bei frühem Timer-Feuer (Tab im Hintergrund): einmal nachlegen.
   */
  useEffect(() => {
    if (role !== 'host') return
    const snap = battleRef.current
    if (!snap || snap.phase !== 'question' || snap.revealed) return
    const d = Number(snap.deadlineMs)
    if (!Number.isFinite(d) || d <= 0) return

    let cancelled = false
    let t = 0

    const arm = () => {
      if (cancelled) return
      const b = battleRef.current
      if (!b || b.phase !== 'question' || b.revealed) return
      const d2 = Number(b.deadlineMs)
      if (!Number.isFinite(d2)) return
      const wait = Math.max(0, d2 - Date.now() + 30)
      t = window.setTimeout(() => {
        const b2 = battleRef.current
        if (!b2 || b2.phase !== 'question' || b2.revealed) return
        const d3 = Number(b2.deadlineMs)
        if (!Number.isFinite(d3)) return
        if (Date.now() < d3) {
          arm()
          return
        }
        const next = hostCloseRound(b2, cardByIdRef.current)
        if (next) pushBattleRef.current(next)
      }, wait)
    }

    arm()
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
  }, [role, battle?.phase, battle?.roundIndex, battle?.deadlineMs, battle?.revealed])

  const inviteUrl = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const { origin, pathname } = window.location
    return `${origin}${pathname}?room=${encodeURIComponent(room)}&role=player`
  }, [room])

  const spectatorUrl = useMemo(() => {
    if (typeof window === 'undefined') return ''
    const { origin, pathname } = window.location
    return `${origin}${pathname}?room=${encodeURIComponent(room)}&role=spectator`
  }, [room])

  const leaderboardConfigured = useMemo(() => isBattleLeaderboardConfigured(), [])
  const [publishNote, setPublishNote] = useState(null)

  const [copyLabel, setCopyLabel] = useState(null)
  const flashCopyLabel = useCallback((msg) => {
    setCopyLabel(msg)
    window.setTimeout(() => setCopyLabel(null), 2000)
  }, [])

  const copyInvite = useCallback(() => {
    if (!inviteUrl) return
    void navigator.clipboard?.writeText(inviteUrl).then(() => flashCopyLabel('Spieler-Link kopiert'))
  }, [inviteUrl, flashCopyLabel])

  const copySpectatorLink = useCallback(() => {
    if (!spectatorUrl) return
    void navigator.clipboard?.writeText(spectatorUrl).then(() => flashCopyLabel('Zuschauer-Link kopiert'))
  }, [spectatorUrl, flashCopyLabel])

  const copyCodeOnly = useCallback(() => {
    void navigator.clipboard?.writeText(room).then(() => flashCopyLabel('Code kopiert'))
  }, [room, flashCopyLabel])

  const shareInvite = useCallback(async () => {
    if (!inviteUrl) return
    const title = `Live-Duell Raum ${room}`
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({ title, text: 'Tritt meinem Lern-Duell bei!', url: inviteUrl })
      } else {
        copyInvite()
      }
    } catch {
      copyInvite()
    }
  }, [inviteUrl, copyInvite, room])

  const patchLobby = useCallback(
    (b, partial) => {
      if (!b || role !== 'host') return
      pushBattle({ ...b, ...partial, hostSeq: b.hostSeq + 1 })
    },
    [pushBattle, role]
  )

  const onHostStart = useCallback(() => {
    if (!battle || role !== 'host') return
    const mix = battle.deckMode === 'mixed'
    const rounds = mix
      ? buildBattleDeckRounds({
          mcCards,
          flashCards,
          sessionCards,
          count: battle.roundCount,
          mixFlash: true,
        })
      : buildBattleRounds(mcCards, battle.roundCount)
    if (rounds.length === 0) return
    const next = hostStartGame(battle, cardById, rounds)
    if (next) pushBattle(next)
  }, [battle, role, mcCards, flashCards, sessionCards, cardById, pushBattle])

  const onHostCloseRound = useCallback(() => {
    if (!battle || role !== 'host') return
    const next = hostCloseRound(battle, cardById)
    if (next) pushBattle(next)
  }, [battle, role, cardById, pushBattle])

  const onHostAdvance = useCallback(() => {
    if (!battle || role !== 'host') return
    const next = hostAdvanceAfterResult(battle)
    if (next) pushBattle(next)
  }, [battle, role, pushBattle])

  const onHostRematch = useCallback(() => {
    if (!battle || role !== 'host') return
    const next = hostRematchToLobby(battle)
    if (next) pushBattle(next)
  }, [battle, role, pushBattle])

  const onHostChatSend = useCallback(
    (text) => {
      if (!battle || role !== 'host') return
      const next = hostAppendChatMessage(battle, text)
      if (next) pushBattle(next)
    },
    [battle, role, pushBattle]
  )

  const onPublishLeaderboard = useCallback(async () => {
    if (!battle || role !== 'host') return
    setPublishNote(null)
    const r = await publishBattleSessionToLeaderboard(battle, room)
    if (r.ok) {
      setPublishNote(`${r.count} Einträge veröffentlicht.`)
    } else {
      setPublishNote(r.error || 'Veröffentlichen fehlgeschlagen')
    }
    window.setTimeout(() => setPublishNote(null), 6000)
  }, [battle, role, room])

  const transportMode = useMemo(() => getBattleTransportMode(), [])

  const [localSubmitted, setLocalSubmitted] = useState(false)
  useEffect(() => {
    setLocalSubmitted(false)
  }, [battle?.roundIndex, battle?.phase])

  const pid = role === 'player' ? playerId || getOrCreateBattlePlayerId() : null
  const prevPhaseRef = useRef(null)
  useEffect(() => {
    const prev = prevPhaseRef.current
    if (battle?.phase === 'round_result' && prev === 'question' && role === 'player') {
      const r = battle.lastResults?.[pid]
      if (r?.ok) playUiBeep('slot', soundEnabled)
      else if (r && !r.ok) playUiBeep('firm', soundEnabled)
    }
    prevPhaseRef.current = battle?.phase ?? null
  }, [battle?.phase, battle?.lastResults, pid, role, soundEnabled])

  const round = useMemo(() => battle?.rounds?.[battle.roundIndex], [battle?.rounds, battle?.roundIndex])
  const card = useMemo(() => (round ? resolveBattleCard(round, cardById) : null), [round, cardById])
  const hasAnswered = Boolean(
    battle && role === 'player' && (Boolean(battle.pendingAnswers?.[pid]) || localSubmitted)
  )
  const roundSeconds = Number(battle?.roundSeconds) || 22

  const onPickMc = useCallback(
    (orig) => {
      playUiBeep('soft', soundEnabled)
      submitAnswer(orig)
      setLocalSubmitted(true)
    },
    [soundEnabled, submitAnswer]
  )

  const noopMcPick = useCallback(() => {}, [])

  const showLiveBoard = Boolean(
    battle &&
      (role === 'host' || role === 'spectator') &&
      (battle.phase === 'lobby' || battle.phase === 'question' || battle.phase === 'round_result')
  )

  const deckCardsOk =
    battle?.deckMode === 'mixed'
      ? mcCards.length + flashCards.length > 0
      : mcCards.length > 0

  const pickedOriginal =
    battle && role === 'player' ? (battle.pendingAnswers?.[pid]?.originalIndex ?? null) : null

  const resultReveal = useMemo(() => {
    if (!battle || !card || battle.phase !== 'round_result') return null
    return {
      correctIndex: card.correctIndex,
      pickedOriginal: role === 'player' ? pickedOriginal : null,
    }
  }, [battle, card, role, pickedOriginal])

  const podiumList = useMemo(() => (battle ? podiumEntries(battle) : []), [battle])

  const pendingAnswerCount = battle ? Object.keys(battle.pendingAnswers || {}).length : 0
  const playerCount = battle ? Object.keys(battle.players || {}).length : 0

  useDocumentTitle(`Duell ${room}`)

  if (connection === 'no_transport') {
    return (
      <article className="page battle-arena battle-arena--premium">
        <h1 className="page__h1">Live-Duell</h1>
        <p className="battle-callout battle-callout--warn">
          Online-Sync ist nicht konfiguriert. Bitte Supabase-Keys setzen oder die App lokal im Dev-Modus mit zwei Tabs
          testen.
        </p>
        <Link to="/battle" className="btn btn--primary">
          Zurück
        </Link>
      </article>
    )
  }

  if (connection === 'error') {
    return (
      <article className="page battle-arena battle-arena--premium">
        <h1 className="page__h1">Verbindung fehlgeschlagen</h1>
        <p>Realtime konnte nicht starten (Netzwerk oder Supabase-Projekt prüfen).</p>
        <Link to="/battle" className="btn btn--primary">
          Zurück zum Hub
        </Link>
      </article>
    )
  }

  if (connection === 'connecting' || connection === 'idle') {
    return (
      <div className="page battle-arena battle-arena--premium battle-arena--loading" aria-busy="true">
        <div className="battle-loading-pulse" aria-hidden />
        <p className="battle-arena__mono battle-loading-title">Raum {room}</p>
        <p>Arena verbindet …</p>
      </div>
    )
  }

  /* Verbunden, aber noch kein Spielstand: Host sendet den ersten State; ohne Host wartest du hier. */
  if (connection === 'connected' && !battle && (role === 'player' || role === 'spectator')) {
    return (
      <div className="page battle-arena battle-arena--premium battle-arena--loading" aria-busy="true">
        <div className="battle-loading-pulse" aria-hidden />
        <p className="battle-arena__mono battle-loading-title">Raum {room}</p>
        <p>Verbunden mit Supabase.</p>
        <p className="battle-hub__hint" style={{ marginTop: '0.75rem', maxWidth: '28rem' }}>
          Warte auf Moderator:in – bitte im <strong>anderen Tab</strong> zuerst „Neuen Raum erstellen“ wählen und diesen
          Raumcode verwenden, oder den Host bitten, die Arena zu öffnen.
        </p>
      </div>
    )
  }

  if (!battle) {
    return (
      <div className="page battle-arena battle-arena--premium battle-arena--loading" aria-busy="true">
        <div className="battle-loading-pulse" aria-hidden />
        <p className="battle-arena__mono battle-loading-title">Raum {room}</p>
        <p>Arena startet …</p>
      </div>
    )
  }

  return (
    <article
      className={`page battle-arena battle-arena--premium${projector && (role === 'host' || role === 'spectator') ? ' battle-arena--projector' : ''}`}
    >
      <header className="battle-arena__bar">
        <div>
          <p className="battle-arena__eyebrow">
            Arena · Live-Duell {transportMode === 'local-channel' ? '(Dev)' : ''}
          </p>
          <h1 className="battle-arena__title">
            <span className="battle-arena__code battle-arena__code--xl">{room}</span>
            {role === 'host' ? <span className="battle-pill battle-pill--host">Moderation</span> : null}
            {role === 'spectator' ? <span className="battle-pill battle-pill--spectator">Zuschauen</span> : null}
          </h1>
          {copyLabel ? (
            <p className="battle-copy-toast" role="status">
              {copyLabel}
            </p>
          ) : null}
        </div>
        <div className="battle-arena__bar-actions">
          {role === 'host' || role === 'spectator' ? (
            <button
              type="button"
              className={`btn btn--ghost btn--sm${projector ? ' battle-btn--on' : ''}`}
              onClick={toggleProjector}
              title="Größere Schrift für Beamer"
            >
              Beamer
            </button>
          ) : null}
          {role === 'host' ? (
            <>
              <button type="button" className="btn btn--ghost btn--sm" onClick={copyCodeOnly}>
                Code
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={copyInvite}>
                Spieler-Link
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={copySpectatorLink}>
                Zuschauer-Link
              </button>
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' ? (
                <button type="button" className="btn btn--primary btn--sm" onClick={() => void shareInvite()}>
                  Teilen
                </button>
              ) : null}
            </>
          ) : null}
          <Link to="/battle" className="btn btn--ghost btn--sm">
            Hub
          </Link>
        </div>
      </header>

      <div className={`battle-layout${showLiveBoard ? ' battle-layout--with-board' : ''} battle-layout--with-chat`}>
        <div className="battle-layout__main-and-chat">
          <div className="battle-layout__main">
          {battle.phase === 'lobby' && (
            <section className="battle-stage battle-glass" aria-label="Lobby">
              {role === 'host' ? (
                <>
                  <p className="battle-stage__lead">
                    Sende <strong className="battle-arena__mono">{room}</strong>, Link oder QR. Streak-Bonus und
                    Time-Scoring sind aktiv.
                  </p>
                  <div className="battle-lobby-qr-row battle-lobby-qr-row--dual">
                    <BattleJoinQr url={inviteUrl} caption="Spieler:innen" />
                    <BattleJoinQr url={spectatorUrl} caption="Zuschauer:innen" />
                  </div>
                  <label className="battle-field battle-field--inline">
                    <input
                      type="checkbox"
                      className="battle-field__check"
                      checked={Boolean(battle.teamsEnabled)}
                      onChange={(e) => {
                        const on = e.target.checked
                        patchLobby(battle, on ? { teamsEnabled: true } : { teamsEnabled: false, teams: {} })
                      }}
                    />
                    <span>Teams: Sonne vs. Mond</span>
                  </label>
                  <div className="battle-lobby-grid">
                    <label className="battle-field">
                      <span className="battle-field__label">Deck-Modus</span>
                      <select
                        className="battle-field__input battle-field__select"
                        value={battle.deckMode === 'mixed' ? 'mixed' : 'mc_only'}
                        onChange={(e) =>
                          patchLobby(battle, { deckMode: e.target.value === 'mixed' ? 'mixed' : 'mc_only' })
                        }
                      >
                        <option value="mc_only">Nur Multiple-Choice</option>
                        <option value="mixed">Mix (MC + Flash → MC)</option>
                      </select>
                    </label>
                    <label className="battle-field">
                      <span className="battle-field__label">Anzahl Fragen</span>
                      <input
                        type="number"
                        className="battle-field__input"
                        min={3}
                        max={25}
                        value={battle.roundCount}
                        onChange={(e) =>
                          patchLobby(battle, { roundCount: Math.min(25, Math.max(3, +e.target.value || 10)) })
                        }
                      />
                    </label>
                    <label className="battle-field">
                      <span className="battle-field__label">Zeit (Sek.)</span>
                      <input
                        type="number"
                        className="battle-field__input"
                        min={12}
                        max={60}
                        value={battle.roundSeconds}
                        onChange={(e) =>
                          patchLobby(battle, {
                            roundSeconds: Math.min(60, Math.max(12, +e.target.value || 22)),
                          })
                        }
                      />
                    </label>
                  </div>
                  <p className="battle-stat">
                    MC: {mcCards.length} · Flash: {flashCards.length}
                  </p>
                  {!deckCardsOk ? (
                    <div className="battle-callout battle-callout--warn">
                      Für diesen Modus brauchst du Karten im Bestand (Quest / Decks laden).
                    </div>
                  ) : null}
                  <aside className="battle-players" aria-label="Teilnehmende">
                    <h2 className="battle-players__h">Lobby ({Object.keys(battle.players || {}).length})</h2>
                    <ul className="battle-players__ul">
                      {Object.entries(battle.players || {}).map(([id, p]) => (
                        <li key={id}>
                          <span className="battle-player-dot" aria-hidden />
                          {battle.teamsEnabled && battle.teams?.[id] ? (
                            <span
                              className={`battle-team-dot battle-team-dot--${battle.teams[id]} battle-team-dot--inline`}
                              title={battle.teams[id] === 'sun' ? 'Team Sonne' : 'Team Mond'}
                              aria-hidden
                            />
                          ) : null}
                          {p.name}{' '}
                          <span className="battle-arena__mono battle-arena__dim">{id.slice(0, 6)}…</span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                  <button
                    type="button"
                    className="btn btn--primary battle-btn-start battle-btn-start--pulse"
                    onClick={onHostStart}
                    disabled={!deckCardsOk}
                  >
                    Quiz starten
                  </button>
                </>
              ) : role === 'player' ? (
                <>
                  <p className="battle-stage__lead">Du bist in der Arena. Moderation startet gleich …</p>
                  {battle.teamsEnabled && battle.players?.[pid] ? (
                    <div className="battle-team-pick">
                      <p className="battle-team-pick__label">Team wählen</p>
                      <div className="battle-team-pick__row">
                        <button
                          type="button"
                          className={`btn battle-team-btn battle-team-btn--sun${
                            battle.teams?.[pid] === 'sun' ? ' battle-team-btn--active' : ''
                          }`}
                          onClick={() => pickTeam('sun')}
                        >
                          Sonne
                        </button>
                        <button
                          type="button"
                          className={`btn battle-team-btn battle-team-btn--moon${
                            battle.teams?.[pid] === 'moon' ? ' battle-team-btn--active' : ''
                          }`}
                          onClick={() => pickTeam('moon')}
                        >
                          Mond
                        </button>
                      </div>
                    </div>
                  ) : null}
                  <aside className="battle-players" aria-label="Mitspieler">
                    <h2 className="battle-players__h">Mitspieler ({Object.keys(battle.players || {}).length})</h2>
                    <ul className="battle-players__ul">
                      {Object.entries(battle.players || {}).map(([id, p]) => (
                        <li key={id}>
                          <span className="battle-player-dot" aria-hidden />
                          {battle.teamsEnabled && battle.teams?.[id] ? (
                            <span
                              className={`battle-team-dot battle-team-dot--${battle.teams[id]} battle-team-dot--inline`}
                              aria-hidden
                            />
                          ) : null}
                          {p.name}
                          {id === pid ? <span className="battle-pill battle-pill--you">du</span> : null}
                        </li>
                      ))}
                    </ul>
                  </aside>
                </>
              ) : (
                <>
                  <p className="battle-stage__lead">
                    Du schaust nur zu — keine Antworten, kein Eintrag in der Lobby-Liste. Moderations-Nachrichten
                    rechts im Chat.
                  </p>
                  <aside className="battle-players" aria-label="Teilnehmende (nur lesen)">
                    <h2 className="battle-players__h">Mitspieler ({Object.keys(battle.players || {}).length})</h2>
                    <ul className="battle-players__ul">
                      {Object.entries(battle.players || {}).map(([id, p]) => (
                        <li key={id}>
                          <span className="battle-player-dot" aria-hidden />
                          {battle.teamsEnabled && battle.teams?.[id] ? (
                            <span
                              className={`battle-team-dot battle-team-dot--${battle.teams[id]} battle-team-dot--inline`}
                              aria-hidden
                            />
                          ) : null}
                          {p.name}
                        </li>
                      ))}
                    </ul>
                  </aside>
                </>
              )}
            </section>
          )}

          {battle.phase === 'question' && card && round ? (
            <BattleQuestionStage
              deadlineMs={Number(battle.deadlineMs) || 0}
              roundIndex={battle.roundIndex}
              roundsLength={battle.rounds.length}
              roundSeconds={roundSeconds}
              card={card}
              optionPerm={round.optionPerm}
              role={role}
              reducedMotion={reducedMotion}
              revealed={Boolean(battle.revealed)}
              hasAnswered={hasAnswered}
              pendingAnswerCount={pendingAnswerCount}
              playerCount={playerCount}
              onPickMc={onPickMc}
              onHostCloseRound={onHostCloseRound}
              soundEnabled={soundEnabled}
            />
          ) : null}

          {battle.phase === 'round_result' && card && round ? (
            <section
              className={`battle-stage battle-glass battle-stage--result${
                role === 'player' && battle.lastResults?.[pid]?.ok ? ' battle-stage--result--nailed' : ''
              }`}
              aria-label="Ergebnis"
            >
              <h2 className="battle-result__h">Runde komplett</h2>
              <BattleMcPanel
                card={card}
                optionPerm={round.optionPerm}
                disabled
                reducedMotion={reducedMotion}
                reveal={resultReveal}
                onPick={noopMcPick}
              />
              <div className="battle-result-split">
                <ul className="battle-result__list">
                  {Object.entries(battle.lastResults || {}).map(([id, r]) => (
                    <li key={id} className={r.ok ? 'battle-result__row--ok' : 'battle-result__row--bad'}>
                      <span>
                        {r.name}
                        {typeof r.streakAfter === 'number' && r.streakAfter >= 2 ? (
                          <span className="battle-streak-badge">{r.streakAfter}× Streak</span>
                        ) : null}
                      </span>
                      <span>
                        {r.ok ? (
                          <>
                            +{r.pts}
                            {typeof r.mult === 'number' && r.mult > 1.01 ? (
                              <span className="battle-mult-tag"> ×{r.mult.toFixed(2)}</span>
                            ) : null}
                          </>
                        ) : (
                          '0'
                        )}{' '}
                        Pkt.
                      </span>
                    </li>
                  ))}
                </ul>
                {role === 'player' && !battle.lastResults?.[pid] ? (
                  <p className="battle-callout battle-callout--info">Keine Antwort in dieser Runde – Streak zurückgesetzt.</p>
                ) : null}
                {role === 'player' && battle.lastResults?.[pid] ? (
                  <p className="battle-personal-score" aria-live="polite">
                    {battle.lastResults[pid].ok
                      ? `Stark! +${battle.lastResults[pid].pts} Punkte`
                      : 'Nächste Runde neu anlaufen.'}
                  </p>
                ) : null}
              </div>
              {role === 'host' ? (
                <button type="button" className="btn btn--primary battle-btn-advance" onClick={onHostAdvance}>
                  {battle.roundIndex >= battle.rounds.length - 1 ? 'Zum Podium' : 'Nächste Frage'}
                </button>
              ) : (
                <p className="battle-wait">Moderation macht weiter …</p>
              )}
            </section>
          ) : null}

          {battle.phase === 'ended' && (
            <section
              className={`battle-stage battle-podium battle-glass${reducedMotion ? '' : ' battle-podium--finale'}`}
              aria-label="Endergebnis"
            >
              {!reducedMotion ? <BattlePodiumCelebration /> : null}
              <div className="battle-podium__inner">
              <div className="battle-podium__hero">
                <h2 className="battle-podium__title">Podium</h2>
                <p className="battle-podium__sub">Session beendet</p>
              </div>
              {battle.teamsEnabled && teamTotals ? (
                <div className="battle-team-final" aria-label="Team-Punkte">
                  <div className="battle-team-final__card battle-team-final__card--sun">
                    <span className="battle-team-final__label">Sonne</span>
                    <strong className="battle-team-final__pts">{teamTotals.sun}</strong>
                  </div>
                  <div className="battle-team-final__card battle-team-final__card--moon">
                    <span className="battle-team-final__label">Mond</span>
                    <strong className="battle-team-final__pts">{teamTotals.moon}</strong>
                  </div>
                </div>
              ) : null}
              <ol className="battle-podium__ol">
                {podiumList.map(([id, pts], idx) => (
                  <li
                    key={id}
                    className={`battle-podium__li battle-podium__li--${idx + 1}${reducedMotion ? ' battle-podium__li--static' : ''}`}
                    style={reducedMotion ? undefined : { animationDelay: `${idx * 0.07}s` }}
                  >
                    <span className="battle-podium__rank">{idx + 1}</span>
                    <span className="battle-podium__name">
                      {battle.teamsEnabled && battle.teams?.[id] ? (
                        <span
                          className={`battle-team-dot battle-team-dot--${battle.teams[id]} battle-team-dot--inline`}
                          aria-hidden
                        />
                      ) : null}
                      {(battle.players && battle.players[id]?.name) || 'Spieler'}
                      {id === pid ? <span className="battle-pill battle-pill--you">du</span> : null}
                      {idx === 0 ? (
                        <span className="battle-podium__champ" title="Erster Platz">
                          <span className="visually-hidden">Erster Platz</span>
                        </span>
                      ) : null}
                    </span>
                    <span className="battle-podium__pts">{pts} Pkt.</span>
                  </li>
                ))}
              </ol>
              <div className="battle-podium__actions">
                {role === 'host' ? (
                  <button type="button" className="btn btn--primary" onClick={onHostRematch}>
                    Nochmal spielen
                  </button>
                ) : null}
                {role === 'host' && leaderboardConfigured ? (
                  <button type="button" className="btn btn--ghost" onClick={() => void onPublishLeaderboard()}>
                    In Bestenliste veröffentlichen
                  </button>
                ) : null}
                <Link to="/battle" className="btn btn--ghost">
                  Neue Arena
                </Link>
                {leaderboardConfigured ? (
                  <Link to="/battle/leaderboard" className="btn btn--ghost">
                    Bestenliste
                  </Link>
                ) : null}
                <Link to="/lernen" className="btn btn--primary">
                  Weiter üben
                </Link>
              </div>
              {publishNote ? (
                <p className="battle-copy-toast battle-podium__publish-note" role="status">
                  {publishNote}
                </p>
              ) : null}
              </div>
            </section>
          )}
          </div>

          <BattleArenaChat
            messages={battle.chatMessages}
            isHost={role === 'host'}
            onSend={role === 'host' ? onHostChatSend : undefined}
          />
        </div>

        {showLiveBoard ? (
          <BattleLiveBoard
            scores={battle.scores}
            players={battle.players}
            streaks={battle.streaks}
            teams={battle.teams}
            teamsEnabled={Boolean(battle.teamsEnabled)}
            highlightPlayerId={null}
          />
        ) : null}
      </div>
    </article>
  )
}

export function BattleArenaPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const room = normalizeRoomCode(searchParams.get('room'))
  const roleRaw = searchParams.get('role')
  const role =
    roleRaw === 'host' ? 'host' : roleRaw === 'spectator' ? 'spectator' : roleRaw === 'player' ? 'player' : null

  useEffect(() => {
    if (!room || !role) navigate('/battle', { replace: true })
  }, [room, role, navigate])

  if (!room || !role) {
    return (
      <div className="page battle-arena battle-arena--loading" aria-busy="true">
        <p>Weiterleitung …</p>
      </div>
    )
  }

  return <BattleArenaInner room={room} role={role} />
}
