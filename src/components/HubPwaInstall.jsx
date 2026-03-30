import React, { useState, useCallback } from 'react'
import { APP_NAME } from '../lib/brand.js'
import { usePwaInstall } from '../context/PwaInstallContext.jsx'

function isLikelyIos() {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent || ''
  if (/iphone|ipad|ipod/i.test(ua)) return true
  return navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1
}

/**
 * Großer „App installieren“-Button auf dem Hub + Hinweise wenn kein beforeinstallprompt (z. B. iOS).
 */
export function HubPwaInstall() {
  const { canInstall, promptInstall, isStandalone } = usePwaInstall()
  const [busy, setBusy] = useState(false)

  const onInstall = useCallback(async () => {
    setBusy(true)
    try {
      await promptInstall()
    } finally {
      setBusy(false)
    }
  }, [promptInstall])

  if (isStandalone) {
    return (
      <div className="hub__pwa-panel hub__pwa-panel--installed" role="status">
        <span className="hub__pwa-panel__icon" aria-hidden>
          ✓
        </span>
        <div className="hub__pwa-panel__text">
          <strong>Installiert</strong>
          <span>Du nutzt die App – Inhalte bleiben dank PWA auch offline verfügbar (nach dem ersten Laden).</span>
        </div>
      </div>
    )
  }

  if (canInstall) {
    return (
      <div className="hub__pwa-panel hub__pwa-panel--cta">
        <button
          type="button"
          className="hub__pwa-download"
          onClick={onInstall}
          disabled={busy}
          aria-busy={busy}
        >
          <span className="hub__pwa-download__icon" aria-hidden>
            ⬇
          </span>
          <span className="hub__pwa-download__label">
            <span className="hub__pwa-download__title">App installieren &amp; offline nutzen</span>
            <span className="hub__pwa-download__sub">Ein Klick – dann wie eine normale App auf dem Gerät</span>
          </span>
        </button>
        <p className="hub__pwa-panel__fineprint">
          Installiert {APP_NAME} als PWA (Chrome, Edge, Android). Danach Start ohne Browser-Leiste – ideal für
          unterwegs.
        </p>
      </div>
    )
  }

  return (
    <div className="hub__pwa-panel hub__pwa-panel--hint" role="region" aria-label="Offline nutzen">
      <div className="hub__pwa-panel__text">
        <strong>Offline &amp; als App</strong>
        {isLikelyIos() ? (
          <span>
            Auf dem iPhone/iPad: in <strong>Safari</strong> auf <strong>Teilen</strong> →{' '}
            <strong>Zum Home-Bildschirm</strong>. So hast du die App auch ohne App Store.
          </span>
        ) : (
          <span>
            Am PC: <strong>Chrome</strong> oder <strong>Edge</strong> nutzen – erscheint hier der große
            Installieren-Button, sobald der Browser die App anbietet (meist nach kurzer Nutzung).
          </span>
        )}
      </div>
    </div>
  )
}
