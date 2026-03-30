/**
 * Schwächen-Queue aus progress (zuletzt falsch, niedrige ease, wenig reps)
 */

import { useMemo } from 'react'
import { buildWeakSessionQueue, countWeakCards } from '../lib/study/spacedRepetition.js'

export function useStudyWeak(state) {
  return useMemo(() => {
    const cards = state?.cards ?? []
    const progress = state?.progress ?? {}
    const maxSession = state?.settings?.srsWeakMaxPerSession ?? 28
    const weakTotal = countWeakCards(cards, progress)
    const weakQueue = buildWeakSessionQueue(cards, progress, { maxSession })
    return { weakTotal, weakQueue }
  }, [state?.cards, state?.progress, state?.settings?.srsWeakMaxPerSession])
}
