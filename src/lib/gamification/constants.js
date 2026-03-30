/**
 * Gamification constants for IHK LernApp – IT Adventure
 * XP values, level thresholds, streak multipliers
 */

/** XP granted per correct card answer by card type (base, before streak) */
export const XP_PER_CARD_KIND = {
  flash: 5,
  mc: 6,
  gap: 7,
  free: 8,
  match: 8,
  subnet: 12,
  radix: 10,
  order: 7,
}

/** XP required to reach each level (cumulative). Level 1 = 0 XP, Level 2 = 100, etc. */
export const XP_FOR_LEVEL = [
  0,     // L1
  100,   // L2
  250,   // L3
  450,   // L4
  700,   // L5
  1000,  // L6
  1350,  // L7
  1750,  // L8
  2200,  // L9
  2700,  // L10
  3250,  // L11
  3850,  // L12
  4500,  // L13
  5200,  // L14
  5950,  // L15
  6750,  // L16
  7600,  // L17
  8500,  // L18
  9450,  // L19
  10450, // L20
  11500, // L21
  12600, // L22
  13750, // L23
  14950, // L24
  16200, // L25
  17500, // L26
  18850, // L27
  20250, // L28
  21700, // L29
  23200, // L30
  24750, // L31
  26350, // L32
  28000, // L33
  29700, // L34
  31450, // L35
  33250, // L36
  35100, // L37
  37000, // L38
  38950, // L39
  40950, // L40
  43000, // L41
  45100, // L42
  47250, // L43
  49450, // L44
  51700, // L45
  54000, // L46
  56350, // L47
  58750, // L48
  61200, // L49
  63700,  // L50
]

/** Level title by level (1–50) */
export const LEVEL_TITLES = {
  1: 'IT-Novize',
  2: 'Tastaturheld',
  3: 'Code-Lehrling',
  4: 'Befehlszeilen-Kenner',
  5: 'Datenbank-Praktikant',
  6: 'Netzwerk-Student',
  7: 'API-Einsteiger',
  8: 'UML-Zeichner',
  9: 'Design-Pattern-Entdecker',
  10: 'Junior-Entwickler',
  15: 'Mittlerer Entwickler',
  20: 'Senior-Entwickler',
  25: 'Architekt-Anwärter',
  30: 'Solution Architect',
  35: 'Tech Lead',
  40: 'Principal Engineer',
  45: 'Staff Engineer',
  50: 'Senior Architect',
}

/** Streak multiplier: XP * (1 + STREAK_MULTIPLIER_PER_DAY * streakDays), capped at MAX_STREAK_MULT */
export const STREAK_MULTIPLIER_PER_DAY = 0.1
export const MAX_STREAK_MULTIPLIER = 2.5

/** Boss fight (exam) success threshold (0–1) */
export const BOSS_DEFEAT_THRESHOLD = 0.67

/** XP boost for defeating a boss */
export const BOSS_DEFEAT_XP = 500

/** Perfect Focus bonus: XP when completing full Pomodoro with zero wrong answers */
export const PERFECT_FOCUS_XP = 75

/** Einmal pro LernAbenteuer-Partie (Hot Seat), wenn das Ergebnis-Screen erreicht wird */
export const PARTY_COMPLETE_XP = 12

/** Domain accent colors by difficulty */
export const DOMAIN_COLORS = {
  easy: '#22c55e',
  medium: '#3b82f6',
  hard: '#a855f7',
  expert: '#eab308',
}
