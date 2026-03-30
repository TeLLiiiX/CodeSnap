import React, { useEffect } from 'react'
import './FocusTimeMessageToast.css'

/**
 * @param {{ payload: { title: string, body: string } | null, reducedMotion?: boolean, onDismiss?: () => void }} p
 */
export function FocusTimeMessageToast({ payload, reducedMotion = false, onDismiss }) {
  useEffect(() => {
    if (!payload) return
    const ms = reducedMotion ? 6500 : 8000
    const t = window.setTimeout(() => onDismiss?.(), ms)
    return () => window.clearTimeout(t)
  }, [payload, reducedMotion, onDismiss])

  if (!payload) return null

  return (
    <div className="focus-time-msg" role="status" aria-live="polite">
      <div className={`focus-time-msg__panel${reducedMotion ? ' focus-time-msg__panel--static' : ''}`}>
        <p className="focus-time-msg__title">{payload.title}</p>
        <p className="focus-time-msg__body">{payload.body}</p>
      </div>
    </div>
  )
}
