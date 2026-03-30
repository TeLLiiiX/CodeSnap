import React, { useCallback, useEffect, useState } from 'react'
import { APP_NAME, INTRO_STORAGE_KEY } from '../lib/brand.js'
import './CodeSnapIntro.css'

const VIDEO_WEBM = '/codesnap/codesnap-intro.webm'
const VIDEO_MP4 = '/codesnap/codesnap-intro.mp4'

export function CodeSnapIntroGate({ children }) {
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return localStorage.getItem(INTRO_STORAGE_KEY) !== '1'
    } catch {
      return true
    }
  })

  const finish = useCallback(() => {
    try {
      localStorage.setItem(INTRO_STORAGE_KEY, '1')
    } catch {
      /* ignore */
    }
    setShow(false)
  }, [])

  return (
    <>
      {children}
      {show ? <CodeSnapIntro onComplete={finish} /> : null}
    </>
  )
}

function CodeSnapIntro({ onComplete }) {
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const [phase, setPhase] = useState(() => (reducedMotion ? 'motion' : 'video'))

  const complete = useCallback(() => {
    onComplete()
  }, [onComplete])

  useEffect(() => {
    if (phase !== 'motion') return undefined
    const ms = reducedMotion ? 1200 : 3200
    const id = window.setTimeout(complete, ms)
    return () => window.clearTimeout(id)
  }, [phase, reducedMotion, complete])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') complete()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [complete])

  return (
    <div className={`codesnap-intro${reducedMotion ? ' codesnap-intro--reduced' : ''}`} aria-busy="true">
      <div className="codesnap-intro__rain" aria-hidden />
      <div className="codesnap-intro__vignette" aria-hidden />
      <div className="codesnap-intro__panel">
        {phase === 'video' ? (
          <video
            className="codesnap-intro__video"
            autoPlay
            muted
            playsInline
            onClick={complete}
            onEnded={complete}
            onError={() => setPhase('motion')}
          >
            <source src={VIDEO_WEBM} type="video/webm" />
            <source src={VIDEO_MP4} type="video/mp4" />
          </video>
        ) : null}

        {phase === 'motion' ? (
          <div className="codesnap-intro__stage" onClick={complete} role="presentation">
            <div className="codesnap-intro__glow" aria-hidden />
            <img
              src="/codesnap/codesnap-logo.png"
              alt=""
              className="codesnap-intro__logo"
              width={160}
              height={160}
              decoding="async"
            />
            <h1 className="codesnap-intro__title">
              <span className="codesnap-intro__title-main">{APP_NAME}</span>
              <span className="codesnap-intro__title-sub">Lernen · Fokus · IHK</span>
            </h1>
          </div>
        ) : null}

        <button type="button" className="codesnap-intro__hint" onClick={complete}>
          Überspringen · Esc
        </button>
      </div>
    </div>
  )
}
