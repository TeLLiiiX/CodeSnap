import React, { useMemo } from 'react'
import { getMasterclassForCard } from '../lib/study/buildMasterclass.js'
import './CardMasterclass.css'

/** Markdown-lite: Absätze + **fett** (nicht verschachtelt). */
function formatBody(text) {
  if (!text) return null
  const paragraphs = String(text)
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
  return paragraphs.map((para, i) => {
    const parts = para.split(/(\*\*[^*]+\*\*)/g)
    return (
      <p key={i} className="card-masterclass__p">
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
            return <strong key={j}>{part.slice(2, -2)}</strong>
          }
          return <span key={j}>{part}</span>
        })}
      </p>
    )
  })
}

/**
 * Strukturierter „Tiefenblick“ für Lernmodus (nicht Prüfungssimulation).
 * @param {{ card: object, examMode?: boolean, flashRevealed?: boolean }} props
 */
export function CardMasterclass({ card, examMode, flashRevealed }) {
  const data = useMemo(() => {
    if (examMode || !card) return null
    if (card.kind === 'flash' && !flashRevealed) return null
    return getMasterclassForCard(card)
  }, [card, examMode, flashRevealed])

  if (examMode || !card) return null
  if (card.kind === 'flash' && !flashRevealed) return null
  if (!data?.blocks?.length) return null

  return (
    <section className="card-masterclass" aria-label="Tiefenblick – ausführliche Erklärung">
      <div className="card-masterclass__head">
        <span className="card-masterclass__eyebrow">{data.eyebrow}</span>
        <h3 className="card-masterclass__title">{data.title}</h3>
      </div>
      <div className="card-masterclass__blocks">
        {data.blocks.map((block) => (
          <details
            key={block.id}
            className={`card-masterclass__details${block.spoiler ? ' card-masterclass__details--spoiler' : ''}`}
            open={Boolean(block.defaultOpen)}
          >
            <summary className="card-masterclass__summary">
              {block.spoiler ? (
                <>
                  <span className="card-masterclass__spoiler-tag" aria-hidden>
                    Spoiler
                  </span>
                  {block.title}
                </>
              ) : (
                block.title
              )}
            </summary>
            <div className="card-masterclass__body">{formatBody(block.body)}</div>
          </details>
        ))}
      </div>
      {data.footnote && (
        <div className="card-masterclass__foot">{formatBody(data.footnote)}</div>
      )}
    </section>
  )
}
