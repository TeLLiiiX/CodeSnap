import React, { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '../context/AppStore.jsx'
import { useQuest } from '../context/QuestContext.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { parseQuestCsv } from '../lib/csv/parseQuestCsv.js'
import './Decks.css'

function id() {
  return Math.random().toString(36).slice(2, 12)
}

function previewRow(card) {
  if (card.kind === 'flash') return [card.kind, card.front?.slice(0, 30) || '', card.back?.slice(0, 20) || '']
  if (card.kind === 'mc') return [card.kind, card.question?.slice(0, 30) || '', `Options: ${card.options?.length ?? 0}`]
  if (card.kind === 'subnet') return [card.kind, `${card.ip}/${card.prefix}`, card.task]
  if (card.kind === 'radix') return [card.kind, card.mode, card.binary ?? card.decimal]
  return [card.kind, '-', '-']
}

export function DecksPage() {
  useDocumentTitle('Quest Builder')
  const navigate = useNavigate()
  const { state, updateState } = useAppStore()
  const { domains } = useQuest()

  const [dragActive, setDragActive] = useState(false)
  const [parseResult, setParseResult] = useState(null)
  const [parseError, setParseError] = useState(null)
  const [questTitle, setQuestTitle] = useState('')
  const [domainId, setDomainId] = useState(domains[0]?.id ?? '')
  const [difficulty, setDifficulty] = useState('medium')
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [createdQuestId, setCreatedQuestId] = useState(null)

  const handleFile = useCallback(
    (file) => {
      if (!file || !file.name.toLowerCase().endsWith('.csv')) {
        setParseError('Bitte eine CSV-Datei wählen.')
        setParseResult(null)
        return
      }
      setParseError(null)
      setParseResult(null)
      const reader = new FileReader()
      reader.onload = () => {
        const text = reader.result
        const questId = id()
        const result = parseQuestCsv(text, questId)
        if (result.ok) {
          setParseResult({
            questId,
            cards: result.cards,
          })
          setQuestTitle(file.name.replace(/\.[^.]+$/, '').trim() || 'CSV-Import')
        } else {
          setParseError(result.error)
          setParseResult(null)
        }
      }
      reader.readAsText(file, 'UTF-8')
    },
    []
  )

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setDragActive(false)
      const file = e.dataTransfer?.files?.[0]
      if (file) handleFile(file)
    },
    [handleFile]
  )

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setDragActive(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setDragActive(false)
  }, [])

  const handleFileInput = useCallback(
    (e) => {
      const file = e.target.files?.[0]
      if (file) handleFile(file)
      e.target.value = ''
    },
    [handleFile]
  )

  const handleForge = useCallback(() => {
    if (!parseResult?.cards?.length || !questTitle.trim()) return
    setSaving(true)
    const questId = parseResult.questId
    const cards = parseResult.cards.map((c) => ({
      ...c,
      deckId: questId,
    }))
    const quests = state?.quests ?? []
    const maxSort = Math.max(0, ...quests.map((q) => q.sortIndex ?? 0))
    const newQuest = {
      id: questId,
      domainId: domainId || domains[0]?.id,
      title: questTitle.trim(),
      description: `${parseResult.cards.length} Karten`,
      difficulty,
      sortIndex: maxSort + 1,
    }
    const nextQuests = [...quests, newQuest]
    const nextCards = [...(state?.cards ?? []), ...cards]
    updateState({ quests: nextQuests, cards: nextCards })
    setSaving(false)
    setSuccess(true)
    setCreatedQuestId(questId)
    setParseResult(null)
    setQuestTitle('')
  }, [parseResult, questTitle, domainId, difficulty, state, domains, updateState])

  const handlePlayNow = useCallback(() => {
    if (!createdQuestId) return
    const cards = (state?.cards ?? []).filter((c) => c.deckId === createdQuestId)
    navigate('/lernen/session', { state: { cards } })
    setSuccess(false)
    setCreatedQuestId(null)
  }, [createdQuestId, state?.cards, navigate])

  const handleReset = useCallback(() => {
    setParseResult(null)
    setParseError(null)
    setQuestTitle('')
    setSuccess(false)
    setCreatedQuestId(null)
  }, [])

  return (
    <article className="page decks">
      <p className="page__eyebrow">Quest Builder</p>
      <h1 className="page__h1">Quest schmieden</h1>
      <p className="page__lead">
        CSV-Datei laden, Quest konfigurieren und in deine Sammlung einfügen.
      </p>

      {success ? (
        <section className="decks__success">
          <div className="decks__success-glow" aria-hidden />
          <h2 className="decks__success-title">Quest geschmiedet!</h2>
          <p className="decks__success-text">Deine neue Quest wurde gespeichert.</p>
          <div className="decks__success-actions">
            <button
              type="button"
              className="btn btn--primary decks__forge-btn"
              onClick={handlePlayNow}
            >
              Jetzt spielen
            </button>
            <button type="button" className="btn btn--ghost" onClick={handleReset}>
              Weitere Quest schmieden
            </button>
          </div>
        </section>
      ) : (
        <>
          <section
            className={`decks__dropzone ${dragActive ? 'decks__dropzone--active' : ''}`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <input
              type="file"
              accept=".csv,text/csv,text/plain"
              className="decks__dropzone-input"
              onChange={handleFileInput}
              aria-label="CSV-Datei auswählen"
            />
            <div className="decks__dropzone-inner">
              <span className="decks__dropzone-icon">📁</span>
              <p className="decks__dropzone-text">
                CSV-Datei hierher ziehen oder klicken zum Auswählen
              </p>
              <p className="decks__dropzone-hint">
                front/back, question+option1…+correct, ip+prefix+task, mode+binary/decimal
              </p>
            </div>
          </section>

          {parseError && (
            <p className="decks__error" role="alert">
              {parseError}
            </p>
          )}

          {parseResult?.cards?.length > 0 && (
            <section className="decks__config">
              <h2 className="decks__config-title">Erkannt: {parseResult.cards.length} Karten</h2>

              <div className="decks__form">
                <div className="decks__field">
                  <label htmlFor="quest-title">Quest-Titel</label>
                  <input
                    id="quest-title"
                    type="text"
                    value={questTitle}
                    onChange={(e) => setQuestTitle(e.target.value)}
                    placeholder="z. B. Welcome to the Grid"
                    autoComplete="off"
                  />
                </div>
                <div className="decks__field">
                  <label htmlFor="quest-domain">IT-Domain</label>
                  <select
                    id="quest-domain"
                    value={domainId}
                    onChange={(e) => setDomainId(e.target.value)}
                  >
                    {domains.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="decks__field">
                  <label htmlFor="quest-difficulty">Schwierigkeit</label>
                  <select
                    id="quest-difficulty"
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                  >
                    <option value="easy">Einfach</option>
                    <option value="medium">Mittel</option>
                    <option value="hard">Schwer</option>
                  </select>
                </div>
              </div>

              <div className="decks__preview">
                <h3 className="decks__preview-title">Vorschau (erste 3 Karten)</h3>
                <table className="decks__preview-table">
                  <thead>
                    <tr>
                      <th>Typ</th>
                      <th>Vorschau</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parseResult.cards.slice(0, 3).map((card) => {
                      const [kind, col1, col2] = previewRow(card)
                      return (
                        <tr key={card.id}>
                          <td>{kind}</td>
                          <td>{col1}</td>
                          <td>{col2}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <button
                type="button"
                className="btn decks__forge-btn"
                onClick={handleForge}
                disabled={saving || !questTitle.trim()}
              >
                {saving ? 'Wird gespeichert…' : 'Quest schmieden'}
              </button>
            </section>
          )}
        </>
      )}
    </article>
  )
}
