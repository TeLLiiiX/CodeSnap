import { normalizeFreeText } from './answerNormalize.js'

/**
 * @param {object} card
 * @param {*} userAnswer – Typ hängt von card.kind ab
 * @param {{ learnFlash?: boolean }} [opts] – Lernen: Flash zählt erst nach Selbstauskunft als „richtig“
 */
export function gradeCardAnswer(card, userAnswer, opts = {}) {
  if (!card) return false
  const learnFlash = opts.learnFlash ?? false

  if (card.kind === 'flash') {
    if (learnFlash) return true
    return userAnswer === true
  }
  if (card.kind === 'mc') return userAnswer === card.correctIndex
  if (card.kind === 'subnet') {
    const expected = String(card.expectedAnswer ?? '').trim().toLowerCase()
    const actual = String(userAnswer ?? '').trim().toLowerCase()
    return expected === actual
  }
  if (card.kind === 'radix') {
    const expected = card.expectedAnswer
    const actual = String(userAnswer ?? '').trim()
    if (typeof expected === 'number') {
      const num = parseInt(actual, 10)
      return !isNaN(num) && num === expected
    }
    const normalized = actual.replace(/^0+/, '') || '0'
    const expNorm = String(expected).replace(/^0+/, '') || '0'
    return normalized === expNorm
  }
  if (card.kind === 'gap') {
    const n = (card.template?.match(/___/g) || []).length
    if (n === 0 || !Array.isArray(card.answers) || card.answers.length < n) return false
    if (!Array.isArray(userAnswer) || userAnswer.length !== n) return false
    return userAnswer.every((u, i) => normalizeFreeText(u) === normalizeFreeText(card.answers[i]))
  }
  if (card.kind === 'free') {
    const t = normalizeFreeText(userAnswer)
    if (!t) return false
    const accepted = card.acceptedAnswers || []
    return accepted.some((a) => normalizeFreeText(a) === t)
  }
  if (card.kind === 'order') {
    if (!Array.isArray(card.items) || card.items.length === 0) return false
    if (!Array.isArray(userAnswer) || userAnswer.length !== card.items.length) return false
    return userAnswer.every((idxAtPos, pos) => Number(idxAtPos) === pos)
  }
  if (card.kind === 'match') {
    const pairs = card.pairs || []
    if (pairs.length === 0) return false
    if (!Array.isArray(userAnswer) || userAnswer.length !== pairs.length) return false
    return pairs.every((p, i) => normalizeFreeText(userAnswer[i]) === normalizeFreeText(p.right))
  }
  return false
}

export function getCorrectAnswerText(card) {
  if (!card) return ''
  if (card.kind === 'flash') return card.back ?? ''
  if (card.kind === 'mc') return card.options?.[card.correctIndex] ?? ''
  if (card.kind === 'subnet' || card.kind === 'radix') return String(card.expectedAnswer ?? '')
  if (card.kind === 'gap') {
    const parts = String(card.template ?? '').split('___')
    const a = card.answers || []
    let out = ''
    parts.forEach((part, i) => {
      out += part
      if (i < a.length) out += a[i]
    })
    return out.trim()
  }
  if (card.kind === 'free') return (card.acceptedAnswers || []).join(' · ')
  if (card.kind === 'order') return (card.items || []).join(' → ')
  if (card.kind === 'match') {
    return (card.pairs || []).map((p) => `${p.left} → ${p.right}`).join('; ')
  }
  return ''
}
