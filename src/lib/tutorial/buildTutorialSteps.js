/**
 * Baut freundliche Schritt-für-Schritt-Tutorial-Texte pro Kartentyp (Deutsch).
 * Optional: card.tutorialSteps als String[] überschreibt die Auto-Logik.
 */

function taskLabelDe(task) {
  const map = {
    network: 'die Netzwerkadresse (Netz-ID)',
    broadcast: 'die Broadcast-Adresse',
    first_host: 'die Adresse des ersten Hosts',
    last_host: 'die Adresse des letzten Hosts',
    num_hosts: 'die Anzahl der nutzbaren Hosts',
  }
  return map[task] || 'die gesuchte Größe'
}

export function buildTutorialSteps(card) {
  if (!card) return { title: 'Hilfe', steps: ['Keine Karte geladen.'] }

  if (Array.isArray(card.tutorialSteps) && card.tutorialSteps.length > 0) {
    return {
      title: card.tutorialTitle || 'Schritt für Schritt',
      steps: card.tutorialSteps.map(String),
      footnote: card.tutorialFootnote || null,
    }
  }

  if (card.kind === 'flash') {
    return {
      title: 'So gehst du vor',
      steps: [
        'Du hast gesagt, du hattest die Antwort nicht parat – das ist völlig okay. Wir gehen es gemeinsam durch.',
        `**Die Frage war:** „${card.front}“\n\nNimm dir einen Moment und formuliere für dich selbst, worum es geht (ein Satz reicht).`,
        `**Die Antwort lautet:** „${card.back}“\n\nLies sie langsam und markiere dir 1–2 Wörter, die du dir merken willst.`,
        'Merksatz: Wenn du die Karte wieder siehst, denk zuerst an die Frage – dann erst an die Antwort. So festigt sich das im Kopf.',
      ],
      footnote: 'Tipp: Diese Karte kannst du in der Quest Forge duplizieren oder in eine eigene Sammlung packen.',
    }
  }

  if (card.kind === 'mc') {
    const correct = card.options?.[card.correctIndex] ?? '?'
    const opts = (card.options || []).map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`).join('\n')
    return {
      title: 'Multiple Choice – gemeinsam lösen',
      steps: [
        'Kein Problem – bei Multiple Choice überfordert einen oft eine einzige Formulierung. Wir zerlegen die Aufgabe.',
        `**Schritt 1 – Frage verstehen**\n\n„${card.question}“\n\nFrage dich: Suche ich eine Zahl, ein Konzept oder ein Standard-Verhalten?`,
        `**Schritt 2 – Optionen sichten**\n\n${opts}\n\nStreiche mental alles, was sich offensichtlich widerspricht oder thematisch nicht passt.`,
        `**Schritt 3 – zur richtigen Antwort**\n\nRichtig ist: **${correct}**\n\nMerke: In der Prüfung zählt das sichere Ausschließen genauso wie das Wissen.`,
      ],
      footnote: null,
    }
  }

  if (card.kind === 'subnet') {
    const tl = taskLabelDe(card.task)
    const ip = card.ip
    const p = card.prefix
    const ans = String(card.expectedAnswer ?? '')
    return {
      title: 'Subnetting – Schritt für Schritt',
      steps: [
        `Du rechnest mit **${ip}/${p}**. Die Zahl nach dem Schrägstrich ist die **Präfixlänge**: Sie sagt, wie viele Bits fest zum Netz gehören.`,
        `Gesucht war **${tl}**. Kurz: Bei einem typischen /24-Netz liegen die Hosts oft im letzten Oktett (0–255); Broadcast endet oft auf .255, Netz-ID auf .0 – Ausnahmen gibt es bei anderen Präfixen.`,
        `Rechne in Ruhe auf Papier oder mit einem Subnet-Rechner, bis du **${ans}** nachvollziehen kannst. Wichtig ist das Prinzip, nicht die Geschwindigkeit.`,
        `**Ergebnis:** **${ans}**\n\nWenn du möchtest, schreib dir die Aufgabe nochmal selbst in eigenen Worten auf – das ist eine der stärksten Lernmethoden.`,
      ],
      footnote: null,
    }
  }

  if (card.kind === 'gap') {
    const filled = (card.answers || []).join(' · ')
    return {
      title: 'Lückentext',
      steps: [
        `Lies den Satz mit **___** als Platzhalter und überlege, was inhaltlich fehlt.`,
        `**Vollständig mit Lösungen:** „${String(card.template || '').replace(/___/g, ' … ')}“\n\n**Passende Begriffe:** ${filled}`,
        'Merke dir die Begriffe als Einheit mit dem Satz – so erkennst du sie in der Prüfung wieder.',
      ],
      footnote: null,
    }
  }

  if (card.kind === 'free') {
    const ok = (card.acceptedAnswers || []).join(' · ')
    return {
      title: 'Freitext',
      steps: [
        `**Frage:** „${card.question}“\n\nFormuliere in eigenen Worten; inhaltliche Übereinstimmung zählt, nicht jedes Komma.`,
        `**Als richtig gewertet wäre z. B.:** ${ok}`,
        'Vergleiche: Welche Schlüsselbegriffe musst du beim nächsten Mal unbedingt erwähnen?',
      ],
      footnote: null,
    }
  }

  if (card.kind === 'order') {
    const seq = (card.items || []).join(' → ')
    return {
      title: 'Reihenfolge',
      steps: [
        'Überlege, welcher Schritt logisch oder zeitlich vor dem nächsten kommen muss (Ursache vor Wirkung, Setup vor Nutzung …).',
        `**Ziel-Reihenfolge:** ${seq}`,
        'Nimm dir eine Eselsbrücke: Warum muss genau diese Reihenfolge gelten?',
      ],
      footnote: null,
    }
  }

  if (card.kind === 'match') {
    const lines = (card.pairs || []).map((p) => `• **${p.left}** → ${p.right}`).join('\n')
    return {
      title: 'Zuordnung',
      steps: [
        'Arbeite die linke Spalte der Reihe nach: Was passt definitionsgemäß oder typischerweise zusammen?',
        `**Musterlösung:**\n\n${lines}`,
        'Achte in der Prüfung auf Fachbegriffe – oft unterscheidet ein einziges Wort richtig von falsch.',
      ],
      footnote: null,
    }
  }

  if (card.kind === 'radix') {
    if (card.mode === 'bin_to_dec') {
      const b = card.binary
      const dec = card.expectedAnswer
      return {
        title: 'Binär → Dezimal',
        steps: [
          'Binärzahlen liest man von **rechts nach links**: Die rechte Stelle ist 2⁰, dann 2¹, 2², …',
          `Bei **${b}** gehst du jede Stelle durch: Wo eine **1** steht, addierst du den Stellenwert; wo **0** steht, nichts.`,
          `Addiere alle Stellenwerte – du erhältst **${dec}** im Dezimalsystem.\n\nTipp: 11111111 (8 Einsen) ist oft **255** (ein Byte voll).`,
        ],
        footnote: null,
      }
    }
    const d = card.decimal
    const bin = String(card.expectedAnswer ?? '')
    return {
      title: 'Dezimal → Binär',
      steps: [
        'Klassische Methode: **Zahl wiederholt durch 2 teilen** und die **Reste** (0 oder 1) von unten nach oben lesen – das ist deine Binärzahl.',
        `Für **${d}** notierst du die Reste jeder Division, bis du bei 0 angekommen bist.`,
        `**Ergebnis:** **${bin}**\n\nKontrolle: Wandle testweise zurück in Dezimal – dann merkst du sofort, ob es stimmt.`,
      ],
      footnote: null,
    }
  }

  return {
    title: 'Hilfe',
    steps: ['Für diesen Kartentyp gibt es noch kein festes Tutorial – lies die Musterlösung und die Lernmaterialien dazu.'],
    footnote: null,
  }
}
