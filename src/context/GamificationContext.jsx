/**
 * GamificationContext – XP, Level, Streak, Badges, Boss defeats
 * Provides addXP, updateStreak, defeatBoss, and full player state
 */

import React, { useContext, useCallback, useMemo } from 'react'
import {
  computeCardXP,
  xpToLevel,
  xpProgressInLevel,
  xpToNextLevel,
  getCardKind,
} from '../lib/gamification/PlayerState.js'
import {
  LEVEL_TITLES,
  BOSS_DEFEAT_XP,
  PERFECT_FOCUS_XP,
} from '../lib/gamification/constants.js'
import {
  DEFAULT_AVATAR_ID,
  GAME_CHARACTERS,
  getCharacterById,
} from '../data/gameCharacters.js'
import { publicAssetUrl } from '../lib/publicAssetUrl.js'

const GamificationContext = React.createContext(null)

function lastStudyDate(streakLastDate) {
  if (!streakLastDate) return null
  const d = new Date(streakLastDate)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

function todayStart() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

function sameDay(a, b) {
  return a && b && lastStudyDate(a) === lastStudyDate(b)
}

/** Compute new streak: 0 if broken, prev+1 if continued, 1 if first today */
export function computeStreak(prevStreak, prevLastDate, didStudyToday) {
  const today = todayStart()
  const last = prevLastDate ? lastStudyDate(prevLastDate) : null

  if (!didStudyToday) {
    if (!last) return { streak: 0, lastDate: prevLastDate }
    const daysSinceLast = (today - last) / (24 * 60 * 60 * 1000)
    if (daysSinceLast > 1) return { streak: 0, lastDate: prevLastDate }
    return { streak: prevStreak, lastDate: prevLastDate }
  }

  if (sameDay(prevLastDate, new Date().toISOString())) {
    return { streak: prevStreak, lastDate: prevLastDate }
  }
  const daysSinceLast = last ? (today - last) / (24 * 60 * 60 * 1000) : 999
  if (daysSinceLast > 1) return { streak: 1, lastDate: new Date().toISOString() }
  return { streak: prevStreak + 1, lastDate: new Date().toISOString() }
}

const defaultGamification = {
  xp: 0,
  level: 1,
  currentStreak: 0,
  longestStreak: 0,
  streakLastDate: null,
  bossDefeats: [],
  badges: [],
  totalCardsAnswered: 0,
  avatarId: DEFAULT_AVATAR_ID,
}

export function GamificationProvider({ children, state, updateState }) {
  const gam = state?.gamification ?? defaultGamification

  const addXP = useCallback(
    (amount) => {
      const next = { ...gam, xp: gam.xp + amount }
      next.level = xpToLevel(next.xp)
      updateState?.({ gamification: next })
      return next
    },
    [gam, updateState]
  )

  const addCardXP = useCallback(
    (card) => {
      const earned = computeCardXP(card, gam.currentStreak)
      const next = {
        ...gam,
        xp: gam.xp + earned,
        level: xpToLevel(gam.xp + earned),
        totalCardsAnswered: (gam.totalCardsAnswered ?? 0) + 1,
      }
      updateState?.({ gamification: next })
      return earned
    },
    [gam, updateState]
  )

  const updateStreak = useCallback(
    (didStudyToday) => {
      const { streak, lastDate } = computeStreak(
        gam.currentStreak,
        gam.streakLastDate,
        didStudyToday
      )
      const longest = Math.max(gam.longestStreak ?? 0, streak)
      updateState?.({
        gamification: {
          ...gam,
          currentStreak: streak,
          longestStreak: longest,
          streakLastDate: lastDate,
        },
      })
    },
    [gam, updateState]
  )

  const defeatBoss = useCallback(
    (bossId, bossTitle) => {
      const badges = [...(gam.badges ?? [])]
      if (!badges.some((b) => b.id === bossId)) {
        badges.push({ id: bossId, title: bossTitle, earnedAt: new Date().toISOString() })
      }
      const defeats = [...(gam.bossDefeats ?? []), { id: bossId, title: bossTitle }]
      addXP(BOSS_DEFEAT_XP)
      updateState?.({
        gamification: {
          ...gam,
          xp: gam.xp + BOSS_DEFEAT_XP,
          bossDefeats: defeats,
          badges,
        },
      })
    },
    [gam, addXP, updateState]
  )

  const addPerfectFocusBonus = useCallback(() => {
    addXP(PERFECT_FOCUS_XP)
  }, [addXP])

  const resetStreak = useCallback(() => {
    updateState?.({
      gamification: {
        ...gam,
        currentStreak: 0,
      },
    })
  }, [gam, updateState])

  const avatarId = useMemo(() => {
    const a = gam.avatarId
    return GAME_CHARACTERS.some((c) => c.id === a) ? a : DEFAULT_AVATAR_ID
  }, [gam.avatarId])

  const setAvatarId = useCallback(
    (id) => {
      const next = GAME_CHARACTERS.some((c) => c.id === id) ? id : DEFAULT_AVATAR_ID
      updateState?.({
        gamification: {
          ...gam,
          avatarId: next,
        },
      })
    },
    [gam, updateState]
  )

  const character = useMemo(() => {
    const c = getCharacterById(avatarId)
    return {
      ...c,
      portraitUrl: publicAssetUrl(c.publicPath),
    }
  }, [avatarId])

  const value = useMemo(
    () => ({
      ...gam,
      avatarId,
      character,
      setAvatarId,
      levelTitle: LEVEL_TITLES[gam.level] ?? `Level ${gam.level}`,
      xpProgress: xpProgressInLevel(gam.xp),
      xpToNext: xpToNextLevel(gam.xp),
      addXP,
      addCardXP,
      updateStreak,
      defeatBoss,
      addPerfectFocusBonus,
      resetStreak,
      getCardKind,
    }),
    [
      gam,
      avatarId,
      character,
      setAvatarId,
      addXP,
      addCardXP,
      updateStreak,
      defeatBoss,
      addPerfectFocusBonus,
      resetStreak,
    ]
  )

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  )
}

export function useGamification() {
  const ctx = useContext(GamificationContext)
  if (!ctx) throw new Error('useGamification must be used within GamificationProvider')
  return ctx
}
