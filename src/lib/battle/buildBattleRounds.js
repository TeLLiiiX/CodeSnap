import { shuffleInPlace, buildSyntheticMcFromFlash } from '../study/buildSyntheticMcFromFlash.js'
import { buildMcOptionPermutation } from '../study/shuffleMcDisplay.js'

/**
 * @param {object} card – MC
 * @returns {object}
 */
export function embedMcForBattle(card) {
  const opts = Array.isArray(card.options) ? card.options.map((x) => String(x ?? '')) : []
  return {
    kind: 'mc',
    id: String(card.id ?? 'mc'),
    question: String(card.question ?? ''),
    options: opts,
    correctIndex: Math.max(0, Math.min(opts.length - 1, Math.floor(Number(card.correctIndex)) || 0)),
    pathLabel: String(card.pathLabel ?? ''),
  }
}

/**
 * @param {object[]} mcCards – kind === 'mc'
 * @param {number} count
 * @param {(max: number) => number} [rng]
 * @returns {{ cardId: string, optionPerm: number[], embed?: object }[]}
 */
export function buildBattleRounds(mcCards, count, rng = Math.random) {
  const pool = Array.isArray(mcCards) ? mcCards.filter((c) => c?.kind === 'mc' && c.id != null) : []
  if (pool.length === 0) return []
  const shuffled = [...pool]
  shuffleInPlace(shuffled, rng)
  const n = Math.max(1, Math.min(count, shuffled.length))
  const pick = shuffled.slice(0, n)
  return pick.map((card) => ({
    cardId: String(card.id),
    optionPerm: buildMcOptionPermutation(Array.isArray(card.options) ? card.options.length : 0, rng),
  }))
}

/**
 * Kandidaten aus MC und optional synthetischen MC aus Flash mischen.
 *
 * @param {{
 *   mcCards: object[],
 *   flashCards: object[],
 *   sessionCards: object[],
 *   count: number,
 *   mixFlash: boolean,
 *   rng?: (max: number) => number,
 * }} p
 * @returns {{ cardId: string, optionPerm: number[], embed?: object }[]}
 */
export function buildBattleDeckRounds(p) {
  const rng = p.rng ?? Math.random
  const mc = Array.isArray(p.mcCards) ? p.mcCards.filter((c) => c?.kind === 'mc' && c.id != null) : []
  const fl = Array.isArray(p.flashCards) ? p.flashCards.filter((c) => c?.kind === 'flash' && c.id != null) : []
  const session = Array.isArray(p.sessionCards) ? p.sessionCards : []

  /** @type {({ type: 'mc', card: object } | { type: 'syn', embed: object })[]} */
  const candidates = []
  for (const c of mc) candidates.push({ type: 'mc', card: c })

  if (p.mixFlash && fl.length > 0) {
    for (const f of fl) {
      const syn = buildSyntheticMcFromFlash(f, session, { optionCount: 4 })
      if (syn) candidates.push({ type: 'syn', embed: embedMcForBattle(syn) })
    }
  }

  if (candidates.length === 0) return []

  shuffleInPlace(candidates, rng)
  const n = Math.max(1, Math.min(p.count, candidates.length))
  const pick = candidates.slice(0, n)

  return pick.map((item, idx) => {
    if (item.type === 'mc') {
      const card = item.card
      return {
        cardId: String(card.id),
        optionPerm: buildMcOptionPermutation(Array.isArray(card.options) ? card.options.length : 0, rng),
      }
    }
    const embed = item.embed
    return {
      cardId: `battle-embed-${embed.id}-${idx}`,
      embed,
      optionPerm: buildMcOptionPermutation(embed.options.length, rng),
    }
  })
}
