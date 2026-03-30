import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAppStore } from '../context/AppStore.jsx'
import { useGamification } from '../context/GamificationContext.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { useSessionPauseControls } from '../hooks/useSessionPauseControls.js'
import { CardRenderer } from './components/CardRenderer.jsx'
import { CardFeedback } from '../components/CardFeedback.jsx'
import { StudyPauseVeil } from '../components/StudyPauseVeil.jsx'
import { gradeCardAnswer, getCorrectAnswerText } from '../lib/study/gradeCardAnswer.js'
import { PartyAnswerReview } from '../components/PartyAnswerReview.jsx'
import { computeCardXP } from '../lib/gamification/PlayerState.js'
import {
  filterGradableCards,
  filterGradableByKind,
  applyPartyTaskFilter,
  buildCardQueueCyclic,
  buildTurnSequence,
  defaultPlayerName,
  collectPathLabels,
  countByPathLabel,
} from '../lib/party/lernAbenteuerLogic.js'
import { playLevelUpFanfare } from '../lib/audio/playLevelUpFanfare.js'
import {
  appendHallOfFame,
  readHallOfFame,
  subscribeLabHallChanged,
  topByWinnerScore,
} from '../lib/party/lernAbenteuerHallOfFame.js'
import { tryMarkPartyXpGranted } from '../lib/party/lernAbenteuerPartyXp.js'
import { PARTY_COMPLETE_XP } from '../lib/gamification/constants.js'
import './LernAbenteuer.css'

const MIN_P = 2
const MAX_P = 8
const ROUND_OPTIONS = [2, 3, 4, 5, 6]
const TIMER_OPTIONS = [
  { value: 0, label: 'Aus' },
  { value: 30, label: '30 s' },
  { value: 45, label: '45 s' },
  { value: 60, label: '60 s' },
  { value: 90, label: '90 s' },
]

const LAB_LOBBY_STORAGE_KEY = 'ihk-lernabenteuer-lobby-prefs'
const ALLOWED_TIMER_SECONDS = new Set(TIMER_OPTIONS.map((t) => t.value))

const TASK_STYLE_OPTIONS = [
  { value: 'all', label: 'Alle Typen (inkl. Subnetting & Zahlensysteme)' },
  { value: 'tap_only', label: 'Nur Antippen – MC, Karten, Reihenfolge, Zuordnung' },
  { value: 'recall', label: 'Begriffe – nur Karteikarten & Multiple Choice' },
  {
    value: 'full_practice',
    label: 'Üben ohne Rechner-Fokus – ohne Subnetting/Binär (Rest bleibt)',
  },
]

const REVIEW_AUTO_ADVANCE_MS = 14000

const TASK_STYLE_SESSION_SUFFIX = {
  all: '',
  tap_only: ' · Schnell antippen',
  recall: ' · Begriffe üben',
  full_practice: ' · Ohne Subnetting/Binär',
}

/** Zwei Teams: Spieler 1,3,5… vs 2,4,6… (Reihenfolge in der Crew-Liste) */
const LAB_TEAMS = [
  { label: 'Team Sonne', short: 'Sonne', barClass: 'lab-team-scores__col--a' },
  { label: 'Team Mond', short: 'Mond', barClass: 'lab-team-scores__col--b' },
]

function playerTeamIndex(i) {
  return i % 2
}

/** Feste Farben für bis zu 8 Helden (HSL nur Hue) */
const PLAYER_HUES = [38, 265, 168, 12, 199, 320, 84, 210]

export function LernAbenteuerPage() {
  const { state } = useAppStore()
  const { addXP } = useGamification()
  const soundEnabled = state?.settings?.soundEffectsEnabled ?? true
  const reducedMotion = state?.settings?.reducedMotion ?? false
  const pauseOnTabSwitch = state?.settings?.pauseOnTabSwitch ?? true

  const [phase, setPhase] = useState('lobby')
  const [playerNames, setPlayerNames] = useState([defaultPlayerName(0), defaultPlayerName(1)])
  const [roundsPerPlayer, setRoundsPerPlayer] = useState(3)
  const [pathLabelFilter, setPathLabelFilter] = useState('')
  const [kindFilter, setKindFilter] = useState('') // '' | 'mc' | 'flash'
  const [secondsPerTurn, setSecondsPerTurn] = useState(0)
  const [teamMode, setTeamMode] = useState(false)
  const [taskStyle, setTaskStyle] = useState('all')
  const [sessionThemeLabel, setSessionThemeLabel] = useState('')
  const [, bumpHallList] = useState(0)
  const [hofNotice, setHofNotice] = useState(null)
  const [partyXpNotice, setPartyXpNotice] = useState(null)

  const [turnSequence, setTurnSequence] = useState([])
  const [cardQueue, setCardQueue] = useState([])
  const [turnStep, setTurnStep] = useState(0)
  const [stats, setStats] = useState([])
  const [flashRevealed, setFlashRevealed] = useState(false)
  const [lastCorrect, setLastCorrect] = useState(false)
  const [pointsToast, setPointsToast] = useState(null)
  const [paused, setPaused] = useState(false)
  const [busy, setBusy] = useState(false)
  const [questionVisible, setQuestionVisible] = useState(false)
  const [turnSecondsLeft, setTurnSecondsLeft] = useState(null)
  const [wrongPulse, setWrongPulse] = useState(0)
  const [copyStatus, setCopyStatus] = useState(null)
  const [lobbyPrefsLoaded, setLobbyPrefsLoaded] = useState(false)
  const [turnReview, setTurnReview] = useState(null)
  const reviewIsLastRef = useRef(false)
  const reviewActiveRef = useRef(false)
  const answerLockRef = useRef(false)
  const sessionIdRef = useRef('')
  const sessionRoundsRef = useRef(3)
  const revealBtnRef = useRef(null)
  const currentCardRef = useRef(null)
  const applyTurnScoringRef = useRef(null)
  const resultsFanfarePlayedRef = useRef(false)
  /** Timer: bei Pause zwischengespeichert, gleiche Frage = gleiche Restzeit */
  const turnTimerStateRef = useRef({ turnStep: -1, cardId: '', left: 0 })

  const totalTurns = turnSequence.length

  const gradableAll = useMemo(() => filterGradableCards(state?.cards ?? []), [state?.cards])
  const gradableAfterKindOnly = useMemo(
    () => filterGradableByKind(state?.cards ?? [], kindFilter),
    [state?.cards, kindFilter],
  )
  const gradableForLobby = useMemo(() => {
    return applyPartyTaskFilter(gradableAfterKindOnly, taskStyle)
  }, [gradableAfterKindOnly, taskStyle])
  const pathLabelOptions = useMemo(() => collectPathLabels(gradableForLobby), [gradableForLobby])
  const labelCounts = useMemo(() => countByPathLabel(gradableForLobby), [gradableForLobby])
  const filteredPool = useMemo(() => {
    if (!pathLabelFilter) return gradableForLobby
    return gradableForLobby.filter((c) => c.pathLabel === pathLabelFilter)
  }, [gradableForLobby, pathLabelFilter])

  const hallTop = topByWinnerScore(readHallOfFame(), 6)

  useEffect(() => subscribeLabHallChanged(() => bumpHallList((e) => e + 1)), [])

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LAB_LOBBY_STORAGE_KEY)
      if (raw) {
        const p = JSON.parse(raw)
        if (typeof p.roundsPerPlayer === 'number' && ROUND_OPTIONS.includes(p.roundsPerPlayer)) {
          setRoundsPerPlayer(p.roundsPerPlayer)
        }
        if (typeof p.secondsPerTurn === 'number' && ALLOWED_TIMER_SECONDS.has(p.secondsPerTurn)) {
          setSecondsPerTurn(p.secondsPerTurn)
        }
        if (p.kindFilter === '' || p.kindFilter === 'mc' || p.kindFilter === 'flash') {
          setKindFilter(p.kindFilter)
        }
        if (typeof p.pathLabelFilter === 'string') {
          setPathLabelFilter(p.pathLabelFilter)
        }
        if (TASK_STYLE_OPTIONS.some((o) => o.value === p.taskStyle)) {
          setTaskStyle(p.taskStyle)
        }
        if (typeof p.teamMode === 'boolean') {
          setTeamMode(p.teamMode)
        }
        if (
          Array.isArray(p.playerNames) &&
          p.playerNames.length >= MIN_P &&
          p.playerNames.length <= MAX_P &&
          p.playerNames.every((x) => typeof x === 'string' && x.length <= 32)
        ) {
          setPlayerNames(p.playerNames)
        }
      }
    } catch {
      /* ignore */
    }
    setLobbyPrefsLoaded(true)
  }, [])

  useEffect(() => {
    if (!lobbyPrefsLoaded || phase !== 'lobby') return
    try {
      sessionStorage.setItem(
        LAB_LOBBY_STORAGE_KEY,
        JSON.stringify({
          roundsPerPlayer,
          secondsPerTurn,
          kindFilter,
          pathLabelFilter,
          taskStyle,
          teamMode,
          playerNames,
        }),
      )
    } catch {
      /* Speicher voll / private mode */
    }
  }, [
    lobbyPrefsLoaded,
    phase,
    roundsPerPlayer,
    secondsPerTurn,
    kindFilter,
    pathLabelFilter,
    taskStyle,
    teamMode,
    playerNames,
  ])

  useEffect(() => {
    if (!pathLabelFilter || pathLabelOptions.length === 0) return
    if (!pathLabelOptions.includes(pathLabelFilter)) {
      setPathLabelFilter('')
    }
  }, [pathLabelOptions, pathLabelFilter])

  useEffect(() => {
    if (!pointsToast?.id) return undefined
    const t = window.setTimeout(() => setPointsToast(null), 1400)
    return () => window.clearTimeout(t)
  }, [pointsToast?.id])

  useEffect(() => {
    if (phase === 'lobby') {
      setHofNotice(null)
      setPartyXpNotice(null)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'results' || !stats.length) return
    const sid = sessionIdRef.current
    if (!sid) return
    const sorted = [...stats].sort((a, b) => b.score - a.score || b.correct - a.correct)
    const winner = sorted[0]
    const ok = appendHallOfFame({
      sessionId: sid,
      at: new Date().toISOString(),
      filterLabel: sessionThemeLabel || 'Alle Themen',
      playerCount: stats.length,
      roundsPerPlayer: sessionRoundsRef.current,
      winnerName: winner?.name ?? '—',
      winnerScore: winner?.score ?? 0,
      standings: sorted.map((s) => ({ name: s.name, score: s.score })),
    })
    if (ok) {
      setHofNotice('saved')
    } else {
      const dup = readHallOfFame().some((e) => e.sessionId === sid)
      setHofNotice((prev) => {
        if (prev === 'saved') return prev
        return dup ? 'dup' : 'fail'
      })
    }

    if (tryMarkPartyXpGranted(sid)) {
      addXP(PARTY_COMPLETE_XP)
      setPartyXpNotice(PARTY_COMPLETE_XP)
    }
  }, [phase, stats, sessionThemeLabel, addXP])

  useDocumentTitle(
    phase === 'lobby'
      ? 'LernAbenteuer'
      : phase === 'results'
        ? 'LernAbenteuer · Highscore'
        : 'LernAbenteuer · Runde'
  )

  const currentPlayerIndex = turnSequence[turnStep] ?? 0
  const currentCard = cardQueue[turnStep]
  const currentHue = PLAYER_HUES[currentPlayerIndex % PLAYER_HUES.length]

  const sortedResults = useMemo(() => {
    if (!stats.length) return []
    return stats
      .map((s, i) => ({
        index: i,
        name: s.name,
        score: s.score,
        correct: s.correct,
        wrong: s.wrong,
        hue: PLAYER_HUES[i % PLAYER_HUES.length],
        teamId: playerTeamIndex(i),
      }))
      .sort((a, b) => b.score - a.score || b.correct - a.correct)
  }, [stats])

  const teamTotals = useMemo(() => {
    if (!teamMode || !stats.length) return null
    const rows = LAB_TEAMS.map((t, tid) => ({
      teamId: tid,
      label: t.label,
      short: t.short,
      barClass: t.barClass,
      score: 0,
      correct: 0,
      wrong: 0,
    }))
    stats.forEach((s, i) => {
      const tid = playerTeamIndex(i)
      rows[tid].score += s.score
      rows[tid].correct += s.correct
      rows[tid].wrong += s.wrong
    })
    return [...rows].sort((a, b) => b.score - a.score || b.correct - a.correct)
  }, [teamMode, stats])

  const addPlayer = useCallback(() => {
    setPlayerNames((n) => (n.length >= MAX_P ? n : [...n, defaultPlayerName(n.length)]))
  }, [])

  const removePlayer = useCallback(() => {
    setPlayerNames((n) => (n.length <= MIN_P ? n : n.slice(0, -1)))
  }, [])

  const updateName = useCallback((i, v) => {
    setPlayerNames((n) => {
      const next = [...n]
      next[i] = v
      return next
    })
  }, [])

  const startAdventure = useCallback(() => {
    let pool = filterGradableByKind(state?.cards ?? [], kindFilter)
    pool = applyPartyTaskFilter(pool, taskStyle)
    if (pathLabelFilter) pool = pool.filter((c) => c.pathLabel === pathLabelFilter)
    if (!pool.length) return

    const n = playerNames.length
    const seq = buildTurnSequence(n, roundsPerPlayer)
    const queue = buildCardQueueCyclic(pool, seq.length)
    if (queue.length < seq.length) return

    const trimmedNames = playerNames.map((name, i) => {
      const t = name.trim()
      return t || defaultPlayerName(i)
    })

    sessionIdRef.current =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `lab-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    sessionRoundsRef.current = roundsPerPlayer
    const kindSuffix =
      kindFilter === 'mc' ? ' · Nur MC' : kindFilter === 'flash' ? ' · Nur Karteikarten' : ''
    const teamSuffix = teamMode ? ' · Team-Modus' : ''
    const taskSuffix = TASK_STYLE_SESSION_SUFFIX[taskStyle] ?? ''
    setSessionThemeLabel(
      (pathLabelFilter ? pathLabelFilter : 'Alle Themen') + kindSuffix + taskSuffix + teamSuffix,
    )

    setStats(
      trimmedNames.map((name) => ({
        name,
        score: 0,
        streak: 0,
        correct: 0,
        wrong: 0,
      }))
    )
    setTurnSequence(seq)
    setCardQueue(queue)
    setTurnStep(0)
    setFlashRevealed(false)
    setLastCorrect(false)
    setPointsToast(null)
    setQuestionVisible(false)
    setTurnSecondsLeft(null)
    setWrongPulse(0)
    setTurnReview(null)
    reviewActiveRef.current = false
    answerLockRef.current = false
    setPhase('play')
  }, [playerNames, roundsPerPlayer, pathLabelFilter, kindFilter, taskStyle, teamMode, state?.cards])

  const proceedAfterReview = useCallback(() => {
    if (!reviewActiveRef.current) return
    reviewActiveRef.current = false
    setTurnReview(null)
    const isLast = reviewIsLastRef.current
    if (isLast) {
      setPhase('results')
    } else {
      setTurnStep((s) => s + 1)
    }
    setFlashRevealed(false)
    setLastCorrect(false)
    setBusy(false)
    answerLockRef.current = false
    setTurnSecondsLeft(null)
  }, [])

  const applyTurnScoring = useCallback(
    (correct, card, userAnswer = null) => {
      const pIdx = turnSequence[turnStep]
      const base = computeCardXP(card, 0)
      const isLast = turnStep >= cardQueue.length - 1
      reviewIsLastRef.current = isLast

      setBusy(true)
      setStats((prev) => {
        const next = prev.map((s) => ({ ...s }))
        const s = next[pIdx]
        let earned = 0
        if (correct) {
          const nextStreak = s.streak + 1
          const streakBonus = Math.min((nextStreak - 1) * 4, 28)
          earned = base + streakBonus
          s.score += earned
          s.correct += 1
          s.streak = nextStreak
          if (earned > 0) {
            window.setTimeout(() => setPointsToast({ player: pIdx, amount: earned, id: Date.now() }), 0)
          }
        } else {
          s.wrong += 1
          s.streak = 0
        }
        return next
      })

      setLastCorrect(correct)
      if (!correct) setWrongPulse((x) => x + 1)
      setTurnSecondsLeft(null)

      reviewActiveRef.current = true
      setTurnReview({
        correct,
        card,
        userAnswer,
        correctText: getCorrectAnswerText(card),
        isLast,
      })
    },
    [turnSequence, turnStep, cardQueue.length],
  )

  useEffect(() => {
    applyTurnScoringRef.current = applyTurnScoring
  }, [applyTurnScoring])

  useEffect(() => {
    if (!turnReview || paused || reducedMotion) return undefined
    const id = window.setTimeout(() => proceedAfterReview(), REVIEW_AUTO_ADVANCE_MS)
    return () => window.clearTimeout(id)
  }, [turnReview, paused, reducedMotion, proceedAfterReview])

  useEffect(() => {
    currentCardRef.current = currentCard
  }, [currentCard])

  useEffect(() => {
    if (phase !== 'results') {
      if (phase === 'lobby') resultsFanfarePlayedRef.current = false
      return
    }
    if (resultsFanfarePlayedRef.current || !soundEnabled || reducedMotion) return
    resultsFanfarePlayedRef.current = true
    playLevelUpFanfare()
  }, [phase, soundEnabled, reducedMotion])

  useEffect(() => {
    if (phase !== 'play') return
    setQuestionVisible(false)
    setFlashRevealed(false)
    setTurnSecondsLeft(null)
    turnTimerStateRef.current = { turnStep: -1, cardId: '', left: 0 }
  }, [phase, turnStep])

  useEffect(() => {
    if (phase !== 'play' || questionVisible || busy) return
    const id = window.requestAnimationFrame(() => revealBtnRef.current?.focus())
    return () => window.cancelAnimationFrame(id)
  }, [phase, questionVisible, busy, turnStep])

  useEffect(() => {
    if (
      phase !== 'play' ||
      !questionVisible ||
      paused ||
      busy ||
      turnReview ||
      secondsPerTurn <= 0 ||
      !currentCard?.id
    ) {
      return undefined
    }
    const cardId = currentCard.id
    const step = turnStep
    const prev = turnTimerStateRef.current
    let left =
      prev.turnStep === step && prev.cardId === cardId && prev.left > 0 ? prev.left : secondsPerTurn
    turnTimerStateRef.current = { turnStep: step, cardId, left }
    setTurnSecondsLeft(left)

    const interval = window.setInterval(() => {
      const cur = turnTimerStateRef.current
      if (cur.turnStep !== step || cur.cardId !== cardId) return
      const next = cur.left - 1
      cur.left = next
      setTurnSecondsLeft(next)
      if (next <= 0) {
        window.clearInterval(interval)
        if (!answerLockRef.current && currentCardRef.current?.id === cardId) {
          answerLockRef.current = true
          applyTurnScoringRef.current?.(false, currentCardRef.current, null)
        }
      }
    }, 1000)
    return () => window.clearInterval(interval)
  }, [phase, questionVisible, paused, busy, turnReview, secondsPerTurn, turnStep, currentCard?.id])

  const handleRevealQuestion = useCallback(() => {
    setQuestionVisible(true)
  }, [])

  const pickRandomTheme = useCallback(() => {
    const labels = pathLabelOptions.filter((l) => (labelCounts.get(l) ?? 0) > 0)
    if (labels.length === 0) return
    setPathLabelFilter(labels[Math.floor(Math.random() * labels.length)])
  }, [pathLabelOptions, labelCounts])

  const buildResultsExportText = useCallback(() => {
    if (!sortedResults.length) return ''
    const lines = [
      `LernAbenteuer · ${sessionThemeLabel || 'Partie'}`,
      new Date().toLocaleString('de-DE'),
      '',
      ...sortedResults.map((r, i) => {
        const teamBit =
          teamMode && r.teamId != null ? ` [${LAB_TEAMS[r.teamId]?.short ?? r.teamId}]` : ''
        return `${i + 1}. ${r.name}${teamBit} — ${r.score} P (${r.correct} richtig / ${r.wrong} falsch)`
      }),
    ]
    if (teamMode && teamTotals?.length) {
      lines.push('', '— Teams —')
      teamTotals.forEach((t, i) => {
        lines.push(`${i + 1}. ${t.label}: ${t.score} P (${t.correct} richtig / ${t.wrong} falsch)`)
      })
    }
    return `${lines.join('\n')}\n`
  }, [sortedResults, sessionThemeLabel, teamMode, teamTotals])

  const copyResultsText = useCallback(async () => {
    const text = buildResultsExportText()
    if (!text) return
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('ok')
    } catch {
      setCopyStatus('fail')
    }
    window.setTimeout(() => setCopyStatus(null), 2800)
  }, [buildResultsExportText])

  const downloadResultsText = useCallback(() => {
    const text = buildResultsExportText()
    if (!text) return
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')
    a.href = url
    a.download = `lernabenteuer-ergebnis-${stamp}.txt`
    a.rel = 'noopener'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    setCopyStatus('dl')
    window.setTimeout(() => setCopyStatus(null), 2000)
  }, [buildResultsExportText])

  const handleAnswer = useCallback(
    (userAnswer) => {
      if (answerLockRef.current || paused || turnReview || !currentCard || !questionVisible) return
      answerLockRef.current = true
      const correct = gradeCardAnswer(currentCard, userAnswer, { learnFlash: false })
      applyTurnScoring(correct, currentCard, userAnswer)
    },
    [paused, turnReview, currentCard, questionVisible, applyTurnScoring],
  )

  const handleFlashReveal = useCallback(() => {
    if (answerLockRef.current || paused || turnReview || !questionVisible) return
    setFlashRevealed(true)
  }, [paused, turnReview, questionVisible])

  const handlePassTurn = useCallback(() => {
    if (answerLockRef.current || paused || busy || turnReview || !currentCard || !questionVisible) return
    answerLockRef.current = true
    applyTurnScoring(false, currentCard, null)
  }, [paused, busy, turnReview, currentCard, questionVisible, applyTurnScoring])

  useSessionPauseControls({
    setPaused,
    paused,
    keyboardEnabled: phase === 'play' && !busy,
    pauseOnHiddenEnabled: phase === 'play' && pauseOnTabSwitch,
  })

  const poolEmpty = gradableAll.length === 0
  const noPlayableLobby = !poolEmpty && gradableForLobby.length === 0
  const kindBlocksAll = noPlayableLobby && gradableAfterKindOnly.length === 0 && kindFilter
  const taskBlocksAll = noPlayableLobby && gradableAfterKindOnly.length > 0 && taskStyle !== 'all'
  const filterEmpty = !poolEmpty && !noPlayableLobby && filteredPool.length === 0
  const startDisabled = poolEmpty || noPlayableLobby || filterEmpty

  if (phase === 'lobby') {
    return (
      <article className="page lern-abenteuer lern-abenteuer--lobby">
        <div className="lab-ambient" aria-hidden />
        <header className="lab-header">
          <p className="page__eyebrow lab-eyebrow">Mehrspieler · Hot Seat</p>
          <h1 className="page__h1 lab-title">LernAbenteuer</h1>
          <p className="page__lead lab-lead">
            Bis zu acht Lernende, abwechselnd am Zug – fair bewertet, am Ende der große Highscore.
            Eine Runde pro Person nacheinander; dann die nächste Runde. Alle spielen an einem Gerät (Hot Seat).
            Fragen kommen in <strong>gemischten Voll-Durchläufen</strong> aus dem Pool (jede Karte einmal pro Runde
            durch den Pool, dann neu mischen) – weniger doppelte Treffer direkt hintereinander. Optional: erst
            Handoff-Screen, dann Frage; Zeitlimit zählt ab dem Einblenden. Partie-Punkte zählen nur im Wettkampf.
            Nach jedem abgeschlossenen Abenteuer gibt es einmalig <strong>+{PARTY_COMPLETE_XP} Profil-XP</strong>{' '}
            (pro Partie nur einmal, auch bei erneutem Laden). Die Bestenliste liegt nur lokal in diesem Browser.
            Thema, Fragearten, Zeitlimit, Rundenanzahl, optional Team-Modus und Spielernamen werden in dieser
            Browser-Sitzung gemerkt.
          </p>
        </header>

        {poolEmpty ? (
          <div className="lab-panel lab-panel--warn">
            <p>Es sind keine bewertbaren Karten in der Bibliothek. Bitte zuerst Standard-Quest oder Import nutzen.</p>
            <Link to="/quests" className="btn btn--primary">
              Quest Builder
            </Link>
          </div>
        ) : (
          <>
            <section className="lab-panel" aria-labelledby="lab-theme-title">
              <h2 id="lab-theme-title" className="lab-panel__h">
                Thema
              </h2>
              <p className="lab-panel__hint">
                Wie auf der Weltkarte: nur Karten aus einem Fach – oder die ganze Mischung.
                {pathLabelFilter ? (
                  <>
                    {' '}
                    Aktuell <strong>{filteredPool.length}</strong> bewertbare Karten in „{pathLabelFilter}“.
                  </>
                ) : (
                  <>
                    {' '}
                    Insgesamt <strong>{gradableForLobby.length}</strong> bewertbare Karten
                    {kindFilter === 'mc'
                      ? ' (nur Multiple Choice)'
                      : kindFilter === 'flash'
                        ? ' (nur Karteikarten)'
                        : ''}
                    .
                  </>
                )}
              </p>
              <label className="lab-select-wrap">
                <span className="lab-select-label">Fragen aus</span>
                <select
                  className="lab-select"
                  value={pathLabelFilter}
                  onChange={(e) => setPathLabelFilter(e.target.value)}
                >
                  <option value="">Alle Themen (Mischung)</option>
                  {pathLabelOptions.map((label) => (
                    <option key={label} value={label}>
                      {label} ({labelCounts.get(label) ?? 0})
                    </option>
                  ))}
                </select>
              </label>
              <div className="lab-theme-tools">
                <button type="button" className="btn btn--ghost lab-random-theme" onClick={pickRandomTheme}>
                  Zufälliges Thema wählen
                </button>
              </div>
              {filterEmpty && (
                <p className="lab-filter-warn" role="alert">
                  In diesem Thema gibt es keine bewertbaren Karten – bitte anderes Thema wählen.
                </p>
              )}
            </section>

            <section className="lab-panel" aria-labelledby="lab-modus-title">
              <h2 id="lab-modus-title" className="lab-panel__h">
                Fragearten &amp; Tempo
              </h2>
              <p className="lab-panel__hint">
                MC und Karteikarten sind für schnelle Runden ideal. Unter „Aufgaben fürs Lernen“ kannst du z. B.
                Rechner-Aufgaben ausblenden oder nur Begriffe üben – die Lobby-Zahlen passen sich sofort an.
              </p>
              <label className="lab-select-wrap">
                <span className="lab-select-label">Fragearten</span>
                <select
                  className="lab-select"
                  value={kindFilter}
                  onChange={(e) => setKindFilter(e.target.value)}
                >
                  <option value="">Alle bewertbaren Typen</option>
                  <option value="mc">Nur Multiple Choice</option>
                  <option value="flash">Nur Karteikarten (Flash)</option>
                </select>
              </label>
              <label className="lab-select-wrap">
                <span className="lab-select-label">Aufgaben fürs Lernen</span>
                <select
                  className="lab-select"
                  value={taskStyle}
                  onChange={(e) => setTaskStyle(e.target.value)}
                >
                  {TASK_STYLE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="lab-select-wrap">
                <span className="lab-select-label">Zeitlimit (ab „Frage einblenden“)</span>
                <select
                  className="lab-select"
                  value={String(secondsPerTurn)}
                  onChange={(e) => setSecondsPerTurn(Number(e.target.value))}
                >
                  {TIMER_OPTIONS.map((o) => (
                    <option key={o.value} value={String(o.value)}>
                      {o.label}
                      {o.value > 0 ? ' · dann „falsch“' : ''}
                    </option>
                  ))}
                </select>
              </label>
              {secondsPerTurn > 0 && (
                <p className="lab-panel__hint lab-panel__hint--accent">
                  Ist die Zeit um, zählt die Frage automatisch als falsch (Hot-Seat bleibt fair). Bei Pause bleibt
                  der Countdown stehen.
                </p>
              )}
              {kindBlocksAll && (
                <p className="lab-filter-warn" role="alert">
                  Für diese Frageart gibt es keine Karten – bitte „Alle Typen“ oder andere Quest wählen.
                </p>
              )}
              {taskBlocksAll && (
                <p className="lab-filter-warn" role="alert">
                  Mit diesem Aufgaben-Stil bleibt im aktuellen Set nichts übrig – anderen Stil wählen oder
                  Fragearten/Thema anpassen.
                </p>
              )}
              {noPlayableLobby && !kindBlocksAll && !taskBlocksAll && (
                <p className="lab-filter-warn" role="alert">
                  Es gibt keine passenden Karten für die aktuelle Kombination aus Filtern.
                </p>
              )}
              <label className="lab-team-toggle">
                <input
                  type="checkbox"
                  checked={teamMode}
                  onChange={(e) => setTeamMode(e.target.checked)}
                />
                <span>
                  <strong>Team-Modus</strong> – zwei Teams nach Listenplatz: ungerade Plätze ({LAB_TEAMS[0].label}),
                  gerade Plätze ({LAB_TEAMS[1].label}). Team-Punkte werden addiert.
                </span>
              </label>
            </section>

            <section className="lab-panel" aria-labelledby="lab-players-title">
              <h2 id="lab-players-title" className="lab-panel__h">
                Crew ({playerNames.length} / {MAX_P})
              </h2>
              <p className="lab-panel__hint">Namen eintragen – am Zug sieht nur diese Person die Aufgabe.</p>
              <ul className="lab-players">
                {playerNames.map((name, i) => (
                  <li key={i} className="lab-player" style={{ '--lab-h': PLAYER_HUES[i % PLAYER_HUES.length] }}>
                    <span className="lab-player__badge" aria-hidden>
                      {i + 1}
                    </span>
                    {teamMode && (
                      <span className={`lab-player__team lab-player__team--${playerTeamIndex(i)}`}>
                        {LAB_TEAMS[playerTeamIndex(i)].short}
                      </span>
                    )}
                    <label className="lab-player__label">
                      <span className="visually-hidden">Name Spieler {i + 1}</span>
                      <input
                        className="lab-player__input"
                        value={name}
                        onChange={(e) => updateName(i, e.target.value)}
                        maxLength={24}
                        autoComplete="nickname"
                      />
                    </label>
                  </li>
                ))}
              </ul>
              <div className="lab-player-actions">
                <button type="button" className="btn btn--ghost" onClick={removePlayer} disabled={playerNames.length <= MIN_P}>
                  Weniger
                </button>
                <button type="button" className="btn btn--ghost" onClick={addPlayer} disabled={playerNames.length >= MAX_P}>
                  Platz für mehr (+1)
                </button>
              </div>
            </section>

            <section className="lab-panel" aria-labelledby="lab-rounds-title">
              <h2 id="lab-rounds-title" className="lab-panel__h">
                Runden pro Person
              </h2>
              <p className="lab-panel__hint">
                Gesamtfragen = {playerNames.length} × Auswahl ={' '}
                <strong>{playerNames.length * roundsPerPlayer}</strong>
              </p>
              <div className="lab-rounds" role="group" aria-label="Runden pro Spieler">
                {ROUND_OPTIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`lab-round-pill${roundsPerPlayer === r ? ' lab-round-pill--active' : ''}`}
                    onClick={() => setRoundsPerPlayer(r)}
                  >
                    {r}×
                  </button>
                ))}
              </div>
            </section>

            {hallTop.length > 0 && (
              <section className="lab-panel lab-panel--hof" aria-labelledby="lab-hof-title">
                <h2 id="lab-hof-title" className="lab-panel__h">
                  Lokale Legenden
                </h2>
                <p className="lab-panel__hint">Top-Siege nach Höchstpunktzahl (nur auf diesem Gerät).</p>
                <ol className="lab-hof">
                  {hallTop.map((row) => (
                    <li key={row.id} className="lab-hof__row">
                      <span className="lab-hof__winner">{row.winnerName}</span>
                      <span className="lab-hof__score">{row.winnerScore} P</span>
                      <span className="lab-hof__meta">
                        {new Date(row.at).toLocaleDateString('de-DE', {
                          day: '2-digit',
                          month: '2-digit',
                          year: '2-digit',
                        })}
                        · {row.filterLabel}
                        · {row.playerCount} Spieler
                      </span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <div className="lab-cta">
              <button
                type="button"
                className="btn btn--primary lab-start"
                onClick={startAdventure}
                disabled={startDisabled}
              >
                Abenteuer starten
              </button>
              <Link to="/" className="btn btn--ghost">
                Zurück zum Hub
              </Link>
            </div>
          </>
        )}
      </article>
    )
  }

  if (phase === 'results') {
    const winner = sortedResults[0]
    return (
      <article
        className={`page lern-abenteuer lern-abenteuer--results${!reducedMotion && sortedResults.length ? ' lern-abenteuer--results-celebrate' : ''}`}
      >
        <div className="lab-results-ambient" aria-hidden />
        <header className="lab-results-head">
          <p className="page__eyebrow">LernAbenteuer</p>
          <h1 className="page__h1 lab-results-title">Highscore</h1>
          {sessionThemeLabel && (
            <p className="lab-session-theme">
              Thema: <strong>{sessionThemeLabel}</strong>
            </p>
          )}
          {hofNotice === 'saved' && (
            <p className="lab-hof-saved" role="status">
              Ergebnis in die lokale Bestenliste übernommen.
            </p>
          )}
          {hofNotice === 'dup' && (
            <p className="lab-hof-muted" role="status">
              Eintrag war bereits gespeichert.
            </p>
          )}
          {hofNotice === 'fail' && (
            <p className="lab-hof-fail" role="status">
              Bestenliste konnte nicht gespeichert werden (z. B. privates Fenster / Speicher voll).
            </p>
          )}
          {partyXpNotice != null && (
            <p className="lab-party-xp" role="status">
              +{partyXpNotice} XP fürs Profil – Danke fürs gemeinsame Üben!
            </p>
          )}
          {winner && (
            <p className="lab-champion" style={{ '--lab-h': winner.hue }}>
              <span className="lab-champion__crown" aria-hidden>
                ♛
              </span>
              <span className="lab-champion__name">{winner.name}</span>
              <span className="lab-champion__pts">{winner.score} Punkte</span>
            </p>
          )}
          {teamMode && teamTotals && teamTotals.length >= 2 && (
            <div className="lab-team-duel" role="group" aria-label="Teamwertung">
              {teamTotals.map((t) => (
                <div key={t.teamId} className={`lab-team-duel__card ${t.barClass}`}>
                  <span className="lab-team-duel__label">{t.label}</span>
                  <span className="lab-team-duel__score">{t.score} P</span>
                  <span className="lab-team-duel__sub">
                    {t.correct} richtig · {t.wrong} falsch
                  </span>
                </div>
              ))}
            </div>
          )}
        </header>

        <div className="lab-podium" role="list">
          {sortedResults.slice(0, 3).map((row, rank) => (
            <div
              key={row.index}
              className={`lab-podium__slot lab-podium__slot--${rank + 1}`}
              style={{ '--lab-h': row.hue }}
              role="listitem"
            >
              <span className="lab-podium__rank">{rank + 1}</span>
              <span className="lab-podium__name">
                {row.name}
                {teamMode && row.teamId != null && (
                  <span className="lab-podium__team"> · {LAB_TEAMS[row.teamId]?.short}</span>
                )}
              </span>
              <span className="lab-podium__score">{row.score}</span>
              <span className="lab-podium__sub">
                {row.correct} richtig · {row.wrong} falsch
              </span>
            </div>
          ))}
        </div>

        <div className="lab-table-wrap">
          <table className="lab-table">
            <caption className="visually-hidden">Alle Platzierungen</caption>
            <thead>
              <tr>
                <th scope="col">Platz</th>
                <th scope="col">Name</th>
                {teamMode && <th scope="col">Team</th>}
                <th scope="col">Punkte</th>
                <th scope="col">Richtig</th>
                <th scope="col">Falsch</th>
              </tr>
            </thead>
            <tbody>
              {sortedResults.map((row, rank) => (
                <tr key={row.index}>
                  <td>{rank + 1}</td>
                  <td>
                    <span className="lab-table__name" style={{ '--lab-h': row.hue }}>
                      {row.name}
                    </span>
                  </td>
                  {teamMode && (
                    <td>
                      {row.teamId != null ? LAB_TEAMS[row.teamId]?.short ?? '—' : '—'}
                    </td>
                  )}
                  <td>{row.score}</td>
                  <td>{row.correct}</td>
                  <td>{row.wrong}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="page__actions lab-results-actions">
          <button type="button" className="btn btn--ghost" onClick={copyResultsText}>
            Ergebnis in Zwischenablage
          </button>
          <button type="button" className="btn btn--ghost" onClick={downloadResultsText}>
            Als .txt speichern
          </button>
          {copyStatus === 'ok' && (
            <span className="lab-copy-status lab-copy-status--ok" role="status">
              Kopiert.
            </span>
          )}
          {copyStatus === 'dl' && (
            <span className="lab-copy-status lab-copy-status--ok" role="status">
              Download gestartet.
            </span>
          )}
          {copyStatus === 'fail' && (
            <span className="lab-copy-status lab-copy-status--fail" role="status">
              Kopieren nicht möglich.
            </span>
          )}
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setPhase('lobby')
              setTurnSequence([])
              setCardQueue([])
              setTurnStep(0)
              setTurnReview(null)
              reviewActiveRef.current = false
              setCopyStatus(null)
              answerLockRef.current = false
            }}
          >
            Noch ein Abenteuer
          </button>
          <Link to="/lernen" className="btn btn--ghost">
            Ins Grid
          </Link>
          <Link to="/" className="btn btn--ghost">
            Hub
          </Link>
        </div>
      </article>
    )
  }

  /* phase === play */
  if (!currentCard) {
    return (
      <article className="page lern-abenteuer">
        <p className="page__lead">Keine Karten geladen.</p>
        <Link to="/lernabenteuer" className="btn btn--primary">
          Neu starten
        </Link>
      </article>
    )
  }

  const activeName = stats[currentPlayerIndex]?.name ?? defaultPlayerName(currentPlayerIndex)
  const progressLabel = `Frage ${turnStep + 1} von ${totalTurns}`

  const timerProgress =
    secondsPerTurn > 0 && questionVisible && !turnReview && turnSecondsLeft != null
      ? Math.max(0, Math.min(1, turnSecondsLeft / secondsPerTurn))
      : null

  const sessionProgressRatio = totalTurns > 0 ? (turnStep + 1) / totalTurns : 0
  const activeStreak = stats[currentPlayerIndex]?.streak ?? 0
  const activeTeamId = playerTeamIndex(currentPlayerIndex)
  const activeTeamLabel = teamMode ? LAB_TEAMS[activeTeamId]?.label : null

  return (
    <article className="page lern-abenteuer lern-abenteuer--play">
      <div className="lab-session-bar" aria-label="Fortschritt der Partie">
        <div className="lab-session-bar__labels">
          <span className="lab-session-bar__label">Partie</span>
          <span className="lab-session-bar__count">
            Frage {turnStep + 1} / {totalTurns}
          </span>
        </div>
        <div
          className="lab-session-bar__track"
          role="progressbar"
          aria-valuenow={turnStep + 1}
          aria-valuemin={1}
          aria-valuemax={totalTurns}
          aria-valuetext={`Frage ${turnStep + 1} von ${totalTurns}`}
        >
          <div className="lab-session-bar__fill" style={{ transform: `scaleX(${sessionProgressRatio})` }} />
        </div>
      </div>

      <div className="lab-play-grid">
        <section className="lab-main" aria-busy={busy}>
          <div
            className="lab-hero"
            style={{ '--lab-h': currentHue }}
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="lab-hero__kicker">Am Zug</span>
            <h2 className="lab-hero__name">{activeName}</h2>
            {activeTeamLabel && (
              <p className="lab-hero__team" aria-label={`Zugehörigkeit ${activeTeamLabel}`}>
                {activeTeamLabel}
              </p>
            )}
            <p className="lab-hero__hint">
              {!questionVisible
                ? 'Gerät nur an diese Person weitergeben. Noch nicht auf die Frage schauen.'
                : turnReview
                  ? 'Lösung lesen – mit „Weiter“ geht’s zur nächsten Person bzw. zum Highscore.'
                  : 'Nur du antwortest – danach siehst du die ausführliche Auswertung.'}
            </p>
          </div>

          {pointsToast && pointsToast.player === currentPlayerIndex && (
            <div className="lab-float-pts" key={pointsToast.id}>
              +{pointsToast.amount}
            </div>
          )}

          {!questionVisible ? (
            <div className="lab-handoff">
              <p className="lab-handoff__title">Bereit?</p>
              <p className="lab-handoff__sub">
                Wenn nur noch <strong>{activeName}</strong> den Bildschirm sieht: Frage einblenden.
              </p>
              <button
                ref={revealBtnRef}
                type="button"
                className="btn btn--primary lab-handoff__btn"
                onClick={handleRevealQuestion}
                disabled={paused || busy}
              >
                Frage einblenden
              </button>
            </div>
          ) : (
            <div
              className={`lab-card-shell${paused ? ' lab-card-shell--paused' : ''}${turnReview ? ' lab-card-shell--review' : ''}`}
            >
              {timerProgress != null && (
                <div
                  className="lab-timer"
                  role="timer"
                  aria-label={`Noch ${turnSecondsLeft} Sekunden`}
                  aria-live="polite"
                >
                  <div className="lab-timer__track">
                    <div
                      className="lab-timer__fill"
                      style={{
                        transform: `scaleX(${timerProgress})`,
                      }}
                    />
                  </div>
                  <span className="lab-timer__label">{turnSecondsLeft}s</span>
                </div>
              )}
              <div
                className={`lab-card-inner${turnReview ? ' lab-card-inner--locked' : ''}`}
                aria-hidden={paused}
              >
                <CardRenderer
                  key={currentCard.id + String(turnStep)}
                  card={currentCard}
                  examMode
                  quizShowPresentation
                  speechEnabled={soundEnabled}
                  reducedMotion={reducedMotion}
                  onAnswer={handleAnswer}
                  onReveal={handleFlashReveal}
                  revealed={flashRevealed}
                />
              </div>
              {turnReview && turnReview.card && (
                <PartyAnswerReview
                  correct={turnReview.correct}
                  card={turnReview.card}
                  userAnswer={turnReview.userAnswer}
                  correctText={turnReview.correctText}
                  onContinue={proceedAfterReview}
                  reducedMotion={reducedMotion}
                />
              )}
              {paused && <StudyPauseVeil variant="exam" onResume={() => setPaused(false)} />}
            </div>
          )}

          {questionVisible && !turnReview && (
            <div className="lab-pass-wrap">
              <button
                type="button"
                className="btn btn--ghost lab-pass"
                onClick={handlePassTurn}
                disabled={paused || busy}
              >
                Weiß ich nicht (zählt als falsch)
              </button>
            </div>
          )}
        </section>

        <aside className="lab-sidebar" aria-label="Punktestand">
          <div className="lab-sidebar__head">
            <p className="lab-sidebar__brand">LernAbenteuer</p>
            <p className="lab-sidebar__progress">{progressLabel}</p>
            {questionVisible && activeStreak >= 2 && (
              <p className="lab-sidebar__streak" aria-label={`Serie ${activeStreak} richtige Antworten in Folge`}>
                <span className="lab-sidebar__streak-fire" aria-hidden>
                  🔥
                </span>{' '}
                Serie ×{activeStreak}
              </p>
            )}
            {sessionThemeLabel && (
              <p className="lab-sidebar__theme" title={sessionThemeLabel}>
                {sessionThemeLabel}
              </p>
            )}
            {questionVisible &&
              !turnReview &&
              currentCard?.kind === 'mc' &&
              Array.isArray(currentCard.options) &&
              currentCard.options.length > 0 && (
                <p className="lab-sidebar__quiz-tip" aria-label="Tastenkürzel Multiple Choice">
                  MC: <kbd className="lab-kbd">1</kbd>
                  {currentCard.options.length > 1 ? (
                    <>
                      –<kbd className="lab-kbd">{Math.min(currentCard.options.length, 9)}</kbd>
                    </>
                  ) : null}{' '}
                  oder <kbd className="lab-kbd">A</kbd>–
                  <kbd className="lab-kbd">
                    {String.fromCharCode(64 + currentCard.options.length)}
                  </kbd>
                </p>
              )}
          </div>
          <ol className="lab-scores">
            {stats.map((s, i) => (
              <li
                key={i}
                className={`lab-score${i === currentPlayerIndex ? ' lab-score--active' : ''}`}
                style={{ '--lab-h': PLAYER_HUES[i % PLAYER_HUES.length] }}
              >
                <span className="lab-score__name">
                  {s.name}
                  {teamMode && (
                    <span className="lab-score__team"> · {LAB_TEAMS[playerTeamIndex(i)]?.short}</span>
                  )}
                </span>
                <span className="lab-score__val">{s.score}</span>
              </li>
            ))}
          </ol>
          {teamMode && teamTotals && (
            <div className="lab-team-scores" aria-label="Team-Punkte">
              {teamTotals.map((t) => (
                <div key={t.teamId} className={`lab-team-scores__col ${t.barClass}`}>
                  <span className="lab-team-scores__name">{t.short}</span>
                  <span className="lab-team-scores__val">{t.score}</span>
                </div>
              ))}
            </div>
          )}
          <button
            type="button"
            className="btn btn--ghost lab-pause"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
          >
            {paused ? 'Weiter' : 'Pause'}
          </button>
        </aside>
      </div>

      <CardFeedback
        correct={lastCorrect}
        wrongPulse={wrongPulse}
        soundEnabled={soundEnabled}
        reducedMotion={reducedMotion}
      />
    </article>
  )
}
