/**
 * Zentraler beforeinstallprompt – für Install-Banner und Hub-Download-Button.
 * „Später“ löscht das deferred Event nicht, damit der Hub-Button weiter funktioniert.
 */

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

export function isStandaloneDisplayMode() {
  if (typeof window === 'undefined') return false
  return (
    window.matchMedia?.('(display-mode: standalone)')?.matches ||
    window.navigator?.standalone === true
  )
}

const PwaInstallContext = createContext(null)

export function PwaInstallProvider({ children }) {
  const deferredRef = useRef(null)
  const [canInstall, setCanInstall] = useState(false)
  const [standalone, setStandalone] = useState(() => isStandaloneDisplayMode())

  useEffect(() => {
    setStandalone(isStandaloneDisplayMode())
  }, [])

  useEffect(() => {
    if (standalone) return undefined
    const onBeforeInstall = (e) => {
      e.preventDefault()
      deferredRef.current = e
      setCanInstall(true)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstall)
    return () => window.removeEventListener('beforeinstallprompt', onBeforeInstall)
  }, [standalone])

  const promptInstall = useCallback(async () => {
    const ev = deferredRef.current
    if (!ev?.prompt) return { outcome: 'unavailable' }
    await ev.prompt()
    const result = await ev.userChoice
    deferredRef.current = null
    setCanInstall(false)
    if (result?.outcome === 'accepted') {
      setStandalone(isStandaloneDisplayMode())
    }
    return { outcome: result?.outcome ?? 'dismissed' }
  }, [])

  const value = {
    isStandalone: standalone,
    canInstall,
    promptInstall,
  }

  return <PwaInstallContext.Provider value={value}>{children}</PwaInstallContext.Provider>
}

export function usePwaInstall() {
  const ctx = useContext(PwaInstallContext)
  if (!ctx) throw new Error('usePwaInstall must be used within PwaInstallProvider')
  return ctx
}
