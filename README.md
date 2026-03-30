# IHK LernApp (Gamified)

Lokale **React/Vite-PWA** mit **IndexedDB**: Karteikarten, Lernmodi, Statistik, Gamification. Ohne zentrales Backend für Kerndaten.

## Voraussetzungen

- Node.js (LTS empfohlen)
- `npm install`
- **Ziel-Browser:** Produktionsbuild mit `build.target: es2022` (aktuelle Chrome, Firefox, Safari, Edge). Sehr alte Browser ggf. nicht mehr abdecken.

## Befehle

| Befehl | Beschreibung |
|--------|----------------|
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktionsbuild → `dist/` |
| `npm run build:analyze` | Wie Build, plus **Bundle-Report** `tools/bundle-stats.html` (Treemap) |
| `npm run test` | Vitest |
| `npm run lint` | ESLint |
| `npm run check` | Validierung Masterclass + Lint + Tests + Build |
| `npm run validate:masterclass` | Karten vs. Masterclass-Rendering |
| `npm run report:cards` | Karten pro Thema |
| `npm run preview` | Vorschau des `dist`-Builds |

## Deploy (Netlify)

- Build: `npm run build`, Publish: `dist` (siehe `netlify.toml`).
- Optional: `URL` / `DEPLOY_PRIME_URL` / `VITE_SITE_URL` für OG-Bilder im HTML (siehe `vite.config.js`).

## Persistenz & Schema

- App-State in IndexedDB (`src/lib/db/indexedDB.js`).
- **Karten in der DB (kompakt):** Die Standard-IHK-Bank (`deckId` = `quest-ihk-master-bank` in `cardUtils.js`) wird **nicht** redundant gespeichert; es landen nur Zusatz-Karten (z. B. CSV-Quests). Beim Laden wird aus dem Code + gespeicherten Extras die volle Liste zusammengesetzt (`cardPersistence.js`). Alte Saves mit voller Liste werden beim nächsten Start einmal migriert.
- **`APP_STATE_VERSION`** in `src/lib/db/appStateVersion.js`: bei Erhöhung werden neue Standard-Karten per ID in bestehende Saves gemischt (`mergePersistedAppState.js`).
- **JSON-Export** in den Einstellungen enthält weiterhin die **vollständige** Kartenliste (portable Backups).
- **Wiederholen nach Fehler:** Im Lernmodus (wie AnkiDroid) **1 / 5 / 10 Minuten** oder **Standard-Rhythmus (SM-2)** wählen; abschaltbar unter Einstellungen → *Prüfung & Rhythmus*.
- **Nach richtig:** optional **Schwer / Gut / Einfach** (SM-2-Qualität), steuert den nächsten Abstand; abschaltbar (dann immer „Gut“).
- **`src/data/defaultCardCount.js`**: muss zur Anzahl `ALL_DEFAULT_CARDS.length` passen (prüft `npm run validate:masterclass`).

## Projekt-Kontext

Ausführlicher Stand für Team/KI: **`GEMINI-KONTEXT.txt`**.

## Qualität & Richtung

- **`npm run check`**: Validierung, Lint, Tests, Build — vor Releases laufen lassen.
- **Barrierefreiheit:** Skip-Link, Fokus nach interner Navigation (`useFocusMainOnRoute`), Storage-Hinweise mit `role="alert"`, reduzierte Bewegung (Einstellung + System `prefers-reduced-motion` unter `.app`).
- **Ausbauprogramm** (Technik + besseres Lernen): siehe **`GEMINI-KONTEXT.txt`** Abschnitt *„ROADMAP: Weltklasse & Lern-Ausbau“*.

## Lizenz

Siehe `LICENSE`.
