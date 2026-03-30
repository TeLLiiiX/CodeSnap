function id() {
  return Math.random().toString(36).slice(2, 12)
}

const MAX_CSV_BYTES = 6 * 1024 * 1024
const MAX_CELL_LEN = 12000

/** Verhindert riskante Schlüssel / Prototyp-Namen als Quest-IDs */
function sanitizeQuestId(questId) {
  let s = ''
  for (const ch of String(questId ?? 'import')) {
    const c = ch.charCodeAt(0)
    if (c >= 32 && c !== 127) s += ch
  }
  s = s.trim()
  if (s.length > 80) s = s.slice(0, 80)
  if (/^(?:__proto__|constructor|prototype)$/i.test(s)) return 'import'
  return s || 'import'
}

/** Zellen begrenzen, Nullbytes entfernen, typische XSS-Muster entschärfen (Inhalt bleibt Lern-Text) */
function sanitizeCell(v) {
  let s = String(v ?? '').replace(/\0/g, '')
  if (s.length > MAX_CELL_LEN) s = s.slice(0, MAX_CELL_LEN)
  s = s.replace(/<script\b[\s\S]*?>[\s\S]*?<\/script>/gi, '')
  s = s.replace(/\bon\w+\s*=/gi, 'data-blocked=')
  return s.trim()
}

function detectDelimiter(firstLine) {
  const comma = (firstLine.match(/,/g) || []).length
  const semicolon = (firstLine.match(/;/g) || []).length
  return semicolon > comma ? ';' : ','
}

function parseCsvRows(text, delimiter) {
  const rows = []
  const raw = text.replace(/^\uFEFF/, '').trim()
  let i = 0
  let row = []
  let cell = ''
  let inQuotes = false

  while (i < raw.length) {
    const c = raw[i]
    if (inQuotes) {
      if (c === '"') {
        if (raw[i + 1] === '"') {
          cell += '"'
          i += 2
          continue
        }
        inQuotes = false
        i++
        continue
      }
      cell += c
      i++
      continue
    }
    if (c === '"') {
      inQuotes = true
      i++
      continue
    }
    if (c === delimiter) {
      row.push(cell.trim())
      cell = ''
      i++
      continue
    }
    if (c === '\r') {
      i++
      continue
    }
    if (c === '\n') {
      row.push(cell.trim())
      cell = ''
      if (row.some((x) => x.length > 0)) rows.push(row)
      row = []
      i++
      continue
    }
    cell += c
    i++
  }
  if (cell || row.length > 0) {
    row.push(cell.trim())
    if (row.some((x) => x.length > 0)) rows.push(row)
  }
  return rows
}

function norm(s) {
  return (s ?? '').trim().toLowerCase()
}

function colIndex(headers, ...names) {
  const set = new Set(names.map(norm))
  for (let i = 0; i < headers.length; i++) {
    if (set.has(norm(headers[i]))) return i
  }
  return -1
}

function parseFlash(rows, headers, questId) {
  const front = colIndex(headers, 'front', 'vorderseite', 'frage')
  const back = colIndex(headers, 'back', 'rückseite', 'rueckseite', 'antwort')
  const path = colIndex(headers, 'path', 'pathlabel', 'thema')
  if (front < 0 || back < 0) return null
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    const f = sanitizeCell(row[front])
    const b = sanitizeCell(row[back])
    if (!f || !b) continue
    const p = path >= 0 ? sanitizeCell(row[path]) : undefined
    cards.push({
      id: id(),
      kind: 'flash',
      deckId: questId,
      front: f,
      back: b,
      pathLabel: p || undefined,
    })
  }
  return cards
}

function parseMc(rows, headers, questId) {
  const question = colIndex(headers, 'question', 'frage', 'mc_question')
  const correct = colIndex(headers, 'correct', 'correctindex', 'richtig', 'richtige')
  const path = colIndex(headers, 'path', 'pathlabel')
  const optCols = []
  for (const n of ['option1', 'option2', 'option3', 'option4', 'option5', 'option6']) {
    const i = colIndex(headers, n, `a${n.replace('option', '')}`)
    if (i >= 0) optCols.push(i)
  }
  if (question < 0 || correct < 0 || optCols.length < 2) return null
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    const q = sanitizeCell(row[question])
    if (!q) continue
    const options = optCols.map((i) => sanitizeCell(row[i])).filter(Boolean)
    if (options.length < 2) continue
    let correctVal = parseInt(sanitizeCell(row[correct]), 10)
    if (!Number.isFinite(correctVal)) continue
    if (correctVal >= 1 && correctVal <= options.length) correctVal -= 1
    else if (correctVal < 0 || correctVal >= options.length) continue
    const pathLabel = path >= 0 ? (row[path] ?? '').trim() : undefined
    cards.push({
      id: id(),
      kind: 'mc',
      deckId: questId,
      question: q,
      options,
      correctIndex: correctVal,
      pathLabel: pathLabel || undefined,
    })
  }
  return cards
}

function computeSubnetAnswer(ip, prefix, task) {
  const parts = ip.split('.').map((x) => parseInt(x, 10))
  if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255)) return null
  const p = Math.max(8, Math.min(30, prefix))
  const mask = 0xffffffff << (32 - p)
  const ipNum = (parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]
  const network = ipNum & mask
  const broadcast = network | (~mask >>> 0)
  if (task === 'network') {
    return [network >>> 24, (network >> 16) & 255, (network >> 8) & 255, network & 255].join('.')
  }
  if (task === 'broadcast') {
    return [broadcast >>> 24, (broadcast >> 16) & 255, (broadcast >> 8) & 255, broadcast & 255].join('.')
  }
  const first = network + 1
  const last = broadcast - 1
  if (task === 'first_host') {
    return [first >>> 24, (first >> 16) & 255, (first >> 8) & 255, first & 255].join('.')
  }
  if (task === 'last_host') {
    return [last >>> 24, (last >> 16) & 255, (last >> 8) & 255, last & 255].join('.')
  }
  if (task === 'num_hosts') {
    const n = Math.max(0, (broadcast - network - 1) >>> 0)
    return String(n)
  }
  return null
}

function parseSubnet(rows, headers, questId) {
  const ipCol = colIndex(headers, 'ip', 'ipv4', 'host')
  const prefixCol = colIndex(headers, 'prefix', 'cidr', 'präfix')
  const taskCol = colIndex(headers, 'task', 'aufgabe', 'typ')
  const path = colIndex(headers, 'path', 'pathlabel')
  if (ipCol < 0 || prefixCol < 0 || taskCol < 0) return null
  const validTasks = ['network', 'broadcast', 'first_host', 'last_host', 'num_hosts']
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    const ip = sanitizeCell(row[ipCol])
    const prefix = parseInt(sanitizeCell(row[prefixCol]), 10)
    let task = sanitizeCell(row[taskCol]).toLowerCase().replace(/-/g, '_')
    if (!ip || !Number.isFinite(prefix) || prefix < 8 || prefix > 30) continue
    if (!validTasks.includes(task)) continue
    const expectedAnswer = computeSubnetAnswer(ip, prefix, task)
    if (!expectedAnswer) continue
    const pathLabel = path >= 0 ? sanitizeCell(row[path]) : undefined
    cards.push({
      id: id(),
      kind: 'subnet',
      deckId: questId,
      ip,
      prefix,
      task,
      pathLabel: pathLabel || undefined,
      expectedAnswer,
    })
  }
  return cards
}

function binToDec(bin) {
  const s = bin.replace(/\s/g, '')
  if (!/^[01]+$/.test(s)) return null
  return parseInt(s, 2)
}

function decToBin(dec) {
  const n = parseInt(dec, 10)
  if (isNaN(n) || n < 0 || n > 255) return null
  return n.toString(2)
}

function parseRadix(rows, headers, questId) {
  const modeCol = colIndex(headers, 'mode', 'typ', 'art')
  const binCol = colIndex(headers, 'binary', 'bin', 'bitfolge')
  const decCol = colIndex(headers, 'decimal', 'dec', 'dezimal')
  const path = colIndex(headers, 'path', 'pathlabel')
  if (modeCol < 0) return null
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    let mode = sanitizeCell(row[modeCol]).toLowerCase().replace(/-/g, '_')
    if (mode === 'bin2dec' || mode === 'b2d') mode = 'bin_to_dec'
    if (mode === 'dec2bin' || mode === 'd2b') mode = 'dec_to_bin'
    if (mode === 'bin_to_dec' && binCol >= 0) {
      const binary = sanitizeCell(row[binCol])
      const expectedAnswer = binToDec(binary)
      if (expectedAnswer === null) continue
      const pathLabel = path >= 0 ? sanitizeCell(row[path]) : undefined
      cards.push({
        id: id(),
        kind: 'radix',
        deckId: questId,
        mode: 'bin_to_dec',
        binary,
        pathLabel: pathLabel || undefined,
        expectedAnswer,
      })
    } else if (mode === 'dec_to_bin' && decCol >= 0) {
      const decimal = (row[decCol] ?? '').trim()
      const expectedAnswer = decToBin(decimal)
      if (!expectedAnswer) continue
      const pathLabel = path >= 0 ? sanitizeCell(row[path]) : undefined
      cards.push({
        id: id(),
        kind: 'radix',
        deckId: questId,
        mode: 'dec_to_bin',
        decimal: parseInt(decimal, 10),
        pathLabel: pathLabel || undefined,
        expectedAnswer,
      })
    }
  }
  return cards
}

function parseGap(rows, headers, questId) {
  const template = colIndex(headers, 'template', 'lückentext', 'lueckentext', 'satz')
  const answers = colIndex(headers, 'answers', 'antworten', 'lösungen')
  const path = colIndex(headers, 'path', 'pathlabel')
  if (template < 0 || answers < 0) return null
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    const t = (row[template] ?? '').trim()
    const a = (row[answers] ?? '').split('|').map((x) => x.trim()).filter(Boolean)
    if (!t || !t.includes('___') || a.length === 0) continue
    const pathLabel = path >= 0 ? sanitizeCell(row[path]) : undefined
    cards.push({
      id: id(),
      kind: 'gap',
      deckId: questId,
      template: t,
      answers: a,
      pathLabel: pathLabel || undefined,
    })
  }
  return cards
}

function parseFree(rows, headers, questId) {
  const question = colIndex(headers, 'question', 'frage')
  const accepted = colIndex(headers, 'accepted', 'musterlösung', 'musterloesung')
  const path = colIndex(headers, 'path', 'pathlabel')
  if (question < 0 || accepted < 0) return null
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    const q = (row[question] ?? '').trim()
    const acc = (row[accepted] ?? '').split(/[\n|]/).map((x) => x.trim()).filter(Boolean)
    if (!q || acc.length === 0) continue
    const pathLabel = path >= 0 ? sanitizeCell(row[path]) : undefined
    cards.push({
      id: id(),
      kind: 'free',
      deckId: questId,
      question: q,
      acceptedAnswers: acc,
      pathLabel: pathLabel || undefined,
    })
  }
  return cards
}

function parseMatch(rows, headers, questId) {
  const pairsCol = colIndex(headers, 'pairs', 'zuordnung', 'match', 'paare')
  const path = colIndex(headers, 'path', 'pathlabel')
  if (pairsCol < 0) return null
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    const raw = sanitizeCell(row[pairsCol])
    if (!raw) continue
    const segments = raw.split(';').map((s) => s.trim()).filter(Boolean)
    const pairs = []
    for (const seg of segments) {
      const pipe = seg.indexOf('|')
      if (pipe < 0) continue
      const left = sanitizeCell(seg.slice(0, pipe))
      const right = sanitizeCell(seg.slice(pipe + 1))
      if (!left || !right) continue
      pairs.push({ left, right })
    }
    if (pairs.length < 2) continue
    const pathLabel = path >= 0 ? (row[path] ?? '').trim() : undefined
    cards.push({
      id: id(),
      kind: 'match',
      deckId: questId,
      pairs,
      pathLabel: pathLabel || undefined,
    })
  }
  return cards.length ? cards : null
}

function parseOrder(rows, headers, questId) {
  const itemsCol = colIndex(headers, 'order_items', 'items', 'reihenfolge', 'schritte')
  const path = colIndex(headers, 'path', 'pathlabel')
  if (itemsCol < 0) return null
  const cards = []
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r]
    const raw = sanitizeCell(row[itemsCol])
    if (!raw) continue
    const items = raw.split('|').map((s) => s.trim()).filter(Boolean)
    if (items.length < 2) continue
    const pathLabel = path >= 0 ? sanitizeCell(row[path]) : undefined
    cards.push({
      id: id(),
      kind: 'order',
      deckId: questId,
      items,
      pathLabel: pathLabel || undefined,
    })
  }
  return cards.length ? cards : null
}

export function parseQuestCsv(text, questIdRaw) {
  const questId = sanitizeQuestId(questIdRaw)
  if (!text || typeof text !== 'string' || !text.trim()) return { ok: false, error: 'Datei ist leer.', cards: [] }
  if (text.length > MAX_CSV_BYTES) {
    return { ok: false, error: 'Datei zu groß (max. ca. 6 MB).', cards: [] }
  }
  const firstLine = text.split(/\r?\n/)[0] || ''
  const delimiter = detectDelimiter(firstLine)
  const rows = parseCsvRows(text, delimiter)
  if (rows.length < 2) return { ok: false, error: 'Mindestens eine Kopfzeile und eine Datenzeile erforderlich.', cards: [] }
  const headers = rows[0]

  const parsers = [
    () => parseFlash(rows, headers, questId),
    () => parseMc(rows, headers, questId),
    () => parseSubnet(rows, headers, questId),
    () => parseRadix(rows, headers, questId),
    () => parseGap(rows, headers, questId),
    () => parseFree(rows, headers, questId),
    () => parseMatch(rows, headers, questId),
    () => parseOrder(rows, headers, questId),
  ]

  for (const fn of parsers) {
    const cards = fn()
    if (cards && cards.length > 0) {
      return { ok: true, cards, delimiter }
    }
  }

  const dataRows = rows.slice(1)
  const twoCol = dataRows.filter((r) => sanitizeCell(r[0]) && sanitizeCell(r[1]))
  if (twoCol.length >= 1) {
    const flashCards = twoCol.map((r) => ({
      id: id(),
      kind: 'flash',
      deckId: questId,
      front: sanitizeCell(r[0]),
      back: sanitizeCell(r[1]),
      pathLabel: sanitizeCell(r[2]) || undefined,
    }))
    if (flashCards.length > 0) return { ok: true, cards: flashCards, delimiter }
  }

  return {
    ok: false,
    error:
      'Kein unterstützter Kartentyp erkannt. Erwartete Spalten: front/back, question+option1…+correct, ip+prefix+task, mode+binary/decimal, template+answers, question+accepted, pairs (links|rechts;…), order_items (a|b|c).',
    cards: [],
  }
}
