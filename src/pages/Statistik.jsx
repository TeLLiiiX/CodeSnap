import React from 'react'
import { useAppStore } from '../context/AppStore.jsx'
import { TrophyRoom } from '../components/TrophyRoom.jsx'
import { useMilestones } from '../hooks/useMilestones.js'
import { useHeatmapData } from '../hooks/useHeatmapData.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'

export function StatistikPage() {
  useDocumentTitle('Trophy Room')
  const { state } = useAppStore()
  const milestones = useMilestones(state)
  const heatmapData = useHeatmapData(state)
  return <TrophyRoom milestones={milestones} heatmapData={heatmapData} />
}
