/**
 * Mischt Karten so, dass Themen (pathLabel) möglichst abwechseln — weniger „nur ein Gebiet“ hintereinander.
 * Innerhalb eines Themas zufällige Reihenfolge; Themen-Reihenfolge ebenfalls gemischt.
 */

function shuffleInPlace(arr) {
  const a = arr
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
}

/**
 * @template T
 * @param {T[]} cards
 * @returns {T[]}
 */
export function interleaveDeckByTopic(cards) {
  if (!Array.isArray(cards) || cards.length <= 1) {
    return Array.isArray(cards) ? [...cards] : []
  }

  const groups = new Map()
  for (const c of cards) {
    const key =
      c?.pathLabel != null && String(c.pathLabel).trim() ? String(c.pathLabel) : '—'
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(c)
  }

  const keys = [...groups.keys()]
  for (const k of keys) {
    shuffleInPlace(groups.get(k))
  }
  shuffleInPlace(keys)

  const queues = keys.map((k) => groups.get(k))
  const out = []
  let remaining = cards.length

  while (remaining > 0) {
    for (const q of queues) {
      if (q.length > 0) {
        out.push(q.shift())
        remaining--
      }
    }
  }

  return out
}
