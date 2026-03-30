import { describe, expect, it } from 'vitest'
import { resolveBattleCard } from './battleResolveCard.js'
import { slimRoundForBroadcast, toBroadcastBattle } from './battleBroadcastSlim.js'
import { createInitialBattleState } from './battleState.js'

describe('slimRoundForBroadcast', () => {
  it('entfernt Redundanz: Deck-cardId ohne battle-embed — nur id + perm fürs Netz', () => {
    const round = { cardId: 'c1', optionPerm: [1, 0], embed: { kind: 'mc', question: 'redundant' } }
    const slim = slimRoundForBroadcast(round)
    expect(slim.embed).toBeUndefined()
    expect(slim.cardId).toBe('c1')
    const deck = {
      c1: { kind: 'mc', id: 'c1', options: ['a', 'b'], correctIndex: 0, question: 'Q', pathLabel: 'P' },
    }
    expect(resolveBattleCard(slim, deck)?.question).toBe('Q')
  })

  it('behält embed bei synthetischer Flash-MC-Runde', () => {
    const embed = {
      kind: 'mc',
      id: 'syn',
      question: 'Syn?',
      options: ['x', 'y'],
      correctIndex: 0,
      pathLabel: '',
    }
    const round = { cardId: 'battle-embed-syn-0', optionPerm: [0, 1], embed }
    const slim = slimRoundForBroadcast(round)
    expect(slim.embed).toEqual(embed)
    expect(resolveBattleCard(slim, {})).toEqual(embed)
  })
})

describe('toBroadcastBattle', () => {
  it('übernimmt Lobby-State und schlankt Runden', () => {
    const b = {
      ...createInitialBattleState(),
      hostSeq: 2,
      rounds: [
        { cardId: 'a', optionPerm: [0] },
        { cardId: 'battle-embed-x-1', optionPerm: [1, 0], embed: { kind: 'mc', options: ['1'], correctIndex: 0, question: '', pathLabel: '', id: 'x' } },
      ],
    }
    const out = toBroadcastBattle(b)
    expect(out.rounds[0]).toEqual({ cardId: 'a', optionPerm: [0] })
    expect(out.rounds[1].embed).toBeDefined()
    expect(out.phase).toBe('lobby')
  })
})
