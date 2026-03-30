import { getSupabaseAppClient } from '../supabaseAppClient.js'

/** Nach dieser Zeit gilt Realtime-Subscribe als fehlgeschlagen ( Firewall / Realtime aus / Netz ). */
const SUBSCRIBE_TIMEOUT_MS = 25_000

/**
 * Supabase Realtime Broadcast – gleicher Kanalname für alle im Raum.
 *
 * @param {string} roomCode – normalisiert (6 Zeichen)
 */
export function createSupabaseBattleTransport(roomCode) {
  const supabase = getSupabaseAppClient()
  if (!supabase) throw new Error('missing_supabase')
  const channelName = `ihk-battle-${roomCode.toLowerCase()}`
  let channel = null
  const stateHandlers = new Set()
  const playerHandlers = new Set()

  return {
    async connect() {
      channel = supabase.channel(channelName, {
        config: { broadcast: { self: true } },
      })
      channel
        .on('broadcast', { event: 'state' }, ({ payload }) => {
          stateHandlers.forEach((h) => {
            try {
              h(payload)
            } catch {
              /* ignore */
            }
          })
        })
        .on('broadcast', { event: 'player' }, ({ payload }) => {
          playerHandlers.forEach((h) => {
            try {
              h(payload)
            } catch {
              /* ignore */
            }
          })
        })

      await new Promise((resolve, reject) => {
        let done = false
        const finish = (fn) => {
          if (done) return
          done = true
          globalThis.clearTimeout(timer)
          fn()
        }
        const timer = globalThis.setTimeout(() => {
          finish(() => reject(new Error('SUBSCRIBE_TIMEOUT')))
        }, SUBSCRIBE_TIMEOUT_MS)

        channel.subscribe((status, err) => {
          if (status === 'SUBSCRIBED') finish(() => resolve())
          else if (status === 'CHANNEL_ERROR') finish(() => reject(err ?? new Error('CHANNEL_ERROR')))
          else if (status === 'TIMED_OUT') finish(() => reject(err ?? new Error('TIMED_OUT')))
          else if (status === 'CLOSED') finish(() => reject(err ?? new Error('CLOSED')))
        })
      })
    },
    disconnect() {
      if (channel) {
        void supabase.removeChannel(channel)
      }
      channel = null
    },
    /** @param {unknown} payload */
    broadcastState(payload) {
      if (!channel) return
      void channel.send({ type: 'broadcast', event: 'state', payload })
    },
    /** @param {unknown} payload */
    broadcastPlayer(payload) {
      if (!channel) return
      void channel.send({ type: 'broadcast', event: 'player', payload })
    },
    /** @param {(p: unknown) => void} fn */
    onState(fn) {
      stateHandlers.add(fn)
      return () => stateHandlers.delete(fn)
    },
    /** @param {(p: unknown) => void} fn */
    onPlayer(fn) {
      playerHandlers.add(fn)
      return () => playerHandlers.delete(fn)
    },
  }
}
