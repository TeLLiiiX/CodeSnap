import { getSupabaseAppClient } from '../supabaseAppClient.js'

export function isBattleLeaderboardConfigured() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  return typeof url === 'string' && url.length > 0 && typeof key === 'string' && key.length > 0
}

/**
 * Schreibt die Podiums-Session in Supabase (eine Zeile pro Spieler:in).
 * Tabelle: battle_leaderboard (siehe battle-leaderboard.sql).
 *
 * @param {object} battle – End-State mit scores & players
 * @param {string} roomCode
 * @returns {Promise<{ ok: boolean, error?: string, count?: number }>}
 */
export async function publishBattleSessionToLeaderboard(battle, roomCode) {
  const supabase = getSupabaseAppClient()
  if (!supabase) {
    return { ok: false, error: 'Supabase nicht konfiguriert' }
  }
  if (!battle || battle.phase !== 'ended') {
    return { ok: false, error: 'Session nicht beendet' }
  }

  const scores = battle.scores || {}
  const players = battle.players || {}
  const rows = []
  for (const playerId of Object.keys(players)) {
    const score = Math.max(0, Math.floor(Number(scores[playerId]) || 0))
    rows.push({
      player_id: String(playerId).slice(0, 80),
      display_name: String(players[playerId]?.name ?? 'Spieler').slice(0, 60),
      score,
      room_code: String(roomCode ?? '').slice(0, 12),
    })
  }

  if (rows.length === 0) {
    return { ok: false, error: 'Keine Teilnehmenden zum Eintragen' }
  }

  const { error } = await supabase.from('battle_leaderboard').insert(rows)
  if (error) {
    return { ok: false, error: error.message }
  }
  return { ok: true, count: rows.length }
}

/**
 * Lädt die zuletzt eingetragenen Arena-Scores (global).
 *
 * @param {number} [limit]
 */
export async function fetchBattleLeaderboard(limit = 80) {
  const supabase = getSupabaseAppClient()
  if (!supabase) {
    return { ok: false, error: 'Supabase nicht konfiguriert', rows: [] }
  }
  const { data, error } = await supabase
    .from('battle_leaderboard')
    .select('id, display_name, score, room_code, created_at')
    .order('score', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(Math.min(200, Math.max(10, limit)))

  if (error) {
    return { ok: false, error: error.message, rows: [] }
  }
  return { ok: true, rows: data ?? [] }
}
