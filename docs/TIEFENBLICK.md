# Tiefenblick (Erklärungen)

## Schritt für Schritt (Content)

Alle **individuellen** Langtexte pro Thema liegen unter `src/data/cards/masterclass/` – siehe **`MASTERCLASS-ROADMAP.md`** (alle 10 Themen der Roadmap sind mit Tiefenblick-Texten abgedeckt).

Im **Lernmodus** (nicht in der Prüfungssimulation) zeigt jede Karte unterhalb der Aufgabe einen Bereich **„Tiefenblick“** mit strukturierten Abschnitten:

- **Flash:** Kernantwort, Einordnung, Prüfungs-Schema, Stolperfallen, Merksatz (nach dem Aufdecken + Bewertung).
- **MC:** Strategie + **Spoiler** mit Musterlösung und Begründung.
- **Subnet / Radix / Gap / Free / Order / Match:** Didaktik + Spoiler mit Lösung, wo sinnvoll.

## Eigene Texte pro Karte

Optional am Kartenobjekt:

```js
// Nur Text
{ ..., masterclass: "Ausführliche Erklärung in **Markdown-lite** (Absätze mit Leerzeile, **fett**)." }

// Oder strukturiert
{
  masterclass: {
    eyebrow: 'Tiefenblick',
    title: '…',
    footnote: '…',
    blocks: [
      { id: 'a', title: 'Abschnitt', body: 'Text mit **Fettdruck**', defaultOpen: true },
      { id: 'b', title: 'Lösung', body: '…', spoiler: true, defaultOpen: false },
    ],
  },
}
```

Logik: `src/lib/study/buildMasterclass.js` · UI: `src/components/CardMasterclass.jsx`.

### Spoiler & Lernschutz

- **Multiple Choice** mit eigenem `masterclass`-String: **Strategie** (alle Optionen) bleibt sichtbar; **Fachlicher Tiefenblick** und **Musterlösung** liegen in **eingeklappten Spoilern** – keine vorzeitige „Lösung durch Lesen“.
- **Radix-Karten** mit Langtext: didaktischer Block offen, **Tiefenblick** und **numerisches Ergebnis** unter Spoiler.
- **Subnetting**: `masterclassForSubnet` liefert ein **Objekt mit Blöcken**; **Musterlösung** nur im Spoiler.

**Qualitätscheck:** `npm run validate:masterclass` (alle Standard-Karten) · Gesamt: `npm run check` (Validierung + Build).
