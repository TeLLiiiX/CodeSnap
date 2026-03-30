/**
 * „Tiefenblick“ – strukturierte Erklärungen für alle Kartentypen.
 * Optional pro Karte: card.masterclass (string | { blocks: [...] })
 */

function topicPhrase(pathLabel) {
  return pathLabel ? `**${pathLabel}**` : '**deinem Lernpfad**'
}

function isCompareQuestion(front) {
  const f = String(front || '')
  return /\bvs\.?\b/i.test(f) || /gegenüber|unterscheid|Unterschied|vergleich/i.test(f)
}

function isWasIstQuestion(front) {
  return /^was\s+(ist|sind|bedeutet)/i.test(String(front || '').trim())
}

/**
 * @param {object} card
 * @returns {{ eyebrow: string, title: string, blocks: { id: string, title: string, body: string, defaultOpen?: boolean, spoiler?: boolean }[], footnote?: string } | null}
 */
export function getMasterclassForCard(card) {
  if (!card) return null

  const mc = card.masterclass
  if (mc) {
    // Strukturiertes Objekt (z. B. Subnetting mit Spoiler-Blöcken)
    if (typeof mc === 'object' && mc !== null && Array.isArray(mc.blocks)) {
      return {
        eyebrow: mc.eyebrow || 'Tiefenblick',
        title: mc.title || 'Auf einen Blick',
        blocks: mc.blocks,
        footnote: mc.footnote,
      }
    }

    if (typeof mc === 'string') {
      const t = mc.trim()
      if (t) {
        // MC: Strategie offen, eigener Text + Musterlösung unter Spoiler (sonst Lösung vor dem Klick lesbar)
        if (card.kind === 'mc') {
          const loesung = buildMcSolutionBlock(card)
          return {
            eyebrow: 'Tiefenblick',
            title: 'Multiple Choice – sicher punkten',
            blocks: [
              {
                id: 'deep',
                title: 'Fachlicher Tiefenblick',
                body: t,
                spoiler: true,
                defaultOpen: false,
              },
              loesung,
            ],
            footnote: mcOverviewFootnote(),
          }
        }
        // Radix: didaktischer Block offen, Kurzlösung bleibt Spoiler; eigener Text dazwischen ebenfalls Spoiler
        if (card.kind === 'radix') {
          const gen = masterclassRadix(card)
          return {
            eyebrow: gen.eyebrow,
            title: gen.title,
            blocks: [
              gen.blocks[0],
              {
                id: 'deep',
                title: 'Ausführlicher Tiefenblick',
                body: t,
                spoiler: true,
                defaultOpen: false,
              },
              ...gen.blocks.slice(1),
            ],
            footnote: gen.footnote,
          }
        }
        return {
          eyebrow: 'Tiefenblick',
          title: 'Auf einen Blick',
          blocks: [
            {
              id: 'custom',
              title: 'Erklärung',
              body: t,
              defaultOpen: true,
            },
          ],
        }
      }
    }
  }

  switch (card.kind) {
    case 'flash':
      return masterclassFlash(card)
    case 'mc':
      return masterclassMc(card)
    case 'subnet':
      return masterclassSubnet(card)
    case 'radix':
      return masterclassRadix(card)
    case 'gap':
      return masterclassGap(card)
    case 'free':
      return masterclassFree(card)
    case 'order':
      return masterclassOrder(card)
    case 'match':
      return masterclassMatch(card)
    default:
      return null
  }
}

function masterclassFlash(card) {
  const topic = topicPhrase(card.pathLabel)
  const q = String(card.front || '').trim()
  const a = String(card.back || '').trim()
  const compare = isCompareQuestion(q)
  const definition = isWasIstQuestion(q)

  const blocks = [
    {
      id: 'kern',
      title: 'Kernantwort (Prüfungstauglich)',
      body: `**${a}**\n\nDas ist die komprimierte Form, die du im Kopf haben willst – nicht jedes Wort muss identisch sein, aber **Fachbegriffe und die Logik** sollten stimmen.`,
      defaultOpen: true,
    },
    {
      id: 'einordnung',
      title: 'Einordnung im Stoff',
      body: definition
        ? `Bei „Was ist …?“ will die IHK meist eine **präzise Definition** plus die **Rolle im Kontext**. Du stehst in ${topic}: dort werden Grundlagen so abgefragt, dass man sie von ähnlichen Begriffen **abgrenzen** kann.`
        : compare
          ? `Vergleichsfragen testen **Abgrenzung**. Nicht nur beide Begriffe nennen – sondern **einen klaren Unterschied** (Zeitpunkt, Zweck, Richtung, Ebene …). ${topic} bündelt genau solche Paare.`
          : `Die Frage zielt auf **tragfähiges Verständnis**, nicht auf Storytelling. In ${topic} hilft es, die Antwort mit **1–2 Beispielen aus dem Alltag** zu verknüpfen – dann bleibt sie hängen.`,
      defaultOpen: false,
    },
    {
      id: 'vorgehen',
      title: 'So beantwortest du es in der Prüfung',
      body: compare
        ? `**Schema:** (1) Kurz definieren, worum es bei **A** und **B** geht.\n\n(2) **Ein** zentrales Unterscheidungsmerkmal nennen – am besten das, das in der Vorlesung/IM immer betont wurde.\n\n(3) Optional: **Beispiel** oder **Zeitpunkt** (z. B. „vor der Ausführung“ vs. „während …“).`
        : `**Schema:** (1) **Definition** in einem Satz.\n\n(2) **Warum wichtig?** (Ein Satz: Kontext, Problem, Nutzen.)\n\n(3) Wenn Zeit: **Grenze** zu einem ähnlichen Begriff oder typisches **Beispiel**.`,
      defaultOpen: false,
    },
    {
      id: 'stolper',
      title: 'Typische Stolperfallen',
      body:
        'Zu **oberflächlich** antworten („ist ein Tool“) ohne zu sagen, **was** es tut und **wofür**.\n\n**Verwechslungen** mit Nachbarbegriffen – gerade bei ähnlichen Namen lohnt sich eine **bewusste Gegenüberstellung** beim Lernen.\n\nZu **weit ausholen**: Lieber **strukturiert und knapp**; Prüferinnen signalisieren oft nach, wenn du den Kern schon getroffen hast.',
      defaultOpen: false,
    },
    {
      id: 'merksatz',
      title: 'Merksatz',
      body: `**${a.match(/^[^.!?]+[.!?]?/)?.[0]?.trim() || a}**\n\nWiederhole das morgen laut in **eigenen Worten** – wenn du es jemandem ohne Fachjargon erklären kannst, hast du’s verstanden.`,
      defaultOpen: false,
    },
  ]

  return {
    eyebrow: 'Tiefenblick',
    title: 'Verstehen statt auswendig',
    blocks,
    footnote:
      'Weltklasse-Niveau heißt: du kannst die Antwort **begründen und abgrenzen** – nicht nur wiedergeben.',
  }
}

/** Kurzfassung MC-Vorgehen – erscheint als zusammenhängender Überblick unter den Blöcken */
function mcOverviewFootnote() {
  return (
    '**Überblick:** Die Frage kurz in **eigenen Worten** fassen, damit klar ist, was wirklich abgefragt wird. ' +
    'Dann **offensichtlich falsche** oder **themenfremde** Antworten streichen. ' +
    'Bei den übrigen **Definition** und **typischen Einsatzfall** der Begriffe gegenchecken – so findest du die richtige Option oft ohne Raten.\n\n' +
    'In der Prüfung zählt **sicheres Ausschließen** genauso wie reines Auswendiglernen.'
  )
}

/** Musterlösung inkl. Optionsliste (ein Spoiler) für Multiple Choice */
function buildMcSolutionBlock(card) {
  const topic = topicPhrase(card.pathLabel)
  const correct = card.options?.[card.correctIndex]
  const letter = String.fromCharCode(65 + (card.correctIndex ?? 0))
  const opts = (card.options || []).map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join('\n')
  return {
    id: 'loesung',
    title: 'Optionen & Musterlösung (Spoiler)',
    body:
      `**Alle Antwortmöglichkeiten**\n\n${opts}\n\n**Richtig ist ${letter})** ${correct}\n\n` +
      `**Warum:** Die Option passt am besten zur **Fachdefinition** und zum **üblichen Sprachgebrauch** in ${topic}. ` +
      `Die anderen sind typische **Distraktoren**.\n\n` +
      `**Merke:** Ein Satz in **eigenen Worten**, warum die richtige Option stimmt, festigt das Muster fürs nächste Mal.`,
    spoiler: true,
    defaultOpen: false,
  }
}

function masterclassMc(card) {
  return {
    eyebrow: 'Tiefenblick',
    title: 'Multiple Choice – sicher punkten',
    blocks: [buildMcSolutionBlock(card)],
    footnote: mcOverviewFootnote(),
  }
}

function taskLabelDe(task) {
  const map = {
    network: 'Netzwerkadresse (Netz-ID)',
    broadcast: 'Broadcast-Adresse',
    first_host: 'erste nutzbare Host-Adresse',
    last_host: 'letzte nutzbare Host-Adresse',
    num_hosts: 'Anzahl nutzbarer Hosts',
  }
  return map[task] || String(task)
}

function masterclassSubnet(card) {
  const ip = card.ip
  const p = card.prefix
  const task = taskLabelDe(card.task)
  const ans = String(card.expectedAnswer ?? '')

  return {
    eyebrow: 'Tiefenblick',
    title: 'Subnetting – wirklich verstehen',
    blocks: [
      {
        id: 'rahmen',
        title: 'Was die Aufgabe von dir will',
        body: `Du arbeitest mit **${ip}/${p}**. Die Zahl **${p}** ist die **Präfixlänge**: So viele **führende Bits** gehören fest zum **Netzanteil**; der Rest beschreibt **Hosts** im Subnetz.\n\nGesucht ist **${task}** – also eine konkrete Adresse oder eine **Anzahl**, abgeleitet aus dieser Aufteilung.`,
        defaultOpen: true,
      },
      {
        id: 'weg',
        title: 'Denkweg (ohne Zauberei)',
        body:
          '**1)** Schreibe die ersten Oktette binär (oder nutze eine Tabelle), bis du die Grenze zwischen Netz und Host siehst.\n\n**2)** **Netz-ID:** Host-Bits auf **0** setzen (außer bei /31-/32-Sonderfällen, die in Grundlagenfragen selten sind).\n\n**3)** **Broadcast:** Host-Bits auf **1**.\n\n**4)** **Erster Host** = Netz-ID + 1, **letzter Host** = Broadcast − 1 (klassisch).\n\n**5)** **Anzahl Hosts** = 2^(Hostbits) − 2 bei „klassischem“ Subnetz (oder minus Sonderfälle je nach Aufgabenstellung).',
        defaultOpen: false,
      },
      {
        id: 'ergebnis',
        title: 'Musterergebnis',
        body: `**${ans}**\n\nRechne es **einmal handschriftlich** nach – wenn die **Bitgrenze** sitzt, wiederholen sich die Muster bei fast allen Prüfungsaufgaben.`,
        spoiler: true,
        defaultOpen: false,
      },
    ],
    footnote: 'Subnetting in der IHK: **Routine** schlägt Geschwindigkeit – saubere Struktur auf dem Papier spart Punkte.',
  }
}

function masterclassRadix(card) {
  if (card.mode === 'bin_to_dec') {
    const b = card.binary
    const dec = card.expectedAnswer
    return {
      eyebrow: 'Tiefenblick',
      title: 'Binär ↔ Dezimal',
      blocks: [
        {
          id: 'bindec',
          title: 'Binär → Dezimal',
          body: `Die Zahl **${b}** liest du **von rechts**: Stelle 0 = 2⁰, Stelle 1 = 2¹, usw. Jede **1** addiert ihren Stellenwert, jede **0** nichts.\n\nSo entsteht der **Dezimalwert** – bei 8 Stellen kennst du **255** und **256** als wiederkehrende Grenzen auswendig.`,
          defaultOpen: true,
        },
        {
          id: 'erg',
          title: 'Ergebnis',
          body: `**${dec}** (dezimal)`,
          spoiler: true,
          defaultOpen: false,
        },
      ],
      footnote: 'Kontrolle: kurz **zurückwandeln** – wenn es passt, sitzt das Verständnis.',
    }
  }
  const d = card.decimal
  const bin = String(card.expectedAnswer ?? '')
  return {
    eyebrow: 'Tiefenblick',
    title: 'Binär ↔ Dezimal',
    blocks: [
      {
        id: 'decbin',
        title: 'Dezimal → Binär',
        body: `Für **${d}**: wiederholt **durch 2 teilen**, **Reste notieren** (0/1), bis der Quotient **0** ist. Die Binärzahl liest du die Reste **von unten nach oben**.\n\nAlternativ: **Potenzen abziehen** (128, 64, …) – was für dich schneller ist.`,
        defaultOpen: true,
      },
      {
        id: 'erg',
        title: 'Ergebnis',
        body: `**${bin}**`,
        spoiler: true,
        defaultOpen: false,
      },
    ],
    footnote: 'In der Prüfung: **Saubere Nebenrechnung** – ein kleiner Rechenfehler kostet die ganze Teilaufgabe.',
  }
}

function masterclassGap(card) {
  const filled = String(card.template || '').replace(/___+/g, ' … ')
  const answers = (card.answers || []).join(' · ')
  return {
    eyebrow: 'Tiefenblick',
    title: 'Lückentext',
    blocks: [
      {
        id: 'sinn',
        title: 'Sinn erschließen',
        body: `Lies den Satz **ohne** Lücken laut – oft riegelt sich der fehlende Begriff von selbst auf, wenn du **Grammatik** (Nomen vs. Verb) und **Fachlogik** prüfst.\n\nKontext: ${topicPhrase(card.pathLabel)}.`,
        defaultOpen: true,
      },
      {
        id: 'voll',
        title: 'Vollständiger Satz & Lösungen',
        body: `**Mit Lücken markiert:** „${filled}“\n\n**Erwartete Begriffe:** ${answers}\n\nAchte auf **exakte Fachbegriffe** – Synonyme sind nur dann ok, wenn die Aufgabe das explizit zulässt.`,
        spoiler: true,
        defaultOpen: false,
      },
    ],
    footnote: 'Lückentexte trainieren **aktives Wortschatz-Recall** – wichtig für mündliche und schriftliche Prüfungen.',
  }
}

function masterclassFree(card) {
  const ok = (card.acceptedAnswers || []).join(' · ')
  return {
    eyebrow: 'Tiefenblick',
    title: 'Freitext',
    blocks: [
      {
        id: 'kern',
        title: 'Was bewertet wird',
        body: `**Frage:** „${card.question}“\n\nEs zählt **inhaltliche Übereinstimmung** mit den **Kernbegriffen** der Musterlösung – nicht Wortlaut oder Kommasetzung.\n\nStruktur: **Definition → Kurzbegründung oder Beispiel** wirkt oft überzeugender als ein einziger Satz.`,
        defaultOpen: true,
      },
      {
        id: 'muster',
        title: 'Musterbegriffe / Antworten',
        body: ok || 'Siehe Lehrmaterial zu dieser Frage – formuliere parallel dazu.',
        spoiler: true,
        defaultOpen: false,
      },
    ],
    footnote: 'Tipp: Antwort **laut vortragen** – was klinglich holprig ist, fehlt oft inhaltlich noch.',
  }
}

function masterclassOrder(card) {
  const seq = (card.items || []).join(' → ')
  return {
    eyebrow: 'Tiefenblick',
    title: 'Reihenfolge & Abläufe',
    blocks: [
      {
        id: 'logik',
        title: 'Logik vor Auswendiglernen',
        body: 'Überlege **Ursache → Wirkung**, **Voraussetzung → Nutzung**, **Planung → Ausführung**. Prozesse in der IT folgen oft **festen Phasen** – die Prüfung prüft, ob du die **Kette** verstanden hast.',
        defaultOpen: true,
      },
      {
        id: 'ziel',
        title: 'Zielsequenz',
        body: seq,
        spoiler: true,
        defaultOpen: false,
      },
    ],
    footnote: 'Eselsbrücken bauen: **Warum** darf Schritt B nicht vor A kommen?',
  }
}

function masterclassMatch(card) {
  const lines = (card.pairs || []).map((p) => `• **${p.left}** → ${p.right}`).join('\n')
  return {
    eyebrow: 'Tiefenblick',
    title: 'Zuordnungen',
    blocks: [
      {
        id: 'vorgehen',
        title: 'Systematisch zuordnen',
        body: `Geh die **linke Spalte** der Reihe nach durch: Was ist **Definition**, was **Beispiel**, was **Zuständigkeit**?\n\nOrdne **sichere Treffer** zuerst – dann werden die restlichen Paare einfacher.\n\nThema: ${topicPhrase(card.pathLabel)}.`,
        defaultOpen: true,
      },
      {
        id: 'map',
        title: 'Musterzuordnung',
        body: lines,
        spoiler: true,
        defaultOpen: false,
      },
    ],
    footnote: 'Eine **Fachbegriff-Verwechslung** kippt oft zwei Zuordnungen – langsam arbeiten lohnt sich.',
  }
}
