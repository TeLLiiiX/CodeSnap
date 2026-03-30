/**
 * useMilestones – achievement/milestone computation (from computeMilestones)
 */

import { useMemo } from 'react'

function isMc(c) {
  return c && c.kind === 'mc'
}
function isGap(c) {
  return c && c.kind === 'gap'
}
function isFree(c) {
  return c && c.kind === 'free'
}
function isMatch(c) {
  return c && c.kind === 'match'
}
function isSubnet(c) {
  return c && c.kind === 'subnet'
}
function isRadix(c) {
  return c && c.kind === 'radix'
}
function isOrder(c) {
  return c && c.kind === 'order'
}

function countVariety(cards) {
  const s = new Set()
  for (const c of cards) {
    if (isMc(c)) s.add('mc')
    else if (isGap(c)) s.add('gap')
    else if (isFree(c)) s.add('free')
    else if (isMatch(c)) s.add('match')
    else if (isSubnet(c)) s.add('subnet')
    else if (isRadix(c)) s.add('radix')
    else if (isOrder(c)) s.add('order')
    else s.add('flash')
  }
  return s.size
}

const MILESTONE_DEFS = [
  { id: 'first-steps', title: 'Erste Schritte', description: 'Mindestens eine Karte in der Lernsitzung bewertet.' },
  { id: 'variety', title: 'Vielseitig', description: 'Mindestens zwei verschiedene Kartentypen im Bestand.' },
  { id: 'collector', title: 'Sammler', description: '20 Karten oder mehr insgesamt.' },
  { id: 'streak-3', title: 'Dranbleiben', description: 'Lern-Streak von mindestens 3 Tagen.' },
  { id: 'streak-7', title: 'Woche im Fluss', description: 'Lern-Streak von mindestens 7 Tagen.' },
  { id: 'level-3', title: 'Aufsteiger', description: 'Level 3 oder höher erreicht.' },
  { id: 'xp-200', title: 'XP-Sammler', description: '200 XP oder mehr gesamt.' },
  { id: 'daily-goal', title: 'Tagesziel', description: 'Heute dein eingestelltes Tagesziel an Bewertungen erreicht.' },
  { id: 'decks-3', title: 'Mehrere Themen', description: 'Mindestens drei Decks angelegt.' },
  { id: 'areas-full', title: 'Alle Bereiche', description: 'In jedem deiner Bereiche mindestens ein Deck.' },
]

export function useMilestones(state) {
  return useMemo(() => {
    const cards = state?.cards ?? []
    const decks = state?.decks ?? state?.quests ?? []
    const areas = state?.areas ?? state?.domains ?? []
    const progress = state?.progress ?? {}
    const gamification = state?.gamification ?? {}
    const settings = state?.settings ?? {}
    const meta = state?.meta ?? {}

    const ratingsCount = Object.keys(progress).length
    const variety = countVariety(cards)
    const dailyGoal = settings.dailyRatingGoal ?? 0
    const reachedDaily =
      dailyGoal > 0 && meta?.ratingsTodayCount != null && meta.ratingsTodayCount >= dailyGoal
    const areasFull =
      areas.length > 0 && areas.every((a) => decks.some((d) => (d.areaId || d.domainId) === a.id))

    const unlocked = {
      'first-steps': ratingsCount > 0 || gamification.xp > 0,
      variety: variety >= 2,
      collector: cards.length >= 20,
      'streak-3': (gamification.currentStreak ?? 0) >= 3,
      'streak-7': (gamification.currentStreak ?? 0) >= 7,
      'level-3': (gamification.level ?? 1) >= 3,
      'xp-200': (gamification.xp ?? 0) >= 200,
      'daily-goal': reachedDaily,
      'decks-3': decks.length >= 3,
      'areas-full': areasFull,
    }

    return MILESTONE_DEFS.map((m) => ({ ...m, unlocked: unlocked[m.id] ?? false }))
  }, [state])
}
