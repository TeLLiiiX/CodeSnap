import React, { useState } from 'react'

/** Öffentliche Game-Art unter public/assets/game/ (Vite base-aware). SVG zuerst = immer im Repo, keine 404 auf Deploy. */
const BG_CANDIDATES = [
  'assets/game/startscreen-bg.svg',
  'assets/game/startscreen-bg.webp',
  'assets/game/startscreen-bg.png',
  'assets/game/startscreen-bg.jpg',
]

/**
 * Cinematic Hub-Hintergrund. Versucht webp → png → jpg; bei Fehler kein Bild (Rest der UI bleibt).
 */
export function HubBackdrop() {
  const rawBase = import.meta.env.BASE_URL ?? '/'
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
  const [index, setIndex] = useState(0)

  if (index >= BG_CANDIDATES.length) return null

  const src = `${base}${BG_CANDIDATES[index]}`

  return (
    <div className="hub__backdrop" aria-hidden>
      <img
        className="hub__backdrop-img"
        src={src}
        alt=""
        decoding="async"
        fetchPriority="high"
        onError={() => setIndex((i) => i + 1)}
      />
      <div className="hub__backdrop-scrim" />
    </div>
  )
}
