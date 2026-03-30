/** Lokales Datum YYYY-MM-DD */
export function localDateISO() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/** Wenige Meilen — nicht alle paar Minuten nerven */
export const FOCUS_DAY_MINUTE_MILESTONES = [10, 25, 45, 70]

/**
 * @param {number} totalMinToday – abgerundete Minuten heute (gesamt)
 * @param {number} lastShownMin – letzter gezeigter Schwellenwert
 */
export function nextFocusMilestone(totalMinToday, lastShownMin) {
  return FOCUS_DAY_MINUTE_MILESTONES.find((m) => m > lastShownMin && totalMinToday >= m) ?? null
}

const DAY_MSG = {
  10: {
    title: '10 Minuten – erste Runde sitzt',
    body: 'Wie im Leistungssport: Ohne echte Belastung wächst nichts. Noch ein paar Minuten dranbleiben, dann wird der Stoff greifbar.',
  },
  25: {
    title: '25 Minuten – du trainierst',
    body: 'So wird es robuster, nicht durch Zufall. Kurz Luft holen, wenn nötig – dann wieder klare Wiederholungen, bis es sitzt.',
  },
  45: {
    title: '45 Minuten Fokus',
    body: 'Das ist schon Trainingsdauer mit Substanz. Wenn noch Kraft da ist: eine Runde mehr. Sonst bewusst auskühlen – Erholung ist Teil des Plans.',
  },
  70: {
    title: 'Über eine Stunde – voll dabei',
    body: 'So ziehst du es durch, wenn du wirklich alles geben willst. Jetzt Regeneration nicht schludern – morgen wieder Vollgas.',
  },
}

/** @param {number} minutes – einer der Milestones */
export function getFocusDayMessage(minutes) {
  return (
    DAY_MSG[minutes] ?? {
      title: `${minutes} Minuten`,
      body: 'Weiter trainieren – jede klare Minute bringt dich näher ans Ziel.',
    }
  )
}

/** Session beendet: kurz anfeuern, Weiterlernen im Kopf behalten */
export function getSessionThanksMessage(sessionMinutes, dayMinutes) {
  if (sessionMinutes < 2) return null
  const s = Math.max(1, Math.round(sessionMinutes))
  const d = Math.max(s, Math.round(dayMinutes))
  if (s >= 15) {
    return {
      title: 'Einheit im Kasten',
      body: `Heute schon rund ${d} Minuten mit Substanz. Kurz runterfahren – dann bist du bald wieder bereit für die nächste Runde.`,
    }
  }
  return {
    title: 'Session gelandet',
    body: `Rund ${d} Minuten heute schon investiert. Wenn später noch eine zweite Einheit drin ist, wächst der „Muskel“ schneller als beim Halbgas-Training.`,
  }
}
