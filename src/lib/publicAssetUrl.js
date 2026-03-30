/**
 * URL zu Dateien aus public/ (z. B. assets/game/aufgaben/…)
 * Bei Vite base: './' würden relative Pfade von Unterrouten aus fehlschlagen – hier Root-konsistent.
 */
export function publicAssetUrl(pathFromPublicRoot) {
  const clean = String(pathFromPublicRoot || '').replace(/^\/+/, '')
  const base = import.meta.env.BASE_URL ?? '/'

  if (typeof window === 'undefined') {
    return base === './' ? `./${clean}` : `${base.endsWith('/') ? base : `${base}/`}${clean}`
  }

  if (base === './') {
    const { origin, pathname } = window.location
    const dir = pathname.endsWith('/') ? pathname : pathname.replace(/\/[^/]+$/, '/')
    return `${origin}${dir}${clean}`
  }

  const prefix = base.endsWith('/') ? base : `${base}/`
  return `${prefix}${clean}`
}
