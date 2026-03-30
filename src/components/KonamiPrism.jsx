import { useEffect } from 'react'

const SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'KeyB',
  'KeyA',
]

/**
 * Geheimer „Prism“-Modus: Konami-Hälfte + B A.
 * Schaltet html[data-prism] für irisierendes Theme.
 */
export function KonamiPrism() {
  useEffect(() => {
    let i = 0
    const onKey = (e) => {
      if (e.target?.closest?.('input, textarea, [contenteditable="true"]')) return
      const code = e.code
      if (code === SEQUENCE[i]) {
        i += 1
        if (i === SEQUENCE.length) {
          const root = document.documentElement
          const on = root.hasAttribute('data-prism')
          if (on) root.removeAttribute('data-prism')
          else root.setAttribute('data-prism', 'true')
          i = 0
        }
      } else {
        i = code === SEQUENCE[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return null
}
