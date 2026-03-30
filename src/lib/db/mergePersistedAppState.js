/**
 * Reines Merge aus frischem Default + gespeichertem Snapshot (IndexedDB / Import-Vorbild).
 * Kein React – für Tests und eine einzige Wahrheit neben AppStore.
 */

/**
 * @param {object} freshDefault Vollständiger Default-State (inkl. settings, gamification)
 * @param {object} saved Roher gespeicherter State
 * @param {Array<object>} defaultCards Aktueller Standard-Kartenkorpus (Kanonteil)
 * @param {number} stateVersion z. B. APP_STATE_VERSION
 * @returns {{ merged: object, needsPersist: boolean }}
 */
export function mergePersistedAppState(freshDefault, saved, defaultCards, stateVersion) {
  const merged = { ...freshDefault, ...saved }
  merged.settings = { ...freshDefault.settings, ...merged.settings }
  merged.gamification = { ...freshDefault.gamification, ...(merged.gamification || {}) }

  let needsPersist = false

  if (!Array.isArray(merged.cards) || merged.cards.length === 0) {
    merged.cards = [...defaultCards]
    merged.version = stateVersion
    needsPersist = true
  } else if ((merged.version || 0) < stateVersion) {
    const byId = new Map(merged.cards.filter((c) => c?.id).map((c) => [c.id, c]))
    for (const c of defaultCards) {
      if (!byId.has(c.id)) byId.set(c.id, c)
    }
    merged.cards = [...byId.values()]
    merged.version = stateVersion
    needsPersist = true
  }

  return { merged, needsPersist }
}
