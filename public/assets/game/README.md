# Game-Art (`public/assets/game/`)

## Was jetzt bei dir liegt

- **`Starterd Pack - 250K Waifus (2)/`** – kompletter Pack (Characters, Items 32×32, Portraits, …).  
  Der **Service Worker precacht diesen Ordner nicht** (nur `startscreen-bg` + kleine Icons + App-Bundle), sonst wäre die PWA riesig.

## Hub-Hintergrund

**Standard (Deploy):** `startscreen-bg.svg` – Verlauf, liegt im Repo, **keine 404**.

Optional überschreiben / ersetzen: `startscreen-bg.webp`, `.png`, `.jpg` (Reihenfolge siehe `HubBackdrop.jsx`).

## Charakter-Avatare (Hub)

Die App nutzt dieselben Dateien unter `icons/hub-*.svg` als wählbare Spieler-Avatare (`src/data/gameCharacters.js`). Zusätzliche Portraits: z. B. `characters/dein-name.png` anlegen und in `GAME_CHARACTERS` eintragen.

## Hub-Kacheln (Icons)

1. **Standard (Deploy):** `icons/hub-{slug}.svg` für `grid`, `boss`, `forge`, `trophy`, `settings`
2. **Optional PNG:** gleicher Name mit `.png` ersetzt/höher aufgelöst
3. **Pack:** 32×32-Items aus dem Starter-Pack, falls unter `Starterd Pack…` deployed
4. **Emoji-Fallback** in der UI

## Git / Repo-Größe

Der Pack hat **sehr viele** Dateien. Für Git: Ordner optional **ausklammern** (siehe `.gitignore` – Zeile dazu ist auskommentiert, bei Bedarf aktivieren).

## Lizenz

Nur nutzen, was eure Pack-Lizenz für Ausbildung / Veröffentlichung erlaubt.
