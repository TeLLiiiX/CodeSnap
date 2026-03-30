/**
 * @param {{ cardId?: string, embed?: object } | null | undefined} round
 * @param {Record<string, object>} cardById
 * @returns {object | null}
 */
export function resolveBattleCard(round, cardById) {
  if (!round) return null
  const e = round.embed
  if (e && e.kind === 'mc' && Array.isArray(e.options)) return e
  const id = round.cardId
  if (id == null) return null
  const c = cardById[String(id)]
  return c && c.kind === 'mc' ? c : null
}
