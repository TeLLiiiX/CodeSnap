/**
 * Erzeugt eine MC-Karte aus einer Flash-Karte (Frage = front, Antworten = backs).
 * Distraktoren kommen aus anderen Flash-Karten derselben Quest/Session, bevorzugt gleiches pathLabel.
 */

function norm(s) {
  return String(s ?? '')
    .trim()
    .toLowerCase()
}

/** Fisher–Yates, optional RNG für Tests */
export function shuffleInPlace(arr, rng = Math.random) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

/**
 * @param {object} card – Flash-Karte (kind flash, front, back, id, pathLabel, …)
 * @param {object[]} sessionCards – aktuelle Kartenliste (Quest / Zone)
 * @param {{ optionCount?: number }} [opts]
 * @returns {object | null} MC-Karte oder null wenn nicht genug Distraktoren
 */
export function buildSyntheticMcFromFlash(card, sessionCards, opts = {}) {
  if (!card || card.kind !== 'flash') return null
  const correctRaw = String(card.back ?? '').trim()
  if (!correctRaw) return null

  const optionCount = Math.min(6, Math.max(2, opts.optionCount ?? 4))
  const needWrong = optionCount - 1

  const flashes = (sessionCards || []).filter((c) => c && c.kind === 'flash' && c.id !== card.id)
  const samePath = card.pathLabel
    ? flashes.filter((c) => c.pathLabel === card.pathLabel)
    : []
  const rest = samePath.length ? flashes.filter((c) => c.pathLabel !== card.pathLabel) : [...flashes]

  const seen = new Set([norm(correctRaw)])
  const distractors = []

  const tryAdd = (back) => {
    const t = String(back ?? '').trim()
    if (!t) return
    const n = norm(t)
    if (seen.has(n)) return
    seen.add(n)
    distractors.push(t)
  }

  shuffleInPlace([...samePath])
  for (const c of samePath) tryAdd(c.back)
  shuffleInPlace([...rest])
  for (const c of rest) tryAdd(c.back)

  if (distractors.length < 1) return null

  // Ähnliche Textlänge wie die richtige Antwort → fühlt sich fairer an als „Mini-Störer“
  distractors.sort(
    (a, b) =>
      Math.abs(a.length - correctRaw.length) - Math.abs(b.length - correctRaw.length)
  )
  const wrongPick = distractors.slice(0, needWrong)
  const options = shuffleInPlace([correctRaw, ...wrongPick])
  const correctIndex = options.findIndex((o) => norm(o) === norm(correctRaw))

  return {
    ...card,
    kind: 'mc',
    question: card.front,
    options,
    correctIndex,
    xpKind: 'flash',
    syntheticMcFromFlash: true,
  }
}
