import React, { useCallback, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { GAME_CHARACTERS } from '../data/gameCharacters.js'
import { publicAssetUrl } from '../lib/publicAssetUrl.js'
import './CharacterSelectModal.css'

export function CharacterSelectModal({ open, onClose, selectedId, onSelect }) {
  const closeBtnRef = useRef(null)

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose?.()
    },
    [onClose]
  )

  useEffect(() => {
    if (!open) return undefined
    document.addEventListener('keydown', onKeyDown)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.requestAnimationFrame(() => closeBtnRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prev
      window.cancelAnimationFrame(t)
    }
  }, [open, onKeyDown])

  const handleBackdrop = useCallback(
    (e) => {
      if (e.target === e.currentTarget) onClose?.()
    },
    [onClose]
  )

  if (!open) return null

  return createPortal(
    <div
      className="char-modal__backdrop"
      role="presentation"
      onMouseDown={handleBackdrop}
      aria-hidden={!open}
    >
      <div
        className="char-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="char-modal-title"
      >
        <header className="char-modal__head">
          <div>
            <p className="char-modal__eyebrow">Profil</p>
            <h2 id="char-modal-title" className="char-modal__title">
              Charakter wählen
            </h2>
            <p className="char-modal__sub">Dein Avatar erscheint im Hub und in der Statusleiste.</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="char-modal__close"
            onClick={onClose}
            aria-label="Schließen"
          >
            ×
          </button>
        </header>
        <ul className="char-modal__grid">
          {GAME_CHARACTERS.map((c) => {
            const active = c.id === selectedId
            return (
              <li key={c.id}>
                <button
                  type="button"
                  className={`char-modal__card${active ? ' char-modal__card--active' : ''}`}
                  onClick={() => {
                    onSelect?.(c.id)
                    onClose?.()
                  }}
                >
                  <span className="char-modal__avatar-wrap">
                    <img src={publicAssetUrl(c.publicPath)} alt="" className="char-modal__avatar" width={72} height={72} />
                  </span>
                  <span className="char-modal__name">{c.name}</span>
                  <span className="char-modal__role">{c.title}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>,
    document.body
  )
}
