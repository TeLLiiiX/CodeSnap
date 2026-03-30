# Roadmap: Individuelle Tiefenblick-Texte (alle Themen)

Wir gehen **Thema für Thema** vor. Pro Thema eine Datei unter `src/data/cards/masterclass/` und Anbindung in der jeweiligen `theme-*.js` wie bei **AP1 · Grundlagen**.

| Schritt | Thema                        | Datei Karten              | Masterclass-Datei              | Status   |
|--------:|------------------------------|---------------------------|--------------------------------|----------|
| 1       | AP1 · Grundlagen             | `theme-ap1-grundlagen.js` | `masterclass/ap1-grundlagen.js` | **fertig** |
| 2       | AP1 · Hardware               | `theme-ap1-hardware.js`   | `masterclass/ap1-hardware.js`   | **fertig** |
| 3       | AP1 · Netzwerk               | `theme-ap1-network.js` (+ `network-subnet-rows.js`) | `masterclass/ap1-network.js`      | **fertig** |
| 4       | AP1 · Sicherheit             | `theme-ap1-security.js`   | `masterclass/ap1-security.js`     | **fertig** |
| 5       | AP2 · UML & OOP              | `theme-ap2-uml.js`        | `masterclass/ap2-uml.js`        | **fertig** |
| 6       | AP2 · SQL                    | `theme-ap2-sql.js`        | `masterclass/ap2-sql.js`        | **fertig** |
| 7       | AP2 · API & HTTP             | `theme-ap2-api.js`        | `masterclass/ap2-api.js`        | **fertig** |
| 8       | AP2 · Entwurfsmuster         | `theme-ap2-patterns.js`   | `masterclass/ap2-patterns.js`   | **fertig** |
| 9       | WiSo                         | `theme-wiso.js`           | `masterclass/wiso.js`           | **fertig** |
| 10      | IHK Prüfung                  | `theme-ihk-pruefung.js`   | `masterclass/ihk-pruefung.js`   | **fertig** |

## Pattern (kopieren)

1. `masterclass/ap1-hardware.js` mit `export const AP1_HARDWARE_MASTERCLASS = { 'id': \`…\`, … }`
2. In `theme-ap1-hardware.js`: import + `const m = (id) => ({ masterclass: MX[id] })` + jedes `flash(..., m('id'))` usw.

## `cardUtils`

Optionales letztes Argument bei `flash`, `mc`, `subnet`, `radixBinDec`, `radixDecBin`: `{ masterclass: '…' }` oder strukturiert `{ masterclass: { eyebrow?, title?, blocks: [...], footnote? } }` (z. B. Subnetting mit Spoilern).

## Qualitätssicherung

- `npm run validate:masterclass` – jede Karte in `ALL_DEFAULT_CARDS` hat Masterclass-Quelle und renderbare Tiefenblick-Blöcke.
- `npm run check` – Validierung + `vite build`.
