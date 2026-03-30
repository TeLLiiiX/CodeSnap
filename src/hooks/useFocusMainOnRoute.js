import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

/** Erster Seitenaufruf: kein Fokusklau; danach Tastatur/Screenreader folgt dem View-Wechsel (WCAG 2.4.3). */
const MAIN_ID = 'main-content'

export function useFocusMainOnRoute() {
  const { pathname } = useLocation()
  const firstPaint = useRef(true)
  const prevPath = useRef(pathname)

  useEffect(() => {
    if (firstPaint.current) {
      firstPaint.current = false
      prevPath.current = pathname
      return
    }
    if (prevPath.current === pathname) return
    prevPath.current = pathname

    const el = document.getElementById(MAIN_ID)
    if (!el || typeof el.focus !== 'function') return
    try {
      el.focus({ preventScroll: true })
    } catch {
      el.focus()
    }
  }, [pathname])
}
