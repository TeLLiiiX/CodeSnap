import { describe, expect, it } from 'vitest'
import { generateRoomCode, normalizeRoomCode } from './roomCode.js'

describe('roomCode', () => {
  it('generateRoomCode: Länge 6', () => {
    expect(generateRoomCode()).toHaveLength(6)
  })

  it('normalizeRoomCode: trimmt und validiert', () => {
    expect(normalizeRoomCode(' ab12ef ')).toBe('AB12EF')
    expect(normalizeRoomCode('short')).toBeNull()
  })
})
