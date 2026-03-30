/**
 * Zentrale UI-Feedback-Signale: kurze UI-Beeps (Web Audio) + dezenter Chrome-Puls.
 * Respektiert Autoplay; bei Fehler still schalten.
 */

const UI_PULSE_MS = 140

function flashChrome(scope = 'global') {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const cls = scope === 'nav' ? 'ui-hit--nav' : 'ui-hit--global'
  root.classList.add(cls)
  window.setTimeout(() => root.classList.remove(cls), UI_PULSE_MS)
}

/**
 * @param {'soft' | 'firm' | 'slot'} kind
 */
export function playUiBeep(kind = 'soft', enabled = true) {
  if (!enabled) return
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    const now = ctx.currentTime
    if (kind === 'firm') {
      osc.type = 'square'
      osc.frequency.setValueAtTime(180, now)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)
      osc.start(now)
      osc.stop(now + 0.08)
    } else if (kind === 'slot') {
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(320, now)
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.12)
      gain.gain.setValueAtTime(0.07, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
      osc.start(now)
      osc.stop(now + 0.2)
    } else {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(660, now)
      gain.gain.setValueAtTime(0.05, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06)
      osc.start(now)
      osc.stop(now + 0.07)
    }
  } catch {
    /* Autoplay / Secure Context */
  }
}

/**
 * @param {{ sound?: boolean, visual?: boolean, scope?: 'nav' | 'global' }} opts
 */
export function signalUiActivate(opts = {}) {
  const { sound = true, visual = true, scope = 'global' } = opts
  if (visual) flashChrome(scope)
  if (sound) playUiBeep('soft', true)
}

export function signalUiCardSlot(enabled) {
  playUiBeep('slot', enabled)
}
