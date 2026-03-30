import React, { useEffect, useState, useCallback } from 'react'
import { APP_NAME } from '../lib/brand.js'
import { usePwaInstall } from '../context/PwaInstallContext.jsx'
import './InstallPrompt.css'

const STORAGE_KEY = 'ihk-lernapp-install-dismissed'

export function InstallPrompt() {
  const { canInstall, promptInstall, isStandalone } = usePwaInstall()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (isStandalone || !canInstall) {
      setVisible(false)
      return
    }
    try {
      if (localStorage.getItem(STORAGE_KEY) === '1') {
        setVisible(false)
        return
      }
    } catch {
      /* ignore */
    }
    setVisible(true)
  }, [canInstall, isStandalone])

  const dismiss = useCallback(() => {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
  }, [])

  const install = useCallback(async () => {
    await promptInstall()
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
  }, [promptInstall])

  if (!visible || !canInstall) return null

  return (
    <div className="install-prompt" role="dialog" aria-labelledby="install-prompt-title">
      <div className="install-prompt__inner">
        <p id="install-prompt-title" className="install-prompt__title">
          {APP_NAME} installieren
        </p>
        <p className="install-prompt__text">Schneller starten, offline nutzen – wie eine echte App.</p>
        <div className="install-prompt__actions">
          <button type="button" className="btn btn--primary install-prompt__btn" onClick={install}>
            Installieren
          </button>
          <button type="button" className="btn btn--ghost install-prompt__btn" onClick={dismiss}>
            Später
          </button>
        </div>
      </div>
    </div>
  )
}
