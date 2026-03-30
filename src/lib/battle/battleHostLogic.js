import { battlePointsForCorrectAnswer, streakScoreMultiplier } from './battlePoints.js'
import { resolveBattleCard } from './battleResolveCard.js'
import { createInitialBattleState } from './battleState.js'

/**
 * @param {object} state – Battle-State
 * @param {object} msg
 * @returns {object | null} neuer State oder null wenn ignorieren
 */
export function hostApplyPlayerMessage(state, msg) {
  if (!msg || typeof msg !== 'object') return null
  /** Spieler/Zuschauer haben Broadcast verpasst (Subscribe nach erstem Host-State) — State erneut senden. */
  if (msg.kind === 'sync') {
    return { ...state, hostSeq: state.hostSeq + 1 }
  }
  if (msg.kind === 'team') {
    if (state.phase !== 'lobby' || !state.teamsEnabled) return null
    const pid = String(msg.playerId ?? '')
    const team = msg.team === 'moon' ? 'moon' : msg.team === 'sun' ? 'sun' : null
    if (!pid || !team) return null
    if (state.teams?.[pid] === team) return null
    return {
      ...state,
      hostSeq: state.hostSeq + 1,
      teams: { ...(state.teams || {}), [pid]: team },
    }
  }
  if (msg.kind === 'join' && msg.playerId && msg.name) {
    const pid = String(msg.playerId)
    if (state.players[pid] && state.players[pid].name === String(msg.name)) return null
    return {
      ...state,
      hostSeq: state.hostSeq + 1,
      players: {
        ...state.players,
        [pid]: { name: String(msg.name).slice(0, 40), joinedAt: Date.now() },
      },
    }
  }
  if (msg.kind === 'answer') {
    if (state.phase !== 'question' || state.revealed) return null
    const ri = Number(msg.roundIndex)
    if (!Number.isFinite(ri) || ri !== state.roundIndex) return null
    const pid = String(msg.playerId ?? '')
    if (!pid || state.pendingAnswers[pid]) return null
    const originalIndex = Number(msg.originalIndex)
    if (!Number.isFinite(originalIndex) || originalIndex < 0) return null
    return {
      ...state,
      hostSeq: state.hostSeq + 1,
      pendingAnswers: {
        ...state.pendingAnswers,
        [pid]: {
          originalIndex,
          at: Number(msg.at) || Date.now(),
          name: String(msg.name ?? 'Spieler').slice(0, 40),
        },
      },
    }
  }
  return null
}

/**
 * @param {object} state
 * @param {Record<string, object>} cardById
 */
export function hostCloseRound(state, cardById) {
  if (state.phase !== 'question' || state.revealed) return null
  const round = state.rounds[state.roundIndex]
  if (!round) return null
  const card = resolveBattleCard(round, cardById)
  if (!card) return null
  const correct = card.correctIndex
  const roundSeconds = Number(state.roundSeconds) || 22
  const deadlineMs = Number(state.deadlineMs) || Date.now()

  const streaks = { ...state.streaks }
  const lastResults = {}
  const scores = { ...state.scores }

  for (const pid of Object.keys(state.players)) {
    if (!state.pendingAnswers[pid]) streaks[pid] = 0
  }

  for (const [pid, ans] of Object.entries(state.pendingAnswers)) {
    const ok = Number(ans.originalIndex) === Number(correct)
    const streakBefore = Math.max(0, Math.floor(Number(state.streaks[pid]) || 0))
    const mult = ok ? streakScoreMultiplier(streakBefore) : 1
    const basePts = ok ? battlePointsForCorrectAnswer(deadlineMs, ans.at, roundSeconds) : 0
    const pts = ok ? Math.round(basePts * mult) : 0
    const streakAfter = ok ? streakBefore + 1 : 0
    streaks[pid] = streakAfter
    lastResults[pid] = {
      ok,
      pts,
      basePts,
      mult,
      streakAfter,
      name: ans.name,
    }
    scores[pid] = (scores[pid] || 0) + pts
  }

  return {
    ...state,
    hostSeq: state.hostSeq + 1,
    phase: 'round_result',
    revealed: true,
    lastResults,
    scores,
    streaks,
  }
}

/**
 * @param {object} state
 * @param {Record<string, object>} cardById
 * @param {object[]} rounds
 */
export function hostStartGame(state, cardById, rounds) {
  if (state.phase !== 'lobby' || !Array.isArray(rounds) || rounds.length === 0) return null
  const ok = rounds.every((r) => resolveBattleCard(r, cardById) != null)
  if (!ok) return null
  const roundSeconds = Number(state.roundSeconds) || 22
  let teams = {}
  if (state.teamsEnabled) {
    teams = { ...(state.teams || {}) }
    const pids = Object.keys(state.players)
    let sun = 0
    let moon = 0
    for (const pid of pids) {
      if (teams[pid] === 'sun') sun += 1
      else if (teams[pid] === 'moon') moon += 1
    }
    for (const pid of pids) {
      if (teams[pid] !== 'sun' && teams[pid] !== 'moon') {
        const pick = sun <= moon ? 'sun' : 'moon'
        teams[pid] = pick
        if (pick === 'sun') sun += 1
        else moon += 1
      }
    }
  }
  return {
    ...state,
    hostSeq: state.hostSeq + 1,
    phase: 'question',
    rounds,
    roundIndex: 0,
    deadlineMs: Date.now() + roundSeconds * 1000,
    revealed: false,
    pendingAnswers: {},
    lastResults: null,
    scores: {},
    streaks: {},
    teams,
  }
}

/**
 * Nach Session-Ende: Lobby mit gleichen Einstellungen & Teilnehmenden.
 *
 * @param {object} state
 */
export function hostRematchToLobby(state) {
  if (state.phase !== 'ended') return null
  const base = createInitialBattleState()
  return {
    ...base,
    hostSeq: state.hostSeq + 1,
    roundCount: state.roundCount,
    roundSeconds: state.roundSeconds,
    deckMode: state.deckMode === 'mixed' ? 'mixed' : 'mc_only',
    teamsEnabled: Boolean(state.teamsEnabled),
    players: { ...state.players },
    teams: { ...(state.teams || {}) },
  }
}

/**
 * @param {object} state
 * @param {string} rawText
 */
export function hostAppendChatMessage(state, rawText) {
  const text = String(rawText ?? '')
    .trim()
    .slice(0, 280)
  if (!text) return null
  const prev = Array.isArray(state.chatMessages) ? state.chatMessages : []
  let id
  try {
    id = crypto.randomUUID()
  } catch {
    id = `m-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  }
  const next = [...prev, { id, text, at: Date.now() }].slice(-40)
  return {
    ...state,
    hostSeq: state.hostSeq + 1,
    chatMessages: next,
  }
}

export function hostAdvanceAfterResult(state) {
  if (state.phase !== 'round_result') return null
  const last = state.rounds.length - 1
  if (state.roundIndex >= last) {
    return {
      ...state,
      hostSeq: state.hostSeq + 1,
      phase: 'ended',
      revealed: true,
      lastResults: null,
    }
  }
  const roundSeconds = Number(state.roundSeconds) || 22
  return {
    ...state,
    hostSeq: state.hostSeq + 1,
    phase: 'question',
    roundIndex: state.roundIndex + 1,
    deadlineMs: Date.now() + roundSeconds * 1000,
    revealed: false,
    pendingAnswers: {},
    lastResults: null,
  }
}
