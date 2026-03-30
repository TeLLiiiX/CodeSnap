import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { buildLernenDeck } from '../lib/lernen/buildLernenDeck.js'
import { lernenSessionPath } from '../lib/lernen/lernenRoutes.js'
import { useGamification } from '../context/GamificationContext.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useSessionPauseControls } from '../hooks/useSessionPauseControls.js'
import { useAppStore } from '../context/AppStore.jsx'
import { useStudyDue } from '../hooks/useStudyDue.js'
import { useStudyWeak } from '../hooks/useStudyWeak.js'
import {
  recordReviewOutcome,
  recordShortIntervalReview,
  bumpRatingsTodayMeta,
} from '../lib/study/spacedRepetition.js'
import { CardRenderer } from './components/CardRenderer.jsx'
import { CardFeedback } from '../components/CardFeedback.jsx'
import { FloatingXPPops } from '../components/FloatingXPPops.jsx'
import { StudyPauseVeil } from '../components/StudyPauseVeil.jsx'
import { TutorialCoach } from '../components/TutorialCoach.jsx'
import { AdventureHud } from '../components/AdventureHud.jsx'
import { buildTutorialSteps } from '../lib/tutorial/buildTutorialSteps.js'
import { buildSyntheticMcFromFlash } from '../lib/study/buildSyntheticMcFromFlash.js'
import { getVictoryBeat } from '../data/story/adventureNarrative.js'
import { gradeCardAnswer, getCorrectAnswerText } from '../lib/study/gradeCardAnswer.js'
import { LearnSessionHud } from '../components/LearnSessionHud.jsx'
import { LernenHubMindmap } from '../components/LernenHubMindmap.jsx'
import { SrsWrongIntervalPanel } from '../components/SrsWrongIntervalPanel.jsx'
import { SrsCorrectGradePanel } from '../components/SrsCorrectGradePanel.jsx'
import { useQuestCardSlot } from '../hooks/useQuestCardSlot.js'
import { BlitzStormAmbience } from '../components/BlitzStormAmbience.jsx'
import { BlitzWrongReviewPanel } from '../components/BlitzWrongReviewPanel.jsx'
import { BlitzSessionDebrief } from '../components/BlitzSessionDebrief.jsx'
import {
  localDateISO,
  nextFocusMilestone,
  getFocusDayMessage,
  getSessionThanksMessage,
} from '../lib/lernen/focusTimeMessages.js'
import { parseBlitzTotalSeconds, writeBlitzPersonalBest } from '../lib/lernen/blitzMode.js'
import { interleaveDeckByTopic } from '../lib/lernen/interleaveDeckByTopic.js'
import {
  coerceLearnContentLayerSetting,
  normalizeLearnContentLayerParam,
} from '../lib/lernen/learnContentLayer.js'
import { FocusTimeMessageToast } from '../components/FocusTimeMessageToast.jsx'
import { playUiBeep } from '../lib/ui/uiFeedback.js'
import './Lernen.css'

/** Nicht-Blitz: Zeit zum Nachlesen (Lösung / Masterclass) vor Kartenwechsel */
const NEXT_CARD_DELAY_MS = 4200
const BLITZ_NEXT_CARD_DELAY_MS = 520

function checkAnswer(card, userAnswer) {
  return gradeCardAnswer(card, userAnswer, { learnFlash: true })
}

/**
 * sessionQueue kann [] sein; ?? würde dann [] statt cards liefern → currentCard undefined → Crash bei .id
 */
function resolveStudyQueue(sessionQueue, cards) {
  if (sessionQueue == null) return cards
  if (sessionQueue.length === 0 && cards.length > 0) return cards
  return sessionQueue
}

export function LernenPage() {
  const location = useLocation()
  const sessionSearch = location.search
  const [searchParams] = useSearchParams()
  const zoneFilter = searchParams.get('zone')
  const zonePrefix = searchParams.get('zonePrefix')
  const modeDue = searchParams.get('mode') === 'due'
  const modeWeak = searchParams.get('mode') === 'weak'
  const blitzTotalSeconds = useMemo(
    () => parseBlitzTotalSeconds(new URLSearchParams(location.search)),
    [location.search]
  )
  const blitzMode = blitzTotalSeconds > 0
  const e2eAtParam = import.meta.env.MODE === 'e2e' ? searchParams.get('at')?.trim() ?? '' : ''
  const {
    addCardXP,
    resetStreak,
    addPerfectFocusBonus,
    updateStreak,
    level,
    xp,
    xpProgress,
    xpToNext,
    levelTitle,
  } = useGamification()
  const { state, updateState } = useAppStore()
  const { dueTotal, dueQueue } = useStudyDue(state)
  const { weakTotal, weakQueue } = useStudyWeak(state)
  const soundEnabled = state?.settings?.soundEffectsEnabled ?? true
  const reducedMotion = state?.settings?.reducedMotion ?? false
  const adventureMode = state?.settings?.adventureMode ?? true
  const flashAsMc = state?.settings?.flashAsMultipleChoice ?? false
  const repeatWrongInSession = state?.settings?.repeatWrongCardsInSession ?? true
  const pauseOnTabSwitch = state?.settings?.pauseOnTabSwitch ?? true
  const focusTimeMessagesEnabled = state?.settings?.focusTimeMessagesEnabled ?? true
  const pomodoroSeconds = (state?.settings?.pomodoroFocusMinutes ?? 25) * 60

  const layerQs = searchParams.get('layer')
  const contentLayer = useMemo(() => {
    const fromUrl = normalizeLearnContentLayerParam(layerQs)
    if (fromUrl !== undefined) return fromUrl
    return coerceLearnContentLayerSetting(state?.settings?.learnContentLayer)
  }, [layerQs, state?.settings?.learnContentLayer])

  const cards = useMemo(
    () =>
      buildLernenDeck({
        modeDue,
        modeWeak,
        dueQueue,
        weakQueue,
        locationStateCards: location.state?.cards,
        fallbackDeck: state?.cards ?? [],
        zoneFilter,
        zonePrefix,
        contentLayer,
      }),
    [modeDue, modeWeak, dueQueue, weakQueue, location.state, state?.cards, zoneFilter, zonePrefix, contentLayer]
  )

  const deckKey = useMemo(() => {
    const tag = modeWeak ? 'weak' : modeDue ? 'due' : 'q'
    const idPart = cards.map((c) => String(c.id)).join(',')
    return `${tag}:${zoneFilter ?? ''}:${zonePrefix ?? ''}:${contentLayer}:${idPart}`
  }, [modeWeak, modeDue, zoneFilter, zonePrefix, contentLayer, cards])

  const decodedZone = useMemo(() => {
    if (zoneFilter) {
      try {
        return decodeURIComponent(zoneFilter)
      } catch {
        return zoneFilter
      }
    }
    if (zonePrefix) {
      try {
        return `${decodeURIComponent(zonePrefix)} (Filter)`
      } catch {
        return `${zonePrefix} (Filter)`
      }
    }
    return null
  }, [zoneFilter, zonePrefix])

  const zonePrefixDecoded = useMemo(() => {
    if (!zonePrefix) return null
    try {
      return decodeURIComponent(zonePrefix)
    } catch {
      return zonePrefix
    }
  }, [zonePrefix])

  const [sessionQueue, setSessionQueue] = useState(null)
  const queue = useMemo(() => resolveStudyQueue(sessionQueue, cards), [sessionQueue, cards])

  const [index, setIndex] = useState(0)
  const [flashRevealed, setFlashRevealed] = useState(false)
  const [wrongCount, setWrongCount] = useState(0)
  const [combo, setCombo] = useState(0)
  const [maxCombo, setMaxCombo] = useState(0)
  const [blitzStatCorrect, setBlitzStatCorrect] = useState(0)
  const [blitzStatWrong, setBlitzStatWrong] = useState(0)
  const [lastCorrect, setLastCorrect] = useState(false)
  const [remainingSeconds, setRemainingSeconds] = useState(pomodoroSeconds)
  const [sessionComplete, setSessionComplete] = useState(false)
  const [perfectFocusAwarded, setPerfectFocusAwarded] = useState(false)
  const [timerPaused, setTimerPaused] = useState(false)
  const [blitzWrongReviewOpen, setBlitzWrongReviewOpen] = useState(false)
  const [focusMsgPayload, setFocusMsgPayload] = useState(null)

  const focusTodaySecRef = useRef(0)
  const sessionFocusSecRef = useRef(0)
  const lastFocusMilestoneRef = useRef(0)
  const focusTickGuardsRef = useRef({ tick: false })
  const focusLastToastAtRef = useRef(0)
  const sessionThanksScheduledRef = useRef(false)
  const advanceTimeoutRef = useRef(null)

  const fogOfWarEnabled = state?.settings?.fogOfWarEnabled ?? false
  const [showClusterGhost, setShowClusterGhost] = useState(false)

  const toggleFog = useCallback(() => {
    updateState((prev) => ({
      settings: { ...(prev.settings ?? {}), fogOfWarEnabled: !fogOfWarEnabled },
    }))
  }, [fogOfWarEnabled, updateState])

  const [coachOpen, setCoachOpen] = useState(false)
  const [wrongIntervalOpen, setWrongIntervalOpen] = useState(false)
  const [correctGradeOpen, setCorrectGradeOpen] = useState(false)
  const [coachContent, setCoachContent] = useState({ title: '', steps: [], footnote: null })
  const [adventureIntroDismissed, setAdventureIntroDismissed] = useState(false)
  const [xpPops, setXpPops] = useState([])
  const xpPopIdRef = useRef(0)
  const xpAwardedIdsRef = useRef(new Set())
  const wrongCardToRepeatRef = useRef(null)
  const repeatAnchorIndexRef = useRef(0)
  const [e2eSlotBump, setE2eSlotBump] = useState(0)

  const currentCard = queue[index]
  const studyCard = useMemo(() => {
    if (!flashAsMc || !currentCard || currentCard.kind !== 'flash') return currentCard
    const syn = buildSyntheticMcFromFlash(currentCard, queue)
    return syn ?? currentCard
  }, [flashAsMc, currentCard, queue])

  const cardSlotKey =
    studyCard?.id != null && String(studyCard.id).length > 0
      ? String(studyCard.id)
      : `__idx_${index}__`

  const slotDeckKeyForHook = useMemo(
    () => (import.meta.env.MODE === 'e2e' && e2eAtParam ? `${deckKey}#e2e${e2eSlotBump}` : deckKey),
    [deckKey, e2eAtParam, e2eSlotBump]
  )

  const slotReducedMotionForHook = reducedMotion || import.meta.env.MODE === 'e2e'

  const { phase: slotPhase, visibleKey, slotClass, onSlotAnimationEnd } = useQuestCardSlot(
    cardSlotKey,
    slotDeckKeyForHook,
    {
      reducedMotion: slotReducedMotionForHook,
      soundEnabled,
    }
  )

  const slotRenderCard = useMemo(() => {
    if (slotPhase === 'eject') {
      const vk = visibleKey
      if (vk.startsWith('__idx_')) {
        const i = parseInt(vk.replace(/\D/g, ''), 10)
        return queue[Number.isFinite(i) ? i : 0] ?? studyCard
      }
      return queue.find((c) => String(c.id) === vk) ?? studyCard
    }
    return studyCard
  }, [slotPhase, visibleKey, queue, studyCard])

  const hasMore = index < queue.length - 1

  const learnNextDelayMs = useMemo(() => {
    const pace = state?.settings?.learnSessionPace ?? 'normal'
    if (pace === 'comfortable') return Math.round(NEXT_CARD_DELAY_MS * 1.55)
    if (pace === 'snappy') return Math.round(NEXT_CARD_DELAY_MS * 0.72)
    return NEXT_CARD_DELAY_MS
  }, [state?.settings?.learnSessionPace])

  focusTickGuardsRef.current = {
    tick:
      focusTimeMessagesEnabled &&
      !timerPaused &&
      !sessionComplete &&
      !blitzWrongReviewOpen &&
      Boolean(currentCard) &&
      queue.length > 0 &&
      cards.length > 0,
  }

  useDocumentTitle(
    blitzMode
      ? `Blitz-Sturm · ${blitzTotalSeconds}s`
      : modeWeak
        ? 'Lernen – Schwächen bohren'
        : modeDue
          ? 'Lernen – Heute fällig'
          : decodedZone
            ? `Lernen – ${decodedZone}`
            : 'Lernen'
  )

  const clearScheduledAdvance = useCallback(() => {
    if (advanceTimeoutRef.current != null) {
      window.clearTimeout(advanceTimeoutRef.current)
      advanceTimeoutRef.current = null
    }
  }, [])

  useEffect(() => {
    let startIndex = 0
    if (e2eAtParam && cards.length > 0) {
      const idx = cards.findIndex((c) => String(c.id) === e2eAtParam)
      if (idx >= 0) startIndex = idx
    }

    clearScheduledAdvance()
    const learnMix = state?.settings?.learnMixTopics ?? true
    const rawList = [...cards]
    setSessionQueue(
      learnMix && rawList.length > 1 ? interleaveDeckByTopic(rawList) : rawList
    )
    setIndex(startIndex)
    if (import.meta.env.MODE === 'e2e' && e2eAtParam && startIndex > 0) {
      setE2eSlotBump((b) => b + 1)
    } else {
      setE2eSlotBump(0)
    }
    setFlashRevealed(false)
    setWrongCount(0)
    setCombo(0)
    setMaxCombo(0)
    setBlitzStatCorrect(0)
    setBlitzStatWrong(0)
    setLastCorrect(false)
    setRemainingSeconds(blitzMode ? blitzTotalSeconds : pomodoroSeconds)
    setSessionComplete(false)
    setPerfectFocusAwarded(false)
    setTimerPaused(false)
    setBlitzWrongReviewOpen(false)
    setFocusMsgPayload(null)
    sessionFocusSecRef.current = 0
    sessionThanksScheduledRef.current = false
    setCoachOpen(false)
    setWrongIntervalOpen(false)
    setCorrectGradeOpen(false)
    setCoachContent({ title: '', steps: [], footnote: null })
    setAdventureIntroDismissed(startIndex > 0)
    xpAwardedIdsRef.current = new Set()
    wrongCardToRepeatRef.current = null
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Session nur bei neuem Deck / Zone (+ e2e ?at= nur MODE=e2e)
  }, [deckKey, e2eAtParam, blitzMode, blitzTotalSeconds, pomodoroSeconds])

  useEffect(() => {
    const today = localDateISO()
    const meta = state?.meta ?? {}
    focusTodaySecRef.current =
      meta.focusSecondsDate === today ? Math.max(0, Number(meta.focusSecondsToday) || 0) : 0
    const ft = meta.focusTime
    lastFocusMilestoneRef.current =
      ft?.date === today ? Math.max(0, Number(ft.lastMilestoneMin) || 0) : 0
  }, [deckKey, state?.meta])

  const flushFocusTimeMeta = useCallback(() => {
    updateState((prev) => {
      const today = localDateISO()
      const meta = { ...(prev.meta ?? {}) }
      meta.focusSecondsToday = focusTodaySecRef.current
      meta.focusSecondsDate = today
      meta.focusTime = {
        date: today,
        lastMilestoneMin: lastFocusMilestoneRef.current,
      }
      return { meta }
    })
  }, [updateState])

  useEffect(() => {
    if (import.meta.env.MODE === 'e2e' || !focusTimeMessagesEnabled) return undefined
    let n = 0
    const id = window.setInterval(() => {
      if (!focusTickGuardsRef.current.tick) return
      focusTodaySecRef.current += 1
      sessionFocusSecRef.current += 1
      n += 1
      if (n >= 60) {
        n = 0
        flushFocusTimeMeta()
      }
      const totalMin = Math.floor(focusTodaySecRef.current / 60)
      const next = nextFocusMilestone(totalMin, lastFocusMilestoneRef.current)
      if (next != null) {
        lastFocusMilestoneRef.current = next
        const { title, body } = getFocusDayMessage(next)
        setFocusMsgPayload({ title, body })
        focusLastToastAtRef.current = Date.now()
        flushFocusTimeMeta()
      }
    }, 1000)
    return () => {
      window.clearInterval(id)
      flushFocusTimeMeta()
    }
  }, [deckKey, flushFocusTimeMeta, focusTimeMessagesEnabled])

  const dismissFocusMsg = useCallback(() => setFocusMsgPayload(null), [])

  const focusTimeToast = (
    <FocusTimeMessageToast
      payload={focusMsgPayload}
      reducedMotion={reducedMotion}
      onDismiss={dismissFocusMsg}
    />
  )

  useEffect(() => {
    if (!sessionComplete) {
      sessionThanksScheduledRef.current = false
      return
    }
    flushFocusTimeMeta()
  }, [sessionComplete, flushFocusTimeMeta])

  useEffect(() => {
    if (!sessionComplete || !focusTimeMessagesEnabled || import.meta.env.MODE === 'e2e') return
    if (sessionThanksScheduledRef.current) return
    const thanks = getSessionThanksMessage(
      sessionFocusSecRef.current / 60,
      focusTodaySecRef.current / 60
    )
    if (!thanks) return
    if (Date.now() - focusLastToastAtRef.current < 4500) return
    sessionThanksScheduledRef.current = true
    const t = window.setTimeout(() => {
      setFocusMsgPayload(thanks)
      focusLastToastAtRef.current = Date.now()
    }, 900)
    return () => window.clearTimeout(t)
  }, [sessionComplete, focusTimeMessagesEnabled])

  const pomodoroCountdownBlocked =
    timerPaused ||
    sessionComplete ||
    blitzWrongReviewOpen ||
    coachOpen ||
    wrongIntervalOpen ||
    correctGradeOpen ||
    (!blitzMode && flashRevealed && currentCard?.kind === 'flash')

  useEffect(() => {
    if (pomodoroCountdownBlocked || remainingSeconds <= 0) return
    const t = setInterval(() => {
      setRemainingSeconds((s) => {
        if (s <= 1) {
          if (blitzMode) setSessionComplete(true)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(t)
  }, [remainingSeconds, pomodoroCountdownBlocked, blitzMode])

  useEffect(() => {
    if (timerPaused) setCoachOpen(false)
  }, [timerPaused])

  useEffect(() => {
    if (!sessionComplete || perfectFocusAwarded) return
    if (wrongCount === 0 && queue.length > 0 && (!blitzMode || !currentCard)) {
      addPerfectFocusBonus()
    }
    setPerfectFocusAwarded(true)
    updateStreak(true)
  }, [
    sessionComplete,
    wrongCount,
    perfectFocusAwarded,
    addPerfectFocusBonus,
    updateStreak,
    queue.length,
    blitzMode,
    currentCard,
  ])

  useEffect(() => {
    if (!sessionComplete || !blitzMode) return
    writeBlitzPersonalBest(deckKey, { maxCombo, correct: blitzStatCorrect })
  }, [sessionComplete, blitzMode, deckKey, maxCombo, blitzStatCorrect])

  const goNext = useCallback(() => {
    clearScheduledAdvance()
    if (hasMore) {
      setIndex((i) => i + 1)
      setFlashRevealed(false)
    } else {
      setSessionComplete(true)
      setIndex((i) => i + 1)
    }
  }, [hasMore, clearScheduledAdvance])

  const scheduleGoNext = useCallback(
    (delayMs) => {
      clearScheduledAdvance()
      advanceTimeoutRef.current = window.setTimeout(() => {
        advanceTimeoutRef.current = null
        goNext()
      }, delayMs)
    },
    [clearScheduledAdvance, goNext]
  )

  useEffect(() => () => clearScheduledAdvance(), [clearScheduledAdvance])

  const finishBlitzWrongReview = useCallback(() => {
    setBlitzWrongReviewOpen(false)
    goNext()
  }, [goNext])

  const startTutorialForCard = useCallback((card) => {
    const built = buildTutorialSteps(card)
    setCoachContent({
      title: built.title,
      steps: built.steps,
      footnote: built.footnote,
    })
    setCoachOpen(true)
  }, [])

  const finishTutorialAndAdvance = useCallback(() => {
    setCoachOpen(false)
    setCoachContent({ title: '', steps: [], footnote: null })
    if (repeatWrongInSession && wrongCardToRepeatRef.current) {
      const c = wrongCardToRepeatRef.current
      wrongCardToRepeatRef.current = null
      const fromIdx = repeatAnchorIndexRef.current
      const spacing = 3 + Math.floor(Math.random() * 4)
      setSessionQueue((q) => {
        const base = q && q.length ? q : [...cards]
        const pos = Math.min(fromIdx + 1 + spacing, base.length)
        const next = [...base]
        next.splice(pos, 0, c)
        return next
      })
    } else {
      wrongCardToRepeatRef.current = null
    }
    goNext()
  }, [goNext, repeatWrongInSession, cards])

  const pushXpPop = useCallback((amount) => {
    if (reducedMotion || amount <= 0) return
    const id = ++xpPopIdRef.current
    setXpPops((p) => [...p.slice(-5), { id, amount }])
  }, [reducedMotion])

  const removeXpPop = useCallback((id) => {
    setXpPops((p) => p.filter((x) => x.id !== id))
  }, [])

  const recordSrs = useCallback(
    (cardId, outcome) => {
      if (!cardId) return
      updateState((prev) => {
        const prevP = prev.progress?.[cardId]
        const nextP = recordReviewOutcome(prevP, outcome)
        return {
          progress: { ...(prev.progress ?? {}), [cardId]: nextP },
          meta: bumpRatingsTodayMeta(prev.meta),
        }
      })
    },
    [updateState]
  )

  const recordWrongSrsChoice = useCallback(
    (cardId, mode) => {
      if (!cardId) return
      updateState((prev) => {
        const prevP = prev.progress?.[cardId]
        const nextP =
          mode === 'sm2' ? recordReviewOutcome(prevP, 'again') : recordShortIntervalReview(prevP, mode)
        return {
          progress: { ...(prev.progress ?? {}), [cardId]: nextP },
          meta: bumpRatingsTodayMeta(prev.meta),
        }
      })
    },
    [updateState]
  )

  const pickWrongInterval = state?.settings?.srsPickWrongInterval ?? true
  const pickCorrectGrade = state?.settings?.srsPickCorrectGrade ?? true

  const grantCardXPOnce = useCallback(
    (card) => {
      const id = card?.id
      if (!id || xpAwardedIdsRef.current.has(id)) return 0
      xpAwardedIdsRef.current.add(id)
      return addCardXP(card)
    },
    [addCardXP]
  )

  const handleWrongOrDontKnow = useCallback(() => {
    if (blitzMode) {
      setWrongCount((c) => c + 1)
      resetStreak()
      setLastCorrect(false)
      setCombo(0)
      setBlitzStatWrong((w) => w + 1)
      wrongCardToRepeatRef.current = null
      const cid = currentCard?.id
      if (cid) recordWrongSrsChoice(cid, 'sm2')
      playUiBeep('firm', soundEnabled)
      if (!reducedMotion) {
        document.documentElement.classList.add('blitz-screen-shake')
        window.setTimeout(() => document.documentElement.classList.remove('blitz-screen-shake'), 280)
      }
      if (currentCard?.kind === 'flash') {
        setFlashRevealed(true)
      }
      setBlitzWrongReviewOpen(true)
      return
    }
    setWrongCount((c) => c + 1)
    resetStreak()
    setLastCorrect(false)
    if (repeatWrongInSession && currentCard) {
      wrongCardToRepeatRef.current = currentCard
      repeatAnchorIndexRef.current = index
    }
    const cid = currentCard?.id
    if (pickWrongInterval && cid) {
      setWrongIntervalOpen(true)
      return
    }
    if (cid) recordWrongSrsChoice(cid, 'sm2')
    startTutorialForCard(studyCard)
  }, [
    studyCard,
    resetStreak,
    startTutorialForCard,
    repeatWrongInSession,
    currentCard,
    index,
    pickWrongInterval,
    recordWrongSrsChoice,
    blitzMode,
    soundEnabled,
    reducedMotion,
  ])

  const handleWrongIntervalPick = useCallback(
    (mode) => {
      setWrongIntervalOpen(false)
      const cid = currentCard?.id
      if (cid) recordWrongSrsChoice(cid, mode)
      startTutorialForCard(studyCard)
    },
    [currentCard?.id, recordWrongSrsChoice, startTutorialForCard, studyCard]
  )

  const handleCorrectGradePick = useCallback(
    (grade) => {
      setCorrectGradeOpen(false)
      const card = studyCard
      if (card?.id) recordSrs(card.id, grade)
      const earned = grantCardXPOnce(card)
      pushXpPop(earned)
      scheduleGoNext(learnNextDelayMs)
    },
    [studyCard, grantCardXPOnce, scheduleGoNext, pushXpPop, recordSrs, learnNextDelayMs]
  )

  const handleAnswer = useCallback(
    (userAnswer) => {
      const correct = checkAnswer(studyCard, userAnswer)
      setLastCorrect(correct)

      if (correct) {
        if (blitzMode) {
          setCombo((c) => {
            const n = c + 1
            setMaxCombo((m) => Math.max(m, n))
            if (!reducedMotion && [3, 5, 8, 10].includes(n)) {
              document.documentElement.classList.add('blitz-screen-shake')
              window.setTimeout(() => document.documentElement.classList.remove('blitz-screen-shake'), 420)
            }
            return n
          })
          setBlitzStatCorrect((x) => x + 1)
          playUiBeep('soft', soundEnabled)
          if (studyCard?.id) recordSrs(studyCard.id, 'good')
          const earned = grantCardXPOnce(studyCard)
          pushXpPop(earned)
          scheduleGoNext(BLITZ_NEXT_CARD_DELAY_MS)
          return
        }
        if (pickCorrectGrade && studyCard?.id) {
          setCorrectGradeOpen(true)
          return
        }
        if (studyCard?.id) recordSrs(studyCard.id, 'good')
        const earned = grantCardXPOnce(studyCard)
        pushXpPop(earned)
        scheduleGoNext(learnNextDelayMs)
      } else {
        handleWrongOrDontKnow()
      }
    },
    [
      studyCard,
      grantCardXPOnce,
      handleWrongOrDontKnow,
      pickCorrectGrade,
      pushXpPop,
      recordSrs,
      scheduleGoNext,
      learnNextDelayMs,
      blitzMode,
      reducedMotion,
      soundEnabled,
    ]
  )

  const handleFlashRevealOnly = useCallback(() => {
    setFlashRevealed(true)
  }, [])

  const handleFlashSelfAssess = useCallback(
    (knewIt) => {
      if (knewIt) {
        setLastCorrect(true)
        if (blitzMode) {
          setCombo((c) => {
            const n = c + 1
            setMaxCombo((m) => Math.max(m, n))
            if (!reducedMotion && [3, 5, 8, 10].includes(n)) {
              document.documentElement.classList.add('blitz-screen-shake')
              window.setTimeout(() => document.documentElement.classList.remove('blitz-screen-shake'), 420)
            }
            return n
          })
          setBlitzStatCorrect((x) => x + 1)
          playUiBeep('soft', soundEnabled)
          if (currentCard?.id) recordSrs(currentCard.id, 'good')
          const earned = grantCardXPOnce(currentCard)
          pushXpPop(earned)
          scheduleGoNext(BLITZ_NEXT_CARD_DELAY_MS)
          return
        }
        if (pickCorrectGrade && currentCard?.id) {
          setCorrectGradeOpen(true)
          return
        }
        if (currentCard?.id) recordSrs(currentCard.id, 'good')
        const earned = grantCardXPOnce(currentCard)
        pushXpPop(earned)
        scheduleGoNext(learnNextDelayMs)
      } else {
        handleWrongOrDontKnow()
      }
    },
    [
      currentCard,
      grantCardXPOnce,
      handleWrongOrDontKnow,
      pickCorrectGrade,
      pushXpPop,
      recordSrs,
      scheduleGoNext,
      learnNextDelayMs,
      blitzMode,
      reducedMotion,
      soundEnabled,
    ]
  )

  const handleDontKnow = useCallback(() => {
    handleWrongOrDontKnow()
  }, [handleWrongOrDontKnow])

  const sessionActiveForPause =
    Boolean(currentCard) &&
    queue.length > 0 &&
    cards.length > 0 &&
    !sessionComplete &&
    !wrongIntervalOpen &&
    !correctGradeOpen &&
    !blitzWrongReviewOpen

  useSessionPauseControls({
    setPaused: setTimerPaused,
    paused: timerPaused,
    keyboardEnabled: sessionActiveForPause && !coachOpen,
    pauseOnHiddenEnabled: sessionActiveForPause && pauseOnTabSwitch,
  })

  if (cards.length > 0 && queue.length > 0 && !currentCard && index < queue.length) {
    return (
      <article className="page lernen lernen--outcome">
        <h1 className="page__h1">Kartenstapel ungültig</h1>
        <p className="page__lead">
          In dieser Auswahl fehlt bei mindestens einer Karte die eindeutige ID. Bitte Quest neu importieren oder andere
          Filter wählen.
        </p>
        <div className="page__actions lernen__outcome-actions">
          <Link to="/" className="btn btn--primary">
            Zur Weltkarte
          </Link>
          <Link to="/ap-schwerpunkte" className="btn btn--ghost">
            AP-Schwerpunkte
          </Link>
        </div>
      </article>
    )
  }

  if (!currentCard && queue.length > 0) {
    if (blitzMode && sessionComplete) {
      return (
        <>
          <BlitzSessionDebrief
            variant="cleared"
            maxCombo={maxCombo}
            correct={blitzStatCorrect}
            wrong={blitzStatWrong}
            secondsTotal={blitzTotalSeconds}
            deckKey={deckKey}
            sessionSearch={sessionSearch}
            locationState={location.state}
            reducedMotion={reducedMotion}
          />
          {focusTimeToast}
        </>
      )
    }
    const lastZone = queue[queue.length - 1]?.pathLabel
    const victoryLine = adventureMode ? getVictoryBeat(lastZone) : null
    return (
      <>
        <article className="page lernen lernen--outcome">
          <h1 className="page__h1">Quest abgeschlossen!</h1>
          <p className="page__lead">
            {queue.length > cards.length ? (
              <>
                Alle {queue.length} Aufgaben dieser Sitzung geschafft – inklusive eingeplanter Wiederholungen nach
                Fehlern. Zeit für die nächste Region oder eine neue Mischung.
              </>
            ) : (
              <>
                Alle {cards.length} Karten durchgearbeitet. Zeit für die nächste Region oder eine neue Mischung.
              </>
            )}
          </p>
          {victoryLine && (
            <blockquote className="lernen__victory-story">
              {victoryLine}
            </blockquote>
          )}
          <div className="page__actions lernen__outcome-actions">
            <Link to="/" className="btn btn--ghost">
              Zum Hub
            </Link>
            <Link
              to={
                modeDue
                  ? lernenSessionPath('?mode=due')
                  : modeWeak
                    ? lernenSessionPath('?mode=weak')
                    : lernenSessionPath(sessionSearch)
              }
              state={location.state}
              className="btn btn--primary"
            >
              Noch eine Runde
            </Link>
            <Link to="/statistik" className="btn btn--ghost">
              Trophy Room
            </Link>
          </div>
        </article>
        {focusTimeToast}
      </>
    )
  }

  if (cards.length === 0) {
    if (modeDue) {
      const bank = state?.cards?.length ?? 0
      return (
        <article className="page lernen lernen--outcome">
          <h1 className="page__h1">Heute fällig</h1>
          <p className="page__lead">
            {bank === 0 ? (
              <>Keine Karten in der Bibliothek.</>
            ) : decodedZone ? (
              <>
                In „{decodedZone}“ ist gerade nichts im Wiederholungs-Rhythmus fällig.{' '}
                <Link to={lernenSessionPath('?mode=due')} className="text-link">
                  Alle Fächer (Rhythmus)
                </Link>{' '}
                oder{' '}
                <Link to="/" className="text-link">
                  Weltkarte
                </Link>
                .
              </>
            ) : dueTotal === 0 ? (
              <>
                Nichts fällig – entweder hast du alles für heute geschafft, oder du startest am besten mit{' '}
                <Link to="/lernen" className="text-link">
                  Enter the Grid
                </Link>
                , damit der Rhythmus Karten einplant.
              </>
            ) : (
              <>
                Für diese Sitzung konnte keine Warteschlange gebaut werden.{' '}
                <Link to={lernenSessionPath('?mode=due')} className="text-link">
                  Erneut versuchen
                </Link>
                .
              </>
            )}
          </p>
          <div className="page__actions lernen__outcome-actions">
            <Link to="/" className="btn btn--primary">
              Zum Hub
            </Link>
            <Link to="/lernen" className="btn btn--ghost">
              Enter the Grid
            </Link>
          </div>
        </article>
      )
    }
    if (modeWeak) {
      const bank = state?.cards?.length ?? 0
      return (
        <article className="page lernen lernen--outcome">
          <h1 className="page__h1">Schwächen bohren</h1>
          <p className="page__lead">
            {bank === 0 ? (
              <>Keine Karten in der Bibliothek.</>
            ) : decodedZone ? (
              <>
                In „{decodedZone}“ liegen keine als schwach erkannten Karten.{' '}
                <Link to={lernenSessionPath('?mode=weak')} className="text-link">
                  Alle Fächer
                </Link>{' '}
                oder{' '}
                <Link to="/lernen" className="text-link">
                  Enter the Grid
                </Link>
                .
              </>
            ) : weakTotal === 0 ? (
              <>
                Noch keine Schwächen im Profil – lerne ein paar Karten und markiere Fehler, dann sammelt sich
                hier automatisch Stoff zum Nachschärfen. Oder nutze{' '}
                <Link to={lernenSessionPath('?mode=due')} className="text-link">
                  Heute fällig
                </Link>
                .
              </>
            ) : (
              <>
                Keine Karten in dieser gefilterten Auswahl.{' '}
                <Link to={lernenSessionPath('?mode=weak')} className="text-link">
                  Ohne Regionsfilter
                </Link>
                .
              </>
            )}
          </p>
          <div className="page__actions lernen__outcome-actions">
            <Link to="/" className="btn btn--primary">
              Zum Hub
            </Link>
            <Link to="/lernen" className="btn btn--ghost">
              Enter the Grid
            </Link>
          </div>
        </article>
      )
    }
    return (
      <article className="page lernen lernen--outcome">
        <h1 className="page__h1">{decodedZone ? 'Keine Karten in dieser Region' : 'Keine Karten'}</h1>
        <p className="page__lead">
          {decodedZone ? (
            <>
              Für „{decodedZone}“ sind in der aktuellen Auswahl keine Karten. Zurück zur{' '}
              <Link to="/" className="text-link">
                Weltkarte
              </Link>{' '}
              oder{' '}
              <Link to="/lernen" className="text-link">
                alle Themen mischen
              </Link>
              .
            </>
          ) : (
            <>
              Wähle eine{' '}
              <Link to="/" className="text-link">
                Region auf der Weltkarte
              </Link>
              , importiere eine Quest im{' '}
              <Link to="/quests" className="text-link">
                Quest Builder
              </Link>{' '}
              oder nutze die Standard-Fragenbank über{' '}
              <Link to="/lernen" className="text-link">
                Lernen
              </Link>
              .
            </>
          )}
        </p>
        <div className="page__actions lernen__outcome-actions">
          <Link to="/" className="btn btn--primary">
            {decodedZone ? 'Zur Weltkarte' : 'Zum Hub'}
          </Link>
          {decodedZone ? (
            <Link to="/lernen" className="btn btn--ghost">
              Alle Themen mischen
            </Link>
          ) : (
            <Link to="/quests" className="btn btn--ghost">
              Quest Builder
            </Link>
          )}
        </div>
      </article>
    )
  }

  if (!studyCard) {
    return (
      <article className="page lernen lernen--outcome">
        <h1 className="page__h1">Keine aktive Karte</h1>
        <p className="page__lead">
          Die Sitzung konnte keine gültige Karte laden. Versuche es über die Weltkarte oder AP-Schwerpunkte erneut.
        </p>
        <div className="page__actions lernen__outcome-actions">
          <Link to="/" className="btn btn--primary">
            Zum Hub
          </Link>
          <Link to="/lernen" className="btn btn--ghost">
            Missions-Hub
          </Link>
        </div>
      </article>
    )
  }

  if (blitzMode && sessionComplete && currentCard) {
    return (
      <>
        <BlitzSessionDebrief
          variant="timeout"
          maxCombo={maxCombo}
          correct={blitzStatCorrect}
          wrong={blitzStatWrong}
          secondsTotal={blitzTotalSeconds}
          deckKey={deckKey}
          sessionSearch={sessionSearch}
          locationState={location.state}
          reducedMotion={reducedMotion}
        />
        {focusTimeToast}
      </>
    )
  }

  return (
    <article className="page lernen lernen--session">
      <div className="lernen__focus-shell">
        {blitzMode && <BlitzStormAmbience combo={combo} reducedMotion={reducedMotion} />}
        <LernenHubMindmap
          className="lern-hub-map--session-bg"
          zonePrefixDecoded={zonePrefixDecoded}
          samplePathLabel={cards[0]?.pathLabel}
          showClusterGhost={showClusterGhost}
          fogOfWarEnabled={fogOfWarEnabled}
          reducedMotion={reducedMotion}
        />
        <div className="lernen__map-controls">
          <label className="lernen__mini-toggle">
            <input type="checkbox" checked={fogOfWarEnabled} onChange={toggleFog} />
            <span>Fog of War</span>
          </label>
          <label className="lernen__mini-toggle">
            <input
              type="checkbox"
              checked={showClusterGhost}
              onChange={(e) => setShowClusterGhost(e.target.checked)}
            />
            <span>Cluster-Gitter</span>
          </label>
        </div>
        <div className="lernen__layout lernen__layout--session">
          <section className="lernen__main">
            <FloatingXPPops pops={xpPops} onRemove={removeXpPop} />
            {!timerPaused && modeDue && (
              <p className="lernen__mode-eyebrow" role="status">
                Lernmodus · Rhythmus · Heute fällig · {dueTotal} in der Warteschlange insgesamt
              </p>
            )}
            {!timerPaused && modeWeak && (
              <p className="lernen__mode-eyebrow lernen__mode-eyebrow--weak" role="status">
                Lernmodus · Fokus · Schwächen bohren · {weakTotal} Karten mit Lücken im Profil
              </p>
            )}
            {!timerPaused && blitzMode && (
              <p className="lernen__mode-eyebrow lernen__mode-eyebrow--blitz" role="status">
                Blitz-Sturm · {blitzTotalSeconds}s · Kette & Tempo · SRS vereinfacht (kein Stufen-Dialog)
              </p>
            )}
            {!timerPaused && !blitzMode && !modeDue && !modeWeak && (
              <p className="lernen__mode-eyebrow lernen__mode-eyebrow--learn" role="status">
                Lernmodus · Tutorials & Soforthilfe aktiv
              </p>
            )}
            {!timerPaused && !blitzMode && contentLayer !== 'all' && (
              <p className="lernen__mode-eyebrow lernen__mode-eyebrow--layer" role="status">
                Themen-Filter ·{' '}
                {contentLayer === 'ap1'
                  ? 'AP1 & Prüfungsbank (ohne AP2-Pfade)'
                  : 'nur AP2-Pfade'}
                {layerQs ? ' · aus URL' : ''}
              </p>
            )}
            {!timerPaused && (
              <AdventureHud
                enabled={adventureMode}
                pathLabel={currentCard?.pathLabel}
                cardIndex={index}
                totalCards={queue.length}
                introDismissed={adventureIntroDismissed}
                onDismissIntro={() => setAdventureIntroDismissed(true)}
                reducedMotion={reducedMotion}
              />
            )}
            {!timerPaused && !blitzMode && (
              <p className="lernen__coach-hint" aria-hidden={coachOpen || wrongIntervalOpen}>
                Bei Fehler oder „Weiß ich nicht“: zuerst Wiederhol-Intervall, dann Hilfe-Tutorial
                {repeatWrongInSession ? ' – danach kommt die Karte noch einmal (ohne zweites XP).' : '.'}
              </p>
            )}
            {!timerPaused && blitzMode && (
              <p className="lernen__coach-hint lernen__coach-hint--blitz" aria-hidden={coachOpen}>
                Fehler: richtige Antwort nachlesen, Timer steht – danach „Weiter“. Kette bricht wie zuvor.
              </p>
            )}
            <div className="lernen__deck-assembly">
              <LearnSessionHud
                remainingSeconds={remainingSeconds}
                totalSeconds={blitzMode ? blitzTotalSeconds : pomodoroSeconds}
                wrongCount={wrongCount}
                paused={timerPaused}
                onTogglePause={() => setTimerPaused((p) => !p)}
                cardIndex={index}
                queueLength={queue.length}
                level={level}
                levelTitle={levelTitle}
                xpProgress={xpProgress}
                xpToNext={xpToNext}
                xpTotal={xp}
                blitzMode={blitzMode}
                combo={combo}
              />
              <div
                className={`lernen__card-wrap lernen__cyber-deck${coachOpen || wrongIntervalOpen || correctGradeOpen || blitzWrongReviewOpen ? ' lernen__card-wrap--dimmed' : ''}`}
              >
                <div className={`lernen__card-stack${timerPaused ? ' lernen__card-stack--paused' : ''}`}>
                  <div className="lernen__card-slot-rail">
                    <div className="lernen__card-slot-groove lernen__card-slot-groove--top" aria-hidden />
                    <div className="lernen__card-slot-viewport">
                      <div
                        className={`lernen__card-swap ${slotClass}${slotPhase !== 'stable' ? ' lernen__card-swap--slot-locked' : ''}`}
                        onAnimationEnd={onSlotAnimationEnd}
                        aria-hidden={timerPaused}
                      >
                        <div
                          key={String(slotRenderCard?.id ?? currentCard?.id ?? `i-${index}`)}
                          className="lernen__card-swap-inner"
                        >
                          <CardRenderer
                            card={slotRenderCard}
                            onAnswer={handleAnswer}
                            onReveal={handleFlashRevealOnly}
                            onFlashSelfAssess={handleFlashSelfAssess}
                            onDontKnow={handleDontKnow}
                            revealed={flashRevealed}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="lernen__card-slot-groove lernen__card-slot-groove--bottom" aria-hidden />
                  </div>
                  {timerPaused && <StudyPauseVeil variant="learn" onResume={() => setTimerPaused(false)} />}
                </div>
              </div>
            </div>
            {wrongIntervalOpen && currentCard && (
              <SrsWrongIntervalPanel
                pathLabel={currentCard.pathLabel}
                onPick={handleWrongIntervalPick}
                reducedMotion={reducedMotion}
              />
            )}
            {correctGradeOpen && studyCard && (
              <SrsCorrectGradePanel
                pathLabel={studyCard.pathLabel}
                onPick={handleCorrectGradePick}
                reducedMotion={reducedMotion}
              />
            )}
            {blitzWrongReviewOpen && studyCard && (
              <BlitzWrongReviewPanel
                pathLabel={studyCard.pathLabel}
                correctText={getCorrectAnswerText(studyCard)}
                reducedMotion={reducedMotion}
                onContinue={finishBlitzWrongReview}
              />
            )}
          </section>
        </div>
      </div>
      <CardFeedback correct={lastCorrect} soundEnabled={soundEnabled} reducedMotion={reducedMotion} />
      {focusTimeToast}
      <TutorialCoach
        open={coachOpen}
        title={coachContent.title}
        steps={coachContent.steps}
        footnote={coachContent.footnote}
        onComplete={finishTutorialAndAdvance}
        reducedMotion={reducedMotion}
      />
    </article>
  )
}
