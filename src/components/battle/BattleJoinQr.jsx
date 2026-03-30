import React, { useEffect, useState } from 'react'

/**
 * @param {{ url: string, caption?: string }} p
 */
export function BattleJoinQr({ url, caption = 'Zum Beitreten scannen' }) {
  const [dataUrl, setDataUrl] = useState(null)
  const [err, setErr] = useState(false)

  useEffect(() => {
    if (!url) return undefined
    let cancelled = false
    void import('qrcode')
      .then((m) => m.default.toDataURL(url, { margin: 1, width: 220, errorCorrectionLevel: 'M' }))
      .then((u) => {
        if (!cancelled) setDataUrl(u)
      })
      .catch(() => {
        if (!cancelled) setErr(true)
      })
    return () => {
      cancelled = true
    }
  }, [url])

  if (err) return null
  if (!dataUrl) {
    return (
      <div className="battle-qr battle-qr--loading" aria-busy="true">
        <span className="battle-qr__shimmer" />
        <span className="visually-hidden">QR-Code wird erzeugt</span>
      </div>
    )
  }

  return (
    <figure className="battle-qr">
      <img
        src={dataUrl}
        width={220}
        height={220}
        className="battle-qr__img"
        alt=""
        decoding="async"
      />
      <figcaption className="battle-qr__cap">{caption}</figcaption>
    </figure>
  )
}
