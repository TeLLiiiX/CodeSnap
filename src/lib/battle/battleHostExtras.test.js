import { describe, expect, it } from 'vitest'
import {
  hostAppendChatMessage,
  hostApplyPlayerMessage,
  hostRematchToLobby,
  hostStartGame,
} from './battleHostLogic.js'
import { createInitialBattleState } from './battleState.js'

describe('hostApplyPlayerMessage team', () => {
  it('setzt Team in der Lobby', () => {
    const s0 = {
      ...createInitialBattleState(),
      hostSeq: 1,
      teamsEnabled: true,
      players: { p1: { name: 'A', joinedAt: 1 } },
      teams: {},
    }
    const s1 = hostApplyPlayerMessage(s0, { kind: 'team', playerId: 'p1', team: 'moon' })
    expect(s1?.teams?.p1).toBe('moon')
  })

  it('ignoriert Team außerhalb Lobby', () => {
    const s0 = {
      ...createInitialBattleState(),
      phase: 'question',
      teamsEnabled: true,
      hostSeq: 2,
    }
    expect(hostApplyPlayerMessage(s0, { kind: 'team', playerId: 'p1', team: 'sun' })).toBeNull()
  })
})

describe('hostRematchToLobby', () => {
  it('setzt Lobby mit gleichen Teilnehmern zurück', () => {
    const ended = {
      ...createInitialBattleState(),
      phase: 'ended',
      hostSeq: 9,
      roundCount: 5,
      deckMode: 'mixed',
      teamsEnabled: true,
      players: { x: { name: 'Max', joinedAt: 1 } },
      teams: { x: 'sun' },
      scores: { x: 400 },
    }
    const next = hostRematchToLobby(ended)
    expect(next?.phase).toBe('lobby')
    expect(next?.players?.x?.name).toBe('Max')
    expect(next?.scores).toEqual({})
    expect(next?.roundCount).toBe(5)
    expect(next?.deckMode).toBe('mixed')
    expect(next?.teamsEnabled).toBe(true)
    expect(next?.teams?.x).toBe('sun')
    expect(next?.chatMessages).toEqual([])
  })

  it('leert Chat beim Rematch auch wenn Session Nachrichten hatte', () => {
    const ended = {
      ...createInitialBattleState(),
      phase: 'ended',
      hostSeq: 3,
      chatMessages: [{ id: 'x', text: 'Alt', at: 1 }],
      players: { a: { name: 'A', joinedAt: 1 } },
    }
    const next = hostRematchToLobby(ended)
    expect(next?.chatMessages).toEqual([])
  })
})

describe('hostAppendChatMessage', () => {
  it('hängt Nachricht an und erhöht hostSeq', () => {
    const s0 = { ...createInitialBattleState(), hostSeq: 2, chatMessages: [] }
    const s1 = hostAppendChatMessage(s0, ' Hallo ')
    expect(s1?.hostSeq).toBe(3)
    expect(s1?.chatMessages?.length).toBe(1)
    expect(s1?.chatMessages?.[0]?.text).toBe('Hallo')
  })

  it('ignoriert leeren Text', () => {
    const s0 = { ...createInitialBattleState(), hostSeq: 1 }
    expect(hostAppendChatMessage(s0, '   ')).toBeNull()
  })
})

describe('hostStartGame teams', () => {
  it('verteilt fehlende Teams automatisch', () => {
    const lobby = {
      ...createInitialBattleState(),
      phase: 'lobby',
      teamsEnabled: true,
      hostSeq: 1,
      players: {
        a: { name: 'A', joinedAt: 1 },
        b: { name: 'B', joinedAt: 2 },
      },
      teams: { a: 'sun' },
    }
    const rounds = [{ cardId: 'c1', optionPerm: [0, 1] }]
    const byId = { c1: { kind: 'mc', id: 'c1', options: ['x', 'y'], correctIndex: 0, question: '?' } }
    const next = hostStartGame(lobby, byId, rounds)
    expect(next?.teams?.a).toBe('sun')
    expect(next?.teams?.b).toBe('moon')
  })
})
