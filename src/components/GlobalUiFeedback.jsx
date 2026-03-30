import { useEffect } from 'react'
import { useAppStore } from '../context/AppStore.jsx'
import { signalUiActivate } from '../lib/ui/uiFeedback.js'

/**
 * Dezente Klick-Feedbacks für Buttons außerhalb der Nav (Nav hat eigenes Signal).
 */
export function GlobalUiFeedback() {
  const { state } = useAppStore()
  const soundOn = state?.settings?.soundEffectsEnabled ?? true
  const reducedMotion = state?.settings?.reducedMotion ?? false

  useEffect(() => {
    const onPointerDown = (e) => {
      if (e.button !== 0) return
      const el = e.target
      if (!(el instanceof Element)) return
      const t = el.closest(
        '.btn, button:not([disabled]), [role="button"], .study-card__option, .study-card__input-row button'
      )
      if (!t || t.closest('.app-nav')) return
      signalUiActivate({ sound: soundOn, visual: !reducedMotion, scope: 'global' })
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    return () => document.removeEventListener('pointerdown', onPointerDown, true)
  }, [soundOn, reducedMotion])

  return null
}
