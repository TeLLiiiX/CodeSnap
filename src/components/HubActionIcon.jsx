import React, { useEffect, useMemo, useState } from 'react'
import { getPackHubIconUrl } from '../lib/assets/packItemUrls.js'

/**
 * 1) public/…/hub-{slug}.svg (Standard im Repo, kein 404)
 * 2) public/…/hub-{slug}.png (eigene hochauflösende Kopie)
 * 3) 32×32-Icons aus dem Starter-Pack (Items/…), falls vorhanden
 * 4) Emoji-Fallback
 */
export function HubActionIcon({ slug, fallback, className = '' }) {
  const [stage, setStage] = useState(0)
  const rawBase = import.meta.env.BASE_URL ?? '/'
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`
  const localSvg = `${base}assets/game/icons/hub-${slug}.svg`
  const localPng = `${base}assets/game/icons/hub-${slug}.png`
  const packSrc = useMemo(() => getPackHubIconUrl(slug), [slug])

  const src = stage === 0 ? localSvg : stage === 1 ? localPng : stage === 2 ? packSrc : null

  useEffect(() => {
    if (stage === 2 && !packSrc) setStage(3)
  }, [stage, packSrc])

  if (!src) {
    return <span className={className}>{fallback}</span>
  }

  return (
    <img
      src={src}
      alt=""
      width={40}
      height={40}
      className={`hub__card-icon-img ${className}`.trim()}
      loading="lazy"
      decoding="async"
      onError={() =>
        setStage((s) => {
          const next = s + 1
          if (next === 2 && !packSrc) return 3
          return next
        })
      }
    />
  )
}
