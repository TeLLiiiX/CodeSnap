/** Einheitliche Normalisierung für Freitext, Lücken und Zuordnung */
export function normalizeFreeText(s) {
  return String(s ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
}
