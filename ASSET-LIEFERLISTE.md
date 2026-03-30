# Asset-Lieferliste – IHK LernApp

Du kannst Dateien nach **`public/assets/game/`** legen (siehe **`public/assets/game/README.md`** und **`PACK-ASSETS-AUSWAHL.md`**). Benennung: **kleinbuchstaben, Bindestriche**, z. B. `hub-boss.png`.

**Hub-Hintergrund:** `public/assets/game/startscreen-bg.png` (oder `.webp` / `.jpg`) – wird automatisch auf dem Start-Hub geladen.

## A. App & PWA (empfohlen)

| Datei | Spec | Hinweis |
|-------|------|---------|
| `public/pwa-512.svg` oder `.png` | 512×512 | Haupt-Icon; aktuell SVG im Repo |
| `public/pwa-192.svg` oder `.png` | 192×192 | Manifest |
| `public/pwa-512-maskable.png` | 512×512, Logo in **mittleren ~80 %** | Android „maskable“ |
| `public/favicon.svg` | vektor, lesbar in 16–32px | Tab-Icon |

Theme-Farben: **`#06080c`** (Hintergrund), Akzent **`#e4b87a`**.

## B. Hub-Kacheln (optional, 5×)

SVG oder PNG (Retina: 128–192px). Namensvorschlag:

- `public/assets/icons/hub-grid.svg` – Lernen / Grid  
- `public/assets/icons/hub-boss.svg` – Prüfung / Boss  
- `public/assets/icons/hub-forge.svg` – Quest Builder  
- `public/assets/icons/hub-trophy.svg` – Statistik  
- `public/assets/icons/hub-settings.svg` – Einstellungen  

## C. Zonen / Weltkarte (optional, bis 10×)

`public/assets/zones/zone-<kurzname>.svg` – z. B. 120–200px, einheitlicher Stil.

## D. Open Graph (optional)

`public/assets/og-image.png` – **1200×630 px** für Link-Vorschau (braucht später absolute URL im HTML).

## E. Sound (optional)

`public/assets/sfx/` – kurz & leise, **OGG + MP3**:

- `sfx-correct`  
- `sfx-wrong`  
- `sfx-levelup`  
- `sfx-quest-done`  

## Lizenz

Pro Datei kurz notieren: eigen, CC0, oder kommerzielle Lizenz – wichtig für Veröffentlichung.

Nach dem Upload: im Chat **Dateinamen** schicken oder PR – dann werden Manifest, Komponenten und Audio-Einbindung angepasst.
