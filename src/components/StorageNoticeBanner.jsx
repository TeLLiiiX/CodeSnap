import React from 'react'
import { Link } from 'react-router-dom'
import './StorageNoticeBanner.css'

/**
 * @param {{ kind: 'save-failed' | 'load-fallback' | null, onDismiss: () => void }} props
 */
export function StorageNoticeBanner({ kind, onDismiss }) {
  if (!kind) return null

  return (
    <div
      className={`storage-notice storage-notice--${kind}`}
      role="alert"
    >
      <div className="storage-notice__inner">
        {kind === 'save-failed' && (
          <p className="storage-notice__text">
            <strong>Speichern fehlgeschlagen.</strong> Dein Fortschritt konnte nicht in diesem Browser gesichert werden
            (z.&nbsp;B. voller Speicher oder privates Fenster). Bitte bald unter{' '}
            <Link to="/einstellungen" className="storage-notice__link">
              Einstellungen
            </Link>{' '}
            ein Backup exportieren.
          </p>
        )}
        {kind === 'load-fallback' && (
          <p className="storage-notice__text">
            <strong>Lokale Daten konnten nicht geladen werden.</strong> Es läuft eine frische Sitzung. Wenn du ein Backup
            hast: unter{' '}
            <Link to="/einstellungen" className="storage-notice__link">
              Einstellungen
            </Link>{' '}
            importieren.
          </p>
        )}
        <button type="button" className="storage-notice__dismiss btn btn--ghost" onClick={onDismiss}>
          Verstanden
        </button>
      </div>
    </div>
  )
}
