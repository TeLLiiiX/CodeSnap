/**
 * Kurzer Fanfare-Arpeggio (Web Audio) – nur bei User-Gesture-Kontext meist ok.
 */
export function playLevelUpFanfare() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const notes = [523.25, 659.25, 783.99, 1046.5]
    const t0 = ctx.currentTime
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'triangle'
      osc.frequency.value = freq
      g.gain.setValueAtTime(0, t0 + i * 0.07)
      g.gain.linearRampToValueAtTime(0.12, t0 + i * 0.07 + 0.02)
      g.gain.exponentialRampToValueAtTime(0.01, t0 + i * 0.07 + 0.35)
      osc.connect(g)
      g.connect(ctx.destination)
      osc.start(t0 + i * 0.07)
      osc.stop(t0 + i * 0.07 + 0.4)
    })
    setTimeout(() => ctx.close?.(), 800)
  } catch {
    /* ignore */
  }
}
