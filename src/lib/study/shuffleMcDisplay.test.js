import { describe, expect, it } from 'vitest'
import { buildMcOptionPermutation, permuteMcOptions } from './shuffleMcDisplay.js'

describe('buildMcOptionPermutation', () => {
  it('returns [] for n=0', () => {
    expect(buildMcOptionPermutation(0)).toEqual([])
  })

  it('returns [0] for n=1', () => {
    expect(buildMcOptionPermutation(1)).toEqual([0])
  })

  it('uses rng and is a permutation of 0..n-1', () => {
    let i = 0
    const seq = [0.9, 0.1, 0.5, 0.2]
    const rng = () => seq[i++ % seq.length]
    const perm = buildMcOptionPermutation(4, rng)
    expect(perm.sort((a, b) => a - b)).toEqual([0, 1, 2, 3])
    expect(perm).toHaveLength(4)
  })

  it('swaps when rng would leave identity (n>=2)', () => {
    const perm = buildMcOptionPermutation(3, () => 0.99)
    expect(perm).not.toEqual([0, 1, 2])
    expect(perm.sort((a, b) => a - b)).toEqual([0, 1, 2])
  })
})

describe('permuteMcOptions', () => {
  it('maps options by permutation', () => {
    const options = ['a', 'b', 'c']
    expect(permuteMcOptions(options, [2, 0, 1])).toEqual(['c', 'a', 'b'])
  })

  it('handles missing options as empty slots', () => {
    expect(permuteMcOptions(undefined, [0])).toEqual([undefined])
  })
})
