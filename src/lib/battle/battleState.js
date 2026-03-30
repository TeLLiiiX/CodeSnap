/** @typedef {'lobby' | 'question' | 'round_result' | 'ended'} BattlePhase */

export const DEFAULT_BATTLE_ROUND_COUNT = 10
export const DEFAULT_BATTLE_ROUND_SECONDS = 22

/**
 * @returns {object}
 */
export function createInitialBattleState() {
  return {
    phase: /** @type {BattlePhase} */ ('lobby'),
    roundCount: DEFAULT_BATTLE_ROUND_COUNT,
    roundSeconds: DEFAULT_BATTLE_ROUND_SECONDS,
    /** 'mc_only' | 'mixed' – mixed = MC + aus Flash synthetisierte MC */
    deckMode: /** @type {'mc_only' | 'mixed'} */ ('mc_only'),
    /** Zwei Teams für Rangliste / Podium */
    teamsEnabled: false,
    teams: /** @type {Record<string, 'sun' | 'moon'>} */ ({}),
    rounds:
      /** @type {{ cardId: string, optionPerm: number[], embed?: object }[]} */ ([]),
    roundIndex: 0,
    deadlineMs: null,
    revealed: false,
    scores: /** @type {Record<string, number>} */ ({}),
    streaks: /** @type {Record<string, number>} */ ({}),
    players: /** @type {Record<string, { name: string, joinedAt: number }>} */ ({}),
    pendingAnswers:
      /** @type {Record<string, { originalIndex: number, at: number, name: string }>} */ ({}),
    lastResults:
      /** @type {Record<string, { ok: boolean, pts: number, basePts: number, mult: number, streakAfter: number, name: string }> | null} */ (
        null
      ),
    /** Kurznachrichten nur von der Moderation (sync im Raum) */
    chatMessages: /** @type {{ id: string, text: string, at: number }[]} */ ([]),
    hostSeq: 0,
  }
}
