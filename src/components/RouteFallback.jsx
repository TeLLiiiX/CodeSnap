import React from 'react'
import { APP_NAME } from '../lib/brand.js'
import './RouteFallback.css'

export function RouteFallback() {
  return (
    <main className="app__main route-fallback" aria-busy="true" aria-label="Seite wird geladen">
      <div className="route-fallback__frame">
        <div className="route-fallback__brand">
          <img src="/codesnap/codesnap-logo.png" alt="" className="route-fallback__logo" width={40} height={40} decoding="async" />
          <span className="route-fallback__brand-text">{APP_NAME}</span>
        </div>
        <div className="route-fallback__loader" aria-hidden>
          <span className="route-fallback__orbit" />
        </div>
        <p className="route-fallback__status">Lade Modul …</p>
        <div className="route-fallback__skeleton">
          <div className="route-fallback__line route-fallback__line--short" />
          <div className="route-fallback__line route-fallback__line--title" />
          <div className="route-fallback__line" />
          <div className="route-fallback__line" />
          <div className="route-fallback__grid">
            <div className="route-fallback__card" style={{ '--stagger': 0 }} />
            <div className="route-fallback__card" style={{ '--stagger': 1 }} />
            <div className="route-fallback__card" style={{ '--stagger': 2 }} />
          </div>
        </div>
      </div>
    </main>
  )
}
