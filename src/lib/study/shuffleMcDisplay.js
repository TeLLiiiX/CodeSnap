import { shuffleInPlace } from './buildSyntheticMcFromFlash.js'

/**
 * Zufällige Anzeige-Reihenfolge für MC-Optionen.
 * perm[displayIndex] = originalIndex (wie in card.options / card.correctIndex).
 *
 * @param {number} optionCount
 * @param {(max: number) => number} [rng]
 * @returns {number[]}
 */
export function buildMcOptionPermutation(optionCount, rng = Math.random) {
  const n = Math.max(0, Math.floor(optionCount))
  if (n <= 1) return Array.from({ length: n }, (_, i) => i)
  const perm = Array.from({ length: n }, (_, i) => i)
  shuffleInPlace(perm, rng)
  if (perm.every((v, i) => v === i)) {
    ;[perm[0], perm[1]] = [perm[1], perm[0]]
  }
  return perm
}

/**
 * @param {string[]} options
 * @param {number[]} perm von buildMcOptionPermutation
 */
export function permuteMcOptions(options, perm) {
  const o = options ?? []
  return perm.map((origIdx) => o[origIdx])
}
