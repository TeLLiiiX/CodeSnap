/**
 * MilestonePopup – e.g. "50 IPv4 Addresses Subnetted!" with XP reward
 */

import React, { useEffect, useRef, useState } from 'react'
import './MilestonePopup.css'

export function MilestonePopup({ title, xpReward, onClose }) {
  const [visible, setVisible] = useState(false)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true))
  }, [])

  useEffect(() => {
    if (!visible) return
    closeBtnRef.current?.focus()
  }, [visible])

  const handleClose = () => {
    setVisible(false)
    setTimeout(onClose, 300)
  }

  return (
    <div
      className={`milestone-popup ${visible ? 'milestone-popup--visible' : ''}`}
      role="alertdialog"
      aria-labelledby="milestone-title"
    >
      <div className="milestone-popup__backdrop" onClick={handleClose} aria-hidden />
      <div className="milestone-popup__card">
        <h2 id="milestone-title" className="milestone-popup__title">
          {title}
        </h2>
        {xpReward > 0 && (
          <p className="milestone-popup__xp">+{xpReward} XP</p>
        )}
        <button
          ref={closeBtnRef}
          type="button"
          className="btn btn--primary milestone-popup__btn"
          onClick={handleClose}
        >
          Weiter
        </button>
      </div>
    </div>
  )
}
