import { useEffect } from 'react'

/**
 * Leertaste: Pause an/aus (nicht in Eingabefeldern, Links, Buttons, role="button").
 * Escape: nur Fortsetzen, wenn bereits pausiert (überlagert andere Handler nicht in Inputs).
 * Tab-Wechsel: pausieren, wenn pauseOnHiddenEnabled (z. B. von Einstellung abhängig).
 */
export function useSessionPauseControls({
  setPaused,
  paused,
  keyboardEnabled,
  pauseOnHiddenEnabled,
}) {
  useEffect(() => {
    if (!keyboardEnabled) return

    const onKeyDown = (e) => {
      if (e.code !== 'Space' && e.key !== ' ') return
      const el = e.target
      if (!(el instanceof Element)) return
      if (el.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]')) return
      if (el.closest('button, a[href], [role="button"], [role="link"], [role="menuitem"]')) return
      e.preventDefault()
      setPaused((p) => !p)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [keyboardEnabled, setPaused])

  useEffect(() => {
    if (!paused) return

    const onEscape = (e) => {
      if (e.key !== 'Escape') return
      const el = e.target
      if (el instanceof Element && el.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]')) {
        return
      }
      e.preventDefault()
      setPaused(false)
    }

    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [paused, setPaused])

  useEffect(() => {
    if (!pauseOnHiddenEnabled) return

    const onVis = () => {
      if (document.hidden) setPaused(true)
    }

    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [pauseOnHiddenEnabled, setPaused])
}
