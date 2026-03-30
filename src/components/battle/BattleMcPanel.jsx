import React, { useEffect, useMemo, useRef } from 'react'
import { permuteMcOptions } from '../../lib/study/shuffleMcDisplay.js'

const SHAPE_CLASS = ['battle-mc__opt--diamond', 'battle-mc__opt--square', 'battle-mc__opt--circle', 'battle-mc__opt--triangle']

const LABELS = ['A', 'B', 'C', 'D', 'E', 'F']

function BattleMcPanelInner({ card, optionPerm, disabled, onPick, reveal = null, reducedMotion = false }) {
  const wrapRef = useRef(null)

  const displayOptions = useMemo(() => {
    const rawOpts = Array.isArray(card.options) ? card.options : []
    return permuteMcOptions(rawOpts, optionPerm)
  }, [card.options, optionPerm])

  const onPickRef = useRef(onPick)
  useEffect(() => {
    onPickRef.current = onPick
  }, [onPick])

  useEffect(() => {
    const el = wrapRef.current
    if (!el || disabled || reveal) return undefined
    const handler = (e) => {
      const key = e.key
      if (!/^([1-9]|0)$/.test(key)) return
      const n = key === '0' ? 10 : parseInt(key, 10)
      const idx = n - 1
      if (idx < 0 || idx >= displayOptions.length) return
      e.preventDefault()
      const orig = optionPerm[idx]
      onPickRef.current(orig)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [disabled, reveal, displayOptions.length, optionPerm])

  return (
    <div className="battle-mc" ref={wrapRef}>
      <p className="battle-mc__path">{card.pathLabel}</p>
      <p className="battle-mc__q">{card.question}</p>
      {!reveal && !disabled ? (
        <p className="battle-mc__keys-hint" aria-hidden="true">
          Tastatur: 1–{Math.min(9, displayOptions.length)} wählen
        </p>
      ) : null}
      <div className="battle-mc__opts" role={reveal ? 'list' : 'group'}>
        {displayOptions.map((opt, displayIdx) => {
          const orig = optionPerm[displayIdx]
          const shape = SHAPE_CLASS[displayIdx % SHAPE_CLASS.length]
          const label = LABELS[displayIdx] ?? String(displayIdx + 1)
          let stateClass = ''
          if (reveal) {
            if (orig === reveal.correctIndex) stateClass = ' battle-mc__opt--correct'
            else if (reveal.pickedOriginal != null && orig === reveal.pickedOriginal) {
              stateClass = ' battle-mc__opt--wrong'
            } else {
              stateClass = ' battle-mc__opt--dim'
            }
          }
          return (
            <button
              key={`${orig}-${displayIdx}`}
              type="button"
              className={`battle-mc__opt battle-mc__opt--kahoot ${shape}${stateClass}${reducedMotion ? ' battle-mc__opt--no-motion' : ''}`}
              disabled={disabled || Boolean(reveal)}
              onClick={() => onPick(orig)}
            >
              <span className="battle-mc__opt-label" aria-hidden="true">
                {label}
              </span>
              <span className="battle-mc__opt-text">{opt}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/**
 * @param {{
 *   card: object,
 *   optionPerm: number[],
 *   disabled: boolean,
 *   onPick: (originalIndex: number) => void,
 *   reveal?: { correctIndex: number, pickedOriginal?: number | null } | null,
 *   reducedMotion?: boolean,
 * }} p
 */
export const BattleMcPanel = React.memo(BattleMcPanelInner)
