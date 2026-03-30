/**
 * Einfache Sprachausgabe für LernAbenteuer (Web Speech API, z. B. de-DE).
 */

export function cancelQuizSpeech() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return
  window.speechSynthesis.cancel()
}

/**
 * @param {string} text
 * @param {{ lang?: string; rate?: number; pitch?: number }} [opts]
 * @returns {Promise<void>}
 */
export function speakUtterance(text, opts = {}) {
  const { lang = 'de-DE', rate = 0.92, pitch = 1 } = opts
  return new Promise((resolve) => {
    const raw = String(text ?? '').trim()
    if (!raw || typeof window === 'undefined' || !window.speechSynthesis) {
      resolve()
      return
    }
    const u = new SpeechSynthesisUtterance(raw)
    u.lang = lang
    u.rate = rate
    u.pitch = pitch
    u.onend = () => resolve()
    u.onerror = () => resolve()
    window.speechSynthesis.speak(u)
  })
}

/**
 * @param {string} question
 * @param {string[]} options
 * @param {{ signal?: { aborted?: boolean } | AbortSignal }} [opts]
 */
export async function speakMcQuestionAndOptions(question, options, opts = {}) {
  const { signal } = opts
  const dead = () => (signal && 'aborted' in signal ? signal.aborted : false)
  if (dead()) return
  await speakUtterance(question)
  if (dead()) return
  const list = Array.isArray(options) ? options : []
  for (let i = 0; i < list.length; i++) {
    if (dead()) return
    const letter = String.fromCharCode(65 + i)
    await speakUtterance(`Antwort ${letter}: ${list[i]}`)
  }
}
