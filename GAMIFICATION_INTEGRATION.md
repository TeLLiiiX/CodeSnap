# Gamification Integration Guide

Die neue Gamification-Architektur ist implementiert. Die **Lern-/Prüfungslogik** aus dem alten Build muss noch in die neuen Seiten eingebunden werden.

## Schnellstart

```bash
npm install
npm run dev
```

Die App läuft auf `http://localhost:5173` (oder dem von Vite angezeigten Port).

## Dateistruktur (neu)

```
src/
├── lib/
│   ├── gamification/
│   │   ├── constants.js      # XP, Level, Streak-Konstanten
│   │   └── PlayerState.js    # computeCardXP, xpToLevel, etc.
│   └── db/
│       └── indexedDB.js      # Persistenz
├── context/
│   ├── AppStore.jsx          # Globaler State
│   ├── GamificationContext.jsx
│   └── QuestContext.jsx
├── components/
│   ├── StatusBar.jsx         # [LEVEL] [XP] [STREAK]
│   ├── FocusShield.jsx       # Pomodoro-Visualisierung
│   ├── MilestonePopup.jsx
│   ├── CardFeedback.jsx       # Partikel, Shake, Sound
│   └── TrophyRoom.jsx        # Statistik-Seite
├── hooks/
│   ├── useBossFight.js
│   ├── useMilestones.js
│   └── useHeatmapData.js
├── data/
│   └── ihk-default-quests.js  # AP1/AP2 Domains & Quests
├── App.jsx
└── main.jsx
```

## Integration bestehender Logik

### 1. Route `/lernen` – Study Session

- **FocusShield** einbinden statt einfachem Timer
- Nach jeder **richtigen** Karte: `addCardXP(card)` + `CardFeedback`
- Nach Pomodoro-Ende: Wenn `wrongCount === 0` → `addPerfectFocusBonus()`
- Milestone-Popups bei Schwellen (z.B. 50 Subnetze)
- Streak-Update: `updateStreak(true)` wenn Lernsession abgeschlossen

### 2. Route `/pruefung` – Exam als Boss Fight

- `useBossFight()` verwenden
- Am Ende: `checkBossDefeat(bossId, bossTitle, score)`
- Bei Sieg: Badge wird automatisch vergeben

### 3. CSV-Import als Quest

- Beim Import: Option „Daily Quest“ und „Welcome to the Grid“ als Intro-Quest
- Domains aus `ihk-default-quests.js` als Voreinstellung

### 4. State-Migration

Der neue State verwendet `domains` und `quests` neben `areas` und `decks`. Für Abwärtskompatibilität werden alte `decks`/`areas` in `QuestContext` gemappt.

## API-Referenz

| Hook / Funktion | Beschreibung |
|-----------------|--------------|
| `useGamification()` | XP, Level, Streak, addCardXP, defeatBoss |
| `useBossFight()` | checkBossDefeat, isBossDefeated |
| `useAppStore()` | state, updateState |
| `addCardXP(card)` | XP für richtige Karte (+ Streak-Multiplikator) |
| `addPerfectFocusBonus()` | +75 XP bei fehlerfreiem Pomodoro |
| `defeatBoss(id, title)` | +500 XP + Badge |
