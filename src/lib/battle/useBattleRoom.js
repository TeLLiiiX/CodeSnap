import { startTransition, useCallback, useEffect, useRef, useState } from 'react'
import { createBattleTransport } from './createBattleTransport.js'
import { createInitialBattleState } from './battleState.js'
import { hostApplyPlayerMessage } from './battleHostLogic.js'
import { toBroadcastBattle } from './battleBroadcastSlim.js'

const PLAYER_KEY = 'ihk-battle-player-id'

export function getOrCreateBattlePlayerId() {
  try {
    let id = sessionStorage.getItem(PLAYER_KEY)
    if (id && id.length > 4) return id
    id = crypto.randomUUID()
    sessionStorage.setItem(PLAYER_KEY, id)
    return id
  } catch {
    return `p-${Math.random().toString(36).slice(2, 12)}`
  }
}

/**
 * @param {{
 *   roomCode: string,
 *   role: 'host' | 'player' | 'spectator',
 *   displayName: string,
 * }} opts
 */
export function useBattleRoom({ roomCode, role, displayName }) {
  const [battle, setBattle] = useState(null)
  const [connection, setConnection] = useState(/** @type {'idle'|'connecting'|'connected'|'error'|'no_transport'} */ ('idle'))
  const transportRef = useRef(null)
  const lastSeqRef = useRef(-1)
  const battleRef = useRef(null)
  const hostInitRef = useRef(false)
  const joinSentRef = useRef(false)

  useEffect(() => {
    battleRef.current = battle
  }, [battle])

  const pushBattle = useCallback(
    (next) => {
      if (role !== 'host' || !next || typeof next !== 'object') return
      const seq = Number(next.hostSeq) || 0
      lastSeqRef.current = seq
      setBattle(next)
      transportRef.current?.broadcastState({ hostSeq: seq, battle: toBroadcastBattle(next) })
    },
    [role]
  )

  useEffect(() => {
    hostInitRef.current = false
    joinSentRef.current = false
    lastSeqRef.current = -1
    setBattle(null)
    setConnection('connecting')

    const transport = createBattleTransport(roomCode)
    if (!transport) {
      setConnection('no_transport')
      return undefined
    }
    transportRef.current = transport

    let cancelled = false
    const offState = transport.onState((payload) => {
      if (!payload || typeof payload !== 'object') return
      const seq = Number(payload.hostSeq)
      if (!Number.isFinite(seq) || seq <= lastSeqRef.current) return
      const next = payload.battle
      if (!next || typeof next !== 'object') return
      lastSeqRef.current = seq
      startTransition(() => setBattle(next))
    })

    const offPlayer = transport.onPlayer((payload) => {
      if (role !== 'host') return
      const cur = battleRef.current
      if (!cur) return
      const merged = hostApplyPlayerMessage(cur, payload)
      if (merged) {
        lastSeqRef.current = merged.hostSeq
        startTransition(() => setBattle(merged))
        transport.broadcastState({ hostSeq: merged.hostSeq, battle: merged })
      }
    })

    void transport
      .connect()
      .then(() => {
        if (cancelled) return
        setConnection('connected')
        if (role === 'host' && !hostInitRef.current) {
          hostInitRef.current = true
          const init = { ...createInitialBattleState(), hostSeq: 1 }
          lastSeqRef.current = 1
          setBattle(init)
          transport.broadcastState({ hostSeq: 1, battle: toBroadcastBattle(init) })
        }
        /* Zuschauer:innen warten auf ersten Host-State */
      })
      .catch(() => {
        if (!cancelled) setConnection('error')
      })

    return () => {
      cancelled = true
      offState()
      offPlayer()
      transport.disconnect()
      transportRef.current = null
    }
  }, [roomCode, role])

  /** Broadcast ist nicht persistent: wer erst nach dem ersten Host-Subscribe verbindet, braucht einen Re-Sync. */
  useEffect(() => {
    if (connection !== 'connected' || role === 'host' || battle) return undefined
    const send = () => transportRef.current?.broadcastPlayer({ kind: 'sync' })
    send()
    const id = globalThis.setInterval(send, 1200)
    return () => globalThis.clearInterval(id)
  }, [connection, role, battle])

  useEffect(() => {
    if (connection !== 'connected' || role !== 'player' || !battle) return
    const pid = getOrCreateBattlePlayerId()
    if (battle.players?.[pid]) {
      joinSentRef.current = false
      return
    }
    if (joinSentRef.current) return
    joinSentRef.current = true
    transportRef.current?.broadcastPlayer({
      kind: 'join',
      playerId: pid,
      name: displayName || 'Spieler',
    })
  }, [connection, role, battle, displayName])

  const submitAnswer = useCallback(
    (originalIndex) => {
      if (role !== 'player') return
      const b = battleRef.current
      if (!b || b.phase !== 'question' || b.revealed) return
      const pid = getOrCreateBattlePlayerId()
      if (b.pendingAnswers?.[pid]) return
      transportRef.current?.broadcastPlayer({
        kind: 'answer',
        playerId: pid,
        name: displayName || 'Spieler',
        roundIndex: b.roundIndex,
        originalIndex,
        at: Date.now(),
      })
    },
    [role, displayName]
  )

  const pickTeam = useCallback((team) => {
    if (role !== 'player') return
    const b = battleRef.current
    if (!b || b.phase !== 'lobby' || !b.teamsEnabled) return
    if (team !== 'sun' && team !== 'moon') return
    transportRef.current?.broadcastPlayer({
      kind: 'team',
      playerId: getOrCreateBattlePlayerId(),
      team,
    })
  }, [role])

  return {
    battle,
    connection,
    pushBattle,
    submitAnswer,
    pickTeam,
    playerId: role === 'player' ? getOrCreateBattlePlayerId() : null,
  }
}
