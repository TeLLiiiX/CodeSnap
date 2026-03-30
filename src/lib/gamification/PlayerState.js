/**
 * PlayerState.js – RPG-style XP, Level, Streak logic
 * Pure functions for gamification calculations
 */

import {
  XP_PER_CARD_KIND,
  XP_FOR_LEVEL,
  STREAK_MULTIPLIER_PER_DAY,
  MAX_STREAK_MULTIPLIER,
} from './constants.js'

/** Infer card kind from card object */
export function getCardKind(card) {
  if (!card) return 'flash'
  if (card.xpKind && XP_PER_CARD_KIND[card.xpKind] !== undefined) return card.xpKind
  if (card.kind) return card.kind
  if (card.front !== undefined && card.back !== undefined) return 'flash'
  if (card.options) return 'mc'
  if (card.template && card.answers) return 'gap'
  if (card.acceptedAnswers) return 'free'
  if (card.pairs) return 'match'
  if (card.ip !== undefined && card.prefix !== undefined) return 'subnet'
  if (card.mode === 'bin_to_dec' || card.mode === 'dec_to_bin') return 'radix'
  if (card.items) return 'order'
  return 'flash'
}

/** Base XP for a card kind */
export function getBaseXP(cardKind) {
  return XP_PER_CARD_KIND[cardKind] ?? XP_PER_CARD_KIND.flash
}

/** Streak multiplier (1 + perDay * days, capped) */
export function getStreakMultiplier(streakDays) {
  const mult = 1 + STREAK_MULTIPLIER_PER_DAY * streakDays
  return Math.min(mult, MAX_STREAK_MULTIPLIER)
}

/** XP earned for one correct answer */
export function computeCardXP(card, streakDays) {
  const kind = getCardKind(card)
  const base = getBaseXP(kind)
  const mult = getStreakMultiplier(streakDays)
  return Math.round(base * mult)
}

/** Level from total XP */
export function xpToLevel(totalXP) {
  for (let i = XP_FOR_LEVEL.length - 1; i >= 0; i--) {
    if (totalXP >= XP_FOR_LEVEL[i]) return i + 1
  }
  return 1
}

/** XP progress within current level (0–1) */
export function xpProgressInLevel(totalXP) {
  const level = xpToLevel(totalXP)
  const currentThreshold = XP_FOR_LEVEL[level - 1]
  const nextThreshold = XP_FOR_LEVEL[level] ?? XP_FOR_LEVEL[level - 1] + 1000
  const range = nextThreshold - currentThreshold
  const progress = totalXP - currentThreshold
  return Math.min(1, Math.max(0, progress / range))
}

/** XP needed for next level */
export function xpToNextLevel(totalXP) {
  const level = xpToLevel(totalXP)
  const next = XP_FOR_LEVEL[level]
  if (!next) return null // max level
  return next - totalXP
}
