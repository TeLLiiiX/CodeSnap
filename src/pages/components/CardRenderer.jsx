import React, { useEffect, useMemo, useRef, useState } from 'react'
import { CardMasterclass } from '../../components/CardMasterclass.jsx'
import { LabQuizShowFlash } from '../../components/lab/LabQuizShowFlash.jsx'
import { LabQuizShowMc } from '../../components/lab/LabQuizShowMc.jsx'
import { buildMcOptionPermutation, permuteMcOptions } from '../../lib/study/shuffleMcDisplay.js'

function shufflePermutation(n) {
  const a = Array.from({ length: n }, (_, i) => i)
  for (let pass = 0; pass < 3; pass++) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
  }
  if (n > 1 && a.every((v, i) => v === i)) {
    ;[a[0], a[1]] = [a[1], a[0]]
  }
  return a
}

function FlashCard({
  card,
  onReveal,
  onAnswer,
  onFlashSelfAssess,
  revealed,
  examMode,
  quizShowPresentation,
  speechEnabled,
  reducedMotion,
}) {
  const handleReveal = () => {
    if (revealed) return
    onReveal?.()
  }

  if (quizShowPresentation && examMode) {
    return (
      <LabQuizShowFlash
        card={card}
        revealed={revealed}
        onReveal={onReveal}
        onAnswer={onAnswer}
        speechEnabled={speechEnabled}
        reducedMotion={reducedMotion}
        examMode={examMode}
      />
    )
  }

  return (
    <div
      className="study-card study-card--flash"
      onClick={() => !revealed && !examMode && handleReveal()}
      onKeyDown={(e) => {
        if (!revealed && !examMode && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          handleReveal()
        }
      }}
      role={!revealed && !examMode ? 'button' : undefined}
      tabIndex={!revealed && !examMode ? 0 : undefined}
    >
      <p className="study-card__path">{card.pathLabel}</p>
      <div className="study-card__content">
        {!revealed ? (
          <p className="study-card__question">{card.front}</p>
        ) : (
          <>
            <p className="study-card__answer">{card.back}</p>
            {examMode && onAnswer && (
              <div className="study-card__flash-exam-btns">
                <button type="button" className="btn btn--primary" onClick={() => onAnswer(true)}>
                  Gewusst
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => onAnswer(false)}>
                  Nicht gewusst
                </button>
              </div>
            )}
            {!examMode && onFlashSelfAssess && (
              <div className="study-card__flash-learn-btns">
                <p className="study-card__self-prompt">Hattest du die Antwort wirklich parat?</p>
                <div className="study-card__flash-learn-row">
                  <button type="button" className="btn btn--primary" onClick={() => onFlashSelfAssess(true)}>
                    Ja, gewusst
                  </button>
                  <button type="button" className="btn btn--ghost" onClick={() => onFlashSelfAssess(false)}>
                    Nein – Schritt für Schritt
                  </button>
                </div>
              </div>
            )}
            <CardMasterclass card={card} examMode={examMode} flashRevealed={revealed} />
          </>
        )}
      </div>
      {!revealed && (
        examMode ? (
          <button type="button" className="btn btn--ghost" onClick={handleReveal}>
            Antwort anzeigen
          </button>
        ) : (
          <span className="study-card__hint">Klicken oder Enter – dann ehrlich bewerten</span>
        )
      )}
    </div>
  )
}

function McCard({ card, onAnswer, onDontKnow, examMode, quizShowPresentation, speechEnabled, reducedMotion }) {
  const rawOpts = useMemo(() => (Array.isArray(card.options) ? card.options : []), [card.options])
  const optionPerm = useMemo(() => buildMcOptionPermutation(rawOpts.length), [rawOpts])
  const displayOptions = useMemo(
    () => permuteMcOptions(rawOpts, optionPerm),
    [rawOpts, optionPerm]
  )

  const mapDisplayToOriginal = (displayIdx) => optionPerm[displayIdx]

  if (quizShowPresentation && examMode) {
    return (
      <LabQuizShowMc
        card={card}
        displayOptions={displayOptions}
        optionPerm={optionPerm}
        onAnswer={onAnswer}
        speechEnabled={speechEnabled}
        reducedMotion={reducedMotion}
        examMode={examMode}
      />
    )
  }

  return (
    <div className="study-card study-card--mc">
      <p className="study-card__path">{card.pathLabel}</p>
      <p className="study-card__question">{card.question}</p>
      <div className="study-card__options">
        {displayOptions.map((opt, displayIdx) => (
          <button
            key={`${optionPerm[displayIdx]}-${displayIdx}`}
            type="button"
            className="study-card__option"
            onClick={() => onAnswer(mapDisplayToOriginal(displayIdx))}
          >
            {opt}
          </button>
        ))}
      </div>
      <CardMasterclass card={card} examMode={examMode} />
      {!examMode && onDontKnow && (
        <button type="button" className="study-card__dont-know btn btn--ghost" onClick={onDontKnow}>
          Weiß ich nicht – nimm mich an die Hand
        </button>
      )}
    </div>
  )
}

function SubnetCard({ card, onAnswer, examMode, onDontKnow }) {
  const [value, setValue] = useState('')
  const taskLabel = {
    network: 'Netzwerkadresse',
    broadcast: 'Broadcastadresse',
    first_host: 'Erster Host',
    last_host: 'Letzter Host',
    num_hosts: 'Anzahl Hosts',
  }[card.task] || card.task

  const inputRef = useRef(null)
  useEffect(() => {
    inputRef.current?.focus()
  }, [card.id])

  return (
    <div className="study-card study-card--subnet">
      <p className="study-card__path">{card.pathLabel}</p>
      <p className="study-card__prompt">
        {card.ip}/{card.prefix} – {taskLabel}?
      </p>
      <div className="study-card__input-row">
        <input
          ref={inputRef}
          type="text"
          className="study-card__input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Antwort eingeben"
          onKeyDown={(e) => e.key === 'Enter' && onAnswer(value.trim())}
        />
        <button type="button" className="btn btn--primary" onClick={() => onAnswer(value.trim())}>
          {examMode ? 'Weiter' : 'Prüfen'}
        </button>
        {!examMode && onDontKnow && (
          <button type="button" className="btn btn--ghost study-card__dont-know" onClick={onDontKnow}>
            Weiß ich nicht – Tutorial
          </button>
        )}
      </div>
      <CardMasterclass card={card} examMode={examMode} />
    </div>
  )
}

function RadixCard({ card, onAnswer, examMode, onDontKnow }) {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)
  const prompt =
    card.mode === 'bin_to_dec'
      ? `Binär zu Dezimal: ${card.binary}`
      : `Dezimal zu Binär: ${card.decimal}`

  useEffect(() => {
    inputRef.current?.focus()
  }, [card.id])

  return (
    <div className="study-card study-card--radix">
      <p className="study-card__path">{card.pathLabel}</p>
      <p className="study-card__prompt">{prompt}</p>
      <div className="study-card__input-row">
        <input
          ref={inputRef}
          type="text"
          className="study-card__input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Antwort eingeben"
          onKeyDown={(e) => e.key === 'Enter' && onAnswer(value.trim())}
        />
        <button type="button" className="btn btn--primary" onClick={() => onAnswer(value.trim())}>
          {examMode ? 'Weiter' : 'Prüfen'}
        </button>
        {!examMode && onDontKnow && (
          <button type="button" className="btn btn--ghost study-card__dont-know" onClick={onDontKnow}>
            Weiß ich nicht – Tutorial
          </button>
        )}
      </div>
      <CardMasterclass card={card} examMode={examMode} />
    </div>
  )
}

function GapCard({ card, onAnswer, examMode, onDontKnow }) {
  const nGaps = (card.template?.match(/___/g) || []).length
  const [values, setValues] = useState(() => Array(Math.max(0, nGaps)).fill(''))
  const firstGapRef = useRef(null)
  const parts = String(card.template ?? '').split('___')

  useEffect(() => {
    if (nGaps > 0) firstGapRef.current?.focus()
  }, [card.id, nGaps])

  if (nGaps === 0) {
    return (
      <div className="study-card study-card--gap">
        <p className="study-card__path">{card.pathLabel}</p>
        <p className="study-card__question">Ungültige Lückenkarte (mindestens ein ___ im Text nötig).</p>
      </div>
    )
  }

  const setGap = (i, v) => {
    setValues((prev) => {
      const next = [...prev]
      next[i] = v
      return next
    })
  }

  const submit = () => onAnswer(values.map((v) => String(v ?? '').trim()))

  return (
    <div className="study-card study-card--gap">
      <p className="study-card__path">{card.pathLabel}</p>
      <p className="study-card__gap-hint">Fülle jede Lücke (___).</p>
      <div className="study-card__gap-body">
        {parts.map((part, i) => (
          <span key={i} className="study-card__gap-fragment">
            <span className="study-card__gap-text">{part}</span>
            {i < parts.length - 1 && (
              <input
                ref={i === 0 ? firstGapRef : undefined}
                type="text"
                className="study-card__input study-card__gap-input"
                value={values[i] ?? ''}
                onChange={(e) => setGap(i, e.target.value)}
                aria-label={`Lücke ${i + 1}`}
              />
            )}
          </span>
        ))}
      </div>
      <div className="study-card__input-row study-card__input-row--block">
        <button type="button" className="btn btn--primary" onClick={submit}>
          {examMode ? 'Weiter' : 'Prüfen'}
        </button>
        {!examMode && onDontKnow && (
          <button type="button" className="btn btn--ghost study-card__dont-know" onClick={onDontKnow}>
            Weiß ich nicht – Tutorial
          </button>
        )}
      </div>
      <CardMasterclass card={card} examMode={examMode} />
    </div>
  )
}

function FreeCard({ card, onAnswer, examMode, onDontKnow }) {
  const [value, setValue] = useState('')
  return (
    <div className="study-card study-card--free">
      <p className="study-card__path">{card.pathLabel}</p>
      <p className="study-card__question">{card.question}</p>
      <div className="study-card__input-row study-card__input-row--block">
        <textarea
          className="study-card__textarea"
          rows={3}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Deine Antwort …"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && e.ctrlKey) onAnswer(value.trim())
          }}
        />
        <button type="button" className="btn btn--primary" onClick={() => onAnswer(value.trim())}>
          {examMode ? 'Weiter' : 'Prüfen'}
        </button>
        {!examMode && onDontKnow && (
          <button type="button" className="btn btn--ghost study-card__dont-know" onClick={onDontKnow}>
            Weiß ich nicht – Tutorial
          </button>
        )}
      </div>
      <CardMasterclass card={card} examMode={examMode} />
      <p className="study-card__free-hint">Strg+Enter zum Absenden</p>
    </div>
  )
}

function OrderCard({ card, onAnswer, examMode, onDontKnow }) {
  const items = useMemo(() => (Array.isArray(card.items) ? card.items : []), [card.items])
  const [order, setOrder] = useState(() => shufflePermutation(items.length))

  const labels = useMemo(() => order.map((idx) => items[idx]), [order, items])

  const move = (pos, dir) => {
    const j = pos + dir
    if (j < 0 || j >= order.length) return
    setOrder((o) => {
      const n = [...o]
      ;[n[pos], n[j]] = [n[j], n[pos]]
      return n
    })
  }

  return (
    <div className="study-card study-card--order">
      <p className="study-card__path">{card.pathLabel}</p>
      <p className="study-card__prompt">Bringe die Schritte in die richtige Reihenfolge.</p>
      <ol className="study-card__order-list" start={1}>
        {labels.map((text, pos) => (
          <li key={`${pos}-${order[pos]}`} className="study-card__order-item">
            <span className="study-card__order-text">{text}</span>
            <span className="study-card__order-btns">
              <button type="button" className="btn btn--ghost study-card__order-nudge" onClick={() => move(pos, -1)} disabled={pos === 0}>
                ↑
              </button>
              <button
                type="button"
                className="btn btn--ghost study-card__order-nudge"
                onClick={() => move(pos, 1)}
                disabled={pos === order.length - 1}
              >
                ↓
              </button>
            </span>
          </li>
        ))}
      </ol>
      <div className="study-card__input-row study-card__input-row--block">
        <button type="button" className="btn btn--primary" onClick={() => onAnswer(order)}>
          {examMode ? 'Weiter' : 'Prüfen'}
        </button>
        {!examMode && onDontKnow && (
          <button type="button" className="btn btn--ghost study-card__dont-know" onClick={onDontKnow}>
            Weiß ich nicht – Tutorial
          </button>
        )}
      </div>
      <CardMasterclass card={card} examMode={examMode} />
    </div>
  )
}

function MatchCard({ card, onAnswer, examMode, onDontKnow }) {
  const pairs = card.pairs || []
  const [perm] = useState(() => shufflePermutation(pairs.length))
  const [picked, setPicked] = useState(() => pairs.map(() => ''))

  const setPick = (rowIdx, pairIdxStr) => {
    setPicked((prev) => {
      const next = [...prev]
      next[rowIdx] = pairIdxStr
      return next
    })
  }

  const submit = () => {
    if (picked.some((p) => p === '')) return
    const resolved = picked.map((pairIdxStr) => {
      const idx = parseInt(pairIdxStr, 10)
      return Number.isFinite(idx) ? pairs[idx] : null
    })
    if (resolved.some((p) => !p)) return
    onAnswer(resolved.map((p) => p.right))
  }

  return (
    <div className="study-card study-card--match">
      <p className="study-card__path">{card.pathLabel}</p>
      <p className="study-card__prompt">Ordne jede linke Spalte der passenden Antwort zu.</p>
      <div className="study-card__match-rows">
        {pairs.map((p, rowIdx) => (
          <div key={rowIdx} className="study-card__match-row">
            <span className="study-card__match-left">{p.left}</span>
            <select
              className="study-card__match-select"
              value={picked[rowIdx]}
              onChange={(e) => setPick(rowIdx, e.target.value)}
              aria-label={`Zuordnung für ${p.left}`}
            >
              <option value="">— wählen —</option>
              {perm.map((pairIdx) => (
                <option key={pairIdx} value={String(pairIdx)}>
                  {pairs[pairIdx].right}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <div className="study-card__input-row study-card__input-row--block">
        <button type="button" className="btn btn--primary" onClick={submit}>
          {examMode ? 'Weiter' : 'Prüfen'}
        </button>
        {!examMode && onDontKnow && (
          <button type="button" className="btn btn--ghost study-card__dont-know" onClick={onDontKnow}>
            Weiß ich nicht – Tutorial
          </button>
        )}
      </div>
      <CardMasterclass card={card} examMode={examMode} />
    </div>
  )
}

export function CardRenderer({
  card,
  onAnswer,
  onReveal,
  onFlashSelfAssess,
  onDontKnow,
  revealed,
  examMode,
  quizShowPresentation = false,
  speechEnabled = true,
  reducedMotion = false,
}) {
  if (!card) return null
  switch (card.kind) {
    case 'flash':
      return (
        <FlashCard
          card={card}
          onReveal={onReveal}
          onAnswer={onAnswer}
          onFlashSelfAssess={onFlashSelfAssess}
          revealed={revealed}
          examMode={examMode}
          quizShowPresentation={quizShowPresentation}
          speechEnabled={speechEnabled}
          reducedMotion={reducedMotion}
        />
      )
    case 'mc':
      return (
        <McCard
          card={card}
          onAnswer={(i) => onAnswer(i)}
          onDontKnow={onDontKnow}
          examMode={examMode}
          quizShowPresentation={quizShowPresentation}
          speechEnabled={speechEnabled}
          reducedMotion={reducedMotion}
        />
      )
    case 'subnet':
      return (
        <SubnetCard
          card={card}
          onAnswer={(v) => onAnswer(v)}
          examMode={examMode}
          onDontKnow={onDontKnow}
        />
      )
    case 'radix':
      return (
        <RadixCard
          card={card}
          onAnswer={(v) => onAnswer(v)}
          examMode={examMode}
          onDontKnow={onDontKnow}
        />
      )
    case 'gap':
      return (
        <GapCard
          key={card.id}
          card={card}
          onAnswer={(v) => onAnswer(v)}
          examMode={examMode}
          onDontKnow={onDontKnow}
        />
      )
    case 'free':
      return (
        <FreeCard
          key={card.id}
          card={card}
          onAnswer={(v) => onAnswer(v)}
          examMode={examMode}
          onDontKnow={onDontKnow}
        />
      )
    case 'order':
      return (
        <OrderCard
          key={card.id}
          card={card}
          onAnswer={(v) => onAnswer(v)}
          examMode={examMode}
          onDontKnow={onDontKnow}
        />
      )
    case 'match':
      return (
        <MatchCard
          key={card.id}
          card={card}
          onAnswer={(v) => onAnswer(v)}
          examMode={examMode}
          onDontKnow={onDontKnow}
        />
      )
    default:
      return (
        <div className="study-card">
          <p>Unbekannter Kartentyp: {card.kind}</p>
        </div>
      )
  }
}
