import React from 'react'
import { APP_NAME } from '../lib/brand.js'
import './AppLoadingScreen.css'

export function AppLoadingScreen() {
  return (
    <div className="app-loading" role="status" aria-live="polite" aria-label="Daten werden geladen">
      <img src="/codesnap/codesnap-logo.png" alt="" className="app-loading__logo-img" width={72} height={72} decoding="async" />
      <p className="app-loading__text">{APP_NAME}</p>
      <div className="app-loading__bar">
        <div className="app-loading__bar-fill" />
      </div>
    </div>
  )
}
