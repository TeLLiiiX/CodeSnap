/**
 * Nur zum lokalen Testen: zwei Tabs im selben Browser teilen sich den Kanal.
 * Für echte Freunde übers Internet → Supabase (siehe createBattleTransport).
 *
 * @param {string} roomCode
 */
export function createBroadcastChannelBattleTransport(roomCode) {
  const name = `ihk-battle-local-${roomCode.toLowerCase()}`
  const bc = new BroadcastChannel(name)
  const stateHandlers = new Set()
  const playerHandlers = new Set()

  bc.onmessage = (ev) => {
    const data = ev.data
    if (!data || typeof data !== 'object') return
    if (data.t === 'state') {
      stateHandlers.forEach((h) => {
        try {
          h(data.payload)
        } catch {
          /* ignore */
        }
      })
    }
    if (data.t === 'player') {
      playerHandlers.forEach((h) => {
        try {
          h(data.payload)
        } catch {
          /* ignore */
        }
      })
    }
  }

  return {
    async connect() {
      /* sofort */
    },
    disconnect() {
      bc.close()
    },
    /** @param {unknown} payload */
    broadcastState(payload) {
      bc.postMessage({ t: 'state', payload })
    },
    /** @param {unknown} payload */
    broadcastPlayer(payload) {
      bc.postMessage({ t: 'player', payload })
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
