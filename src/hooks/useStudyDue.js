/**
 * Spaced-repetition „Heute fällig“ – Queue + Gesamtzahl
 */

import { useMemo } from 'react'
import {
  buildDueSessionQueue,
  countDueCards,
  localDateKey,
} from '../lib/study/spacedRepetition.js'

export function useStudyDue(state) {
  return useMemo(() => {
    const cards = state?.cards ?? []
    const progress = state?.progress ?? {}
    const settings = state?.settings ?? {}
    const todayKey = localDateKey()
    const now = new Date()
    const maxSession = settings.srsMaxPerSession ?? 36
    const maxNew = settings.srsMaxNewPerSession ?? 14
    const dueTotal = countDueCards(cards, progress, todayKey, now)
    const dueQueue = buildDueSessionQueue(cards, progress, {
      todayKey,
      maxSession,
      maxNew,
      now,
    })
    return { dueTotal, dueQueue, todayKey }
  }, [state?.cards, state?.progress, state?.settings])
}
