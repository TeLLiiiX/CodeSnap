import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { signalUiCardSlot } from '../lib/ui/uiFeedback.js'

/**
 * Mechanischer Kartenwechsel: Auswurf → neue Karte einfahren (Lese-Slot).
 * @param {string} cardKey – stabile ID der aktuellen Lernkarte (z. B. String(card.id))
 * @param {string} deckKey – wechselt bei neuem Deck / Filter → Slot zurücksetzen
 * @param {{ reducedMotion?: boolean, soundEnabled?: boolean }} options
 */
export function useQuestCardSlot(cardKey, deckKey, options = {}) {
  const { reducedMotion = false, soundEnabled = true } = options

  const [visibleKey, setVisibleKey] = useState(cardKey)
  const [phase, setPhase] = useState('stable')
  const cardKeyRef = useRef(cardKey)
  cardKeyRef.current = cardKey

  const phaseRef = useRef(phase)
  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  useEffect(() => {
    setVisibleKey(cardKeyRef.current)
    setPhase('stable')
  }, [deckKey])

  useEffect(() => {
    if (cardKey === visibleKey) return
    if (reducedMotion) {
      setVisibleKey(cardKey)
      setPhase('stable')
      return
    }
    setPhase('eject')
  }, [cardKey, visibleKey, reducedMotion])

  const onSlotAnimationEnd = useCallback(
    (e) => {
      if (e.target !== e.currentTarget) return
      const names = (e.animationName || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
      const isEject = names.some((n) => n.includes('lernen-slot-eject'))
      const isEnter = names.some((n) => n.includes('lernen-slot-enter'))
      if (!isEject && !isEnter) return

      if (phaseRef.current === 'eject' && isEject) {
        setVisibleKey(cardKeyRef.current)
        setPhase('enter')
        signalUiCardSlot(soundEnabled)
        return
      }
      if (phaseRef.current === 'enter' && isEnter) {
        setPhase('stable')
      }
    },
    [soundEnabled]
  )

  const slotClass = useMemo(() => {
    if (reducedMotion) return 'lernen__card-swap--slot-stable'
    if (phase === 'eject') return 'lernen__card-swap--slot-eject'
    if (phase === 'enter') return 'lernen__card-swap--slot-enter'
    return 'lernen__card-swap--slot-stable'
  }, [phase, reducedMotion])

  return { visibleKey, phase, slotClass, onSlotAnimationEnd }
}
