/**
 * Reduziert Realtime-Payloads: Deck-Karten nur als cardId + optionPerm;
 * synthetische Flash-MC (cardId battle-embed-…) behalten `embed`.
 *
 * @param {{ cardId?: string, optionPerm?: number[], embed?: object } | null | undefined} round
 */
export function slimRoundForBroadcast(round) {
  if (!round || typeof round !== 'object') return round
  const perm = round.optionPerm
  const cidRaw = round.cardId != null ? String(round.cardId) : ''
  const synthetic = cidRaw.startsWith('battle-embed-')
  const embed = round.embed
  if (synthetic && embed && typeof embed === 'object' && embed.kind === 'mc') {
    return {
      cardId: cidRaw || round.cardId,
      optionPerm: Array.isArray(perm) ? perm : perm,
      embed,
    }
  }
  if (cidRaw) {
    return {
      cardId: cidRaw,
      optionPerm: Array.isArray(perm) ? perm : perm,
    }
  }
  return { ...round }
}

/**
 * @param {object} battle
 * @returns {object}
 */
export function toBroadcastBattle(battle) {
  if (!battle || typeof battle !== 'object') return battle
  const rounds = Array.isArray(battle.rounds) ? battle.rounds.map(slimRoundForBroadcast) : battle.rounds
  return { ...battle, rounds }
}
