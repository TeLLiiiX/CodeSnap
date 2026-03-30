/**
 * useBossFight – Exam mode as Boss Fight
 * Defeats boss when score >= BOSS_DEFEAT_THRESHOLD (67%)
 */

import { useCallback } from 'react'
import { useGamification } from '../context/GamificationContext.jsx'
import { BOSS_DEFEAT_THRESHOLD } from '../lib/gamification/constants.js'

export function useBossFight() {
  const { defeatBoss, bossDefeats = [] } = useGamification()

  const checkBossDefeat = useCallback(
    (bossId, bossTitle, score) => {
      const alreadyDefeated = bossDefeats.some((b) => b.id === bossId)
      if (alreadyDefeated) return { defeated: true, firstTime: false }
      if (score >= BOSS_DEFEAT_THRESHOLD) {
        defeatBoss(bossId, bossTitle)
        return { defeated: true, firstTime: true }
      }
      return { defeated: false, firstTime: false }
    },
    [defeatBoss, bossDefeats]
  )

  const isBossDefeated = useCallback(
    (bossId) => bossDefeats.some((b) => b.id === bossId),
    [bossDefeats]
  )

  return { checkBossDefeat, isBossDefeated }
}
