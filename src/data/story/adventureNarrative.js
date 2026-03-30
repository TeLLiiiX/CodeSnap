/**
 * IHK LernApp – narrative „Game Layer“ pro Themenregion (pathLabel).
 * Erweiterbar: neue Keys = exakte pathLabel-Strings aus den Karten.
 *
 * Weitere Ideen (Roadmap): verzweigte Story-Flags in state.meta.story,
 * Boss-Vorboten, Sammelobjekte, wöchentliche Story-Quest, Voice-Lines-Texte.
 */

const DEFAULT = {
  region: 'Das Grid',
  emblem: '◆',
  intro:
    'Du wachst im digitalen Labyrinth der Prüfung auf. Jede Karte ist ein Schritt nach vorn – der Weg zur IHK ist lang, aber du bist der Protagonist.',
  mentor:
    'Ruhig atmen. Eine Frage nach der anderen. XP ist Erfahrung – egal ob richtig oder falsch, du wirst stärker.',
  zoneEnter: 'Neues Gebiet betreten. Die Luft hier riecht nach … Lernzielen.',
  victory:
    'Quest-Block geschafft. Dein Charakterbogen wächst. Die nächste Region wartet schon auf dich.',
}

const BEATS = {
  'AP1 · Grundlagen': {
    region: 'Basis-Citadelle',
    emblem: '◇',
    intro:
      'Vor dir liegt die Basis-Citadelle: Hier werden Bits, Algorithmen und das Handwerkszeug aller späteren Bosse gelegt. Ohne Fundament kein Tower.',
    mentor:
      'Jede Grundlagenfrage ist ein Skillpunkt. Nichts hier ist „nur Theorie“ – das ist dein Startbuff.',
    zoneEnter: 'Du betrittst die Citadelle der Grundlagen. Die Tore knarren – willkommen in Level 1 der echten Prüfung.',
    victory:
      'Die Citadelle nickt anerkennend. Dein Fundament ist fester geworden. Weiter zum nächsten Biom.',
  },
  'AP1 · Hardware': {
    region: 'Hardware-Turm',
    emblem: '⚙',
    intro:
      'Der Hardware-Turm ragt in den Serverhimmel. CPUs summen wie Drachen, und irgendwo blinkt eine Diode, die dein Schicksal kennt … vielleicht.',
    mentor:
      'Wenn du RAM, SSD und Mainboard auseinanderhältst, hält später auch das Chaos im Serverraum.',
    zoneEnter: 'Im Turm wird es warm – Kühlung nicht vergessen, auch nicht im Kopf.',
    victory:
      'Der Turm hat dich durchgelassen. Deine Ausrüstung-Kenntnis ist aufgewertet.',
  },
  'AP1 · Netzwerk': {
    region: 'Netzwerk-Nexus',
    emblem: '⟡',
    intro:
      'Kabel, Funk, Pakete: Der Nexus verbindet alle Reiche. Wer Subnetting beherrscht, beherrscht die Karten des Schicksals (und die der AP1).',
    mentor:
      'Stell dir jedes Paket als Bote vor. Wenn du den Weg kennst, findest du auch die Broadcast-Adresse des Erfolgs.',
    zoneEnter: 'Die Ports öffnen sich. Ein Router winkt – oder ist es nur ARP?',
    victory:
      'Der Nexus flüstert: „Routing erfolgreich.“ Deine Netzwerk-Skills sind gelevelt.',
  },
  'AP1 · Sicherheit & Datenschutz': {
    region: 'Schatten-Bastion',
    emblem: '🛡',
    intro:
      'Die Schatten-Bastion bewacht Daten wie einen Schatz. Phishing-Schlangen lauern – doch du hast Firewall und DSGVO im Inventar.',
    mentor:
      'Sicherheit ist kein Bosskampf mit einem Treffer: sie ist Disziplin. Jede Frage trainiert deinen inneren Security-Officer.',
    zoneEnter: 'Die Bastion scannt dich … und lässt dich passieren, weil du vorbereitet bist.',
    victory:
      'Die Bastion verbeugt sich leicht. Vertraulichkeit, Integrität, Verfügbarkeit – du warst dabei.',
  },
  'AP2 · UML & OOP': {
    region: 'UML-Arena',
    emblem: '⬡',
    intro:
      'In der Arena zeichnen Helden keine Schwerter, sondern Klassen und Sequenzen. OOP ist dein Kampfstil – Polymorphismus dein Special Move.',
    mentor:
      'Wenn du Vererbung und Schnittstellen verstehst, verstehst du auch große Codebasen. Ein Diagramm kann mehr retten als tausend Zeilen.',
    zoneEnter: 'Die Arena ruft: „Zeig dein Klassendiagramm, Wanderer!“',
    victory:
      'Die Arena applaudiert mit UML-Klappern. Dein Objektmodell ist schärfer geworden.',
  },
  'AP2 · SQL & Datenbanken': {
    region: 'Daten-Tiefsee',
    emblem: '≋',
    intro:
      'Unter der Oberfläche schwimmen Tabellen wie Korallenriffe. JOINs sind Strömungen – und du tauchst bis zur dritten Normalform.',
    mentor:
      'SQL ist eine Sprache der Präzision. Ein fehlendes WHERE und die Quest wird zur Saga … übe weiter.',
    zoneEnter: 'Die Tiefsee plätschert. Dein nächster SELECT könnte legendär werden.',
    victory:
      'Die Tiefsee schenkt dir klares Wasser – äh, klare Abfragen. Quest abgeschlossen, Daten integriert.',
  },
  'AP2 · API & HTTP': {
    region: 'API-Skybridge',
    emblem: '☄',
    intro:
      'Über der Skybridge ziehen JSON-Wolken vorbei. Statuscodes blinken wie Lichter einer futuristischen Stadt – 200 ist grün, und du willst grün.',
    mentor:
      'REST ist wie Etikette zwischen Servern: wer fragt höflich (GET), bekommt Antwort. Wer postet, soll wissen, was er tut.',
    zoneEnter: 'Die Brücke vibriert – irgendwo ein CORS-Preflight, aber du bist vorbereitet.',
    victory:
      'Die Skybridge feuert ein fiktives Konfetti aus HTTP-Headern. APIs fürchten dich ein bisschen mehr.',
  },
  'AP2 · Entwurfsmuster': {
    region: 'Pattern-Festung',
    emblem: '✦',
    intro:
      'Die Festung ist ein Puzzle aus 23 Legenden. Singleton, Observer, Factory – hier wohnen die gezeichneten Geister der Software-Architektur.',
    mentor:
      'Muster sind keine Auswendiglern-Pokemon – sie sind Werkzeuge. Je öfter du sie erkennst, desto schneller wählst du das Richtige im Projekt.',
    zoneEnter: 'Die Festungstür zeigt ein UML-Siegel. Du klopfst mit dem Klopfer des Verständnisses.',
    victory:
      'Die Festung verleiht dir +1 Architektur. Dein Code wird nicht lauter – aber klüger.',
  },
  WiSo: {
    region: 'Marktplatz der Weisheit',
    emblem: '⚖',
    intro:
      'Zwischen Marktständen für GmbH, AG und Betriebsrat flattert das Gesetz wie eine faire Quest-Regel. WiSo ist kein Sidequest – es ist Main Story.',
    mentor:
      'Jede MC-Frage hier ist ein Dialog mit einem NPC namens Realität. Antworte würdevoll.',
    zoneEnter: 'Der Marktplatz wird laut – aber du hast deine Unterlagen im Kopf.',
    victory:
      'Die Händler nicken: „Solide WiSo.“ Dein wirtschaftlicher Skilltree wächst.',
  },
  'IHK · Prüfung & Ausbildung': {
    region: 'Thron der Prüfung',
    emblem: '👑',
    intro:
      'Vor dem Thron liegen Projektberichte und Fachgespräche wie Schwerter im Stein. Nur wer strukturiert lernt, zieht sie heraus.',
    mentor:
      'Die IHK ist der Endboss-Region-Name – aber du levelst schon seit Monaten. Diese Fragen sind die Vorschau auf dein eigenes Finale.',
    zoneEnter: 'Die Wächter der Prüfung mustern dich. Du zeigst Stift, Streak und Selbstvertrauen.',
    victory:
      'Der Thron spendet keine Krone – aber ein Gefühl von: Ich bin bereit, wenn es soweit ist.',
  },
  'Prüfungsbank · AP Schwerpunkte': {
    region: 'Archiv der AP-Schwerpunkte',
    emblem: '📚',
    intro:
      'Hier liegen die sieben Säulen: Wirtschaft, Projekt, Hardware, Netz, Sicherheit, Software, Ergonomie – plus deine PDF-Originalaufgaben als Realitäts-Check.',
    mentor:
      'Jede Karte verbindet Stichwort mit Prüfungslogik. Wenn du die Begriffe erklären kannst, bist du nah an der mündlichen und schriftlichen Note.',
    zoneEnter: 'Du schlägst das Archiv auf. Staub riecht nach … Karteikarten und Erfolg.',
    victory:
      'Das Archiv schließt leise. Dein Kopf ist voller Struktur – genau das will die IHK sehen.',
  },
}

/** Reihenfolge = Story-Pfad auf der Weltkarte (Object.keys-Reihenfolge von BEATS). */
export const ADVENTURE_ZONES = Object.entries(BEATS).map(([pathLabel, meta]) => ({
  pathLabel,
  region: meta.region,
  emblem: meta.emblem,
}))

export function getAdventureBeat(pathLabel) {
  if (!pathLabel) return { ...DEFAULT }
  const exact = BEATS[pathLabel]
  if (exact) return { ...DEFAULT, ...exact }
  if (pathLabel.startsWith('Prüfungsbank · AP Schwerpunkte')) {
    return { ...DEFAULT, ...BEATS['Prüfungsbank · AP Schwerpunkte'] }
  }
  if (pathLabel.startsWith('AP1')) return { ...DEFAULT, ...BEATS['AP1 · Grundlagen'] }
  if (pathLabel.startsWith('AP2')) return { ...DEFAULT, ...BEATS['AP2 · UML & OOP'] }
  return { ...DEFAULT }
}

export function getVictoryBeat(pathLabel) {
  const b = getAdventureBeat(pathLabel)
  return b.victory || DEFAULT.victory
}
