import { createSupabaseBattleTransport } from './supabaseBattleTransport.js'
import { createBroadcastChannelBattleTransport } from './broadcastChannelBattleTransport.js'

/**
 * @param {string} roomCode – 6 Zeichen
 * @returns {{ connect: () => Promise<void>, disconnect: () => void, broadcastState: (p: unknown) => void, broadcastPlayer: (p: unknown) => void, onState: (fn: (p: unknown) => void) => () => void, onPlayer: (fn: (p: unknown) => void) => () => void } | null}
 */
export function createBattleTransport(roomCode) {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (typeof url === 'string' && url.length > 0 && typeof key === 'string' && key.length > 0) {
    return createSupabaseBattleTransport(roomCode)
  }
  if (import.meta.env.DEV) {
    return createBroadcastChannelBattleTransport(roomCode)
  }
  return null
}

export function getBattleTransportMode() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY
  if (typeof url === 'string' && url.length > 0 && typeof key === 'string' && key.length > 0) {
    return 'supabase'
  }
  if (import.meta.env.DEV) return 'local-channel'
  return 'none'
}
