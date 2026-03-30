import React from 'react'
import { Link } from 'react-router-dom'
import { useAppStore } from '../context/AppStore.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import mapData from '../data/ihk_map.json'
import { StrategicCommandMap } from '../components/StrategicCommandMap.jsx'
import './IhkMindmapPage.css'

export function IhkMindmapPage() {
  useDocumentTitle('IHK Strategic Command Map')
  const { state } = useAppStore()
  const fogOfWarEnabled = state?.settings?.fogOfWarEnabled ?? true
  const reducedMotion = state?.settings?.reducedMotion ?? false

  return (
    <article className="page page--wide ihk-mindmap-page">
      <p className="page__eyebrow">IHK Heilbronn-Franken · FIAE</p>
      <h1 className="page__h1">{mapData.title}</h1>
      <p className="page__lead ihk-mindmap-page__lead">
        {mapData.source_note}{' '}
        <strong>{mapData.mission_game}</strong>: {mapData.mission_game_hint} Fog of War steuerst du im{' '}
        <Link to="/">Hub</Link> unter „Strategic Command“ (Focus vs. Overview).
      </p>

      <StrategicCommandMap
        data={mapData}
        studyState={state}
        fogOfWarEnabled={fogOfWarEnabled}
        reducedMotion={reducedMotion}
      />

      <div className="page__actions ihk-mindmap-page__footer">
        <Link to="/ap-schwerpunkte" className="btn btn--ghost">
          ← AP-Schwerpunkte
        </Link>
        <Link to="/lernen" className="btn btn--primary">
          Code-Harvest öffnen
        </Link>
      </div>
    </article>
  )
}
