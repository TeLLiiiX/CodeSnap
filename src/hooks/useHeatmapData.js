/**
 * useHeatmapData – 365-day activity from progress
 * Derives daily card counts from progress timestamps
 */

import { useMemo } from 'react'

export function useHeatmapData(state) {
  return useMemo(() => {
    const progress = state?.progress ?? {}
    const heatmap = {}

    for (const cardId of Object.keys(progress)) {
      const p = progress[cardId]
      if (!p?.lastRating) continue
      const d = new Date(p.lastRating)
      const key = d.toISOString().slice(0, 10)
      heatmap[key] = (heatmap[key] ?? 0) + 1
    }

    return heatmap
  }, [state?.progress])
}
