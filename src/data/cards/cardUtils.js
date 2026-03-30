/** Gemeinsame Quest/Deck-ID für alle Standard-Karten */
export const DECK_ID = 'quest-ihk-master-bank'

/** Optionales letztes Argument: z. B. { masterclass: '…' } für Tiefenblick-Texte */
export function flash(id, pathLabel, front, back, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'flash', pathLabel, front, back, ...extra }
}

export function mc(id, pathLabel, question, options, correctIndex, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'mc', pathLabel, question, options, correctIndex, ...extra }
}

export function subnet(id, pathLabel, ip, prefix, task, expectedAnswer, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'subnet', pathLabel, ip, prefix, task, expectedAnswer, ...extra }
}

export function radixBinDec(id, pathLabel, binary, expectedAnswer, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'radix', pathLabel, mode: 'bin_to_dec', binary, expectedAnswer, ...extra }
}

export function radixDecBin(id, pathLabel, decimal, expectedAnswer, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'radix', pathLabel, mode: 'dec_to_bin', decimal, expectedAnswer, ...extra }
}

/** Lückentext: `template` mit `___` pro Lücke; `answers[i]` zur i-ten Lücke */
export function gap(id, pathLabel, template, answers, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'gap', pathLabel, template, answers, ...extra }
}

/** Freitext: exakter Treffer nach Normalisierung mit einem Eintrag in `acceptedAnswers` */
export function free(id, pathLabel, question, acceptedAnswers, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'free', pathLabel, question, acceptedAnswers, ...extra }
}

/** Reihenfolge: `items` ist die korrekte Sequenz (UI mischt) */
export function order(id, pathLabel, items, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'order', pathLabel, items, ...extra }
}

/** Zuordnung: Zeilen = `pairs[].left`, wählbare Antworten = `pairs[].right` */
export function match(id, pathLabel, pairs, extra = {}) {
  return { id, deckId: DECK_ID, kind: 'match', pathLabel, pairs, ...extra }
}
