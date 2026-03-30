/**
 * AppStore – central state, IndexedDB persistence, legacy compat
 * Merges areas/decks/cards with domains/quests for gamification
 */

import React, { createContext, useContext, useCallback, useEffect, useRef, useState } from 'react'
import { AppLoadingScreen } from '../components/AppLoadingScreen.jsx'
import { loadState, saveState } from '../lib/db/indexedDB.js'
import { APP_STATE_VERSION } from '../lib/db/appStateVersion.js'
import { mergePersistedAppState } from '../lib/db/mergePersistedAppState.js'
import {
  hydrateCardsFromPersisted,
  shouldMigrateToCompactCardStorage,
} from '../lib/db/cardPersistence.js'
import { DEFAULT_DOMAINS, DEFAULT_QUESTS } from '../data/ihk-default-quests.js'
import { loadDefaultCards } from '../data/loadDefaultCards.js'

const AppStoreContext = createContext(null)

/** IndexedDB-Schreiben entkoppeln: weniger I/O bei vielen Karten-Antworten */
const SAVE_DEBOUNCE_MS = 400
const LOAD_STATE_TIMEOUT_MS = 15000

function createDefaultState(defaultCards) {
  return {
    version: APP_STATE_VERSION,
    areas: [],
    domains: DEFAULT_DOMAINS,
    decks: [],
    quests: DEFAULT_QUESTS,
    cards: [...defaultCards],
    progress: {},
    gamification: {
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      streakLastDate: null,
      bossDefeats: [],
      badges: [],
      totalCardsAnswered: 0,
      avatarId: 'agent-forge',
    },
    settings: {
      quietMode: false,
      soundEffectsEnabled: true,
      pomodoroFocusMinutes: 25,
      dailyRatingGoal: 0,
      examDates: [],
      reducedMotion: false,
      adventureMode: true,
      /** Karteikarten im Lernen als Multiple Choice (Distraktoren aus demselben Deck) */
      flashAsMultipleChoice: false,
      /** Nach Tutorial: Karte 3–6 Positionen später nochmal (kein zweites XP dieselbe Sitzung) */
      repeatWrongCardsInSession: true,
      /** Lernen / Prüfung: bei Tab- oder Fensterwechsel automatisch pausieren */
      pauseOnTabSwitch: true,
      /** Spaced Repetition: max. Karten pro „Heute fällig“-Sitzung */
      srsMaxPerSession: 36,
      /** Davon höchstens so viele komplett neue (noch nie geschedulte) Karten */
      srsMaxNewPerSession: 14,
      /** Max. Karten pro „Schwächen bohren“-Sitzung */
      srsWeakMaxPerSession: 28,
      /**
       * Strategic Command Map: Focus Mode (= Fog of War).
       * true = nur freigeschaltete/aktive Missionen klar erkennbar (ADHS-Fokus).
       * false = Strategic Overview, alle Zukunftsthemen als Drahtgitter sichtbar.
       */
    fogOfWarEnabled: true,
    /** Nach Fehlantwort: 1/5/10 Min. oder SM-2 wählen (AnkiDroid-ähnlich) */
    srsPickWrongInterval: true,
    /** Nach richtiger Antwort: Schwer / Gut / Einfach (SM-2 Qualität 3/4/5) */
    srsPickCorrectGrade: true,
    /** Kurze Dankes- & Pausenhinweise zur täglichen Lernzeit (Lernen) */
    focusTimeMessagesEnabled: true,
    /** Karten nach Thema (pathLabel) verschränken – weniger „ein Thema“ in Folge */
    learnMixTopics: true,
    /** Nach richtiger Antwort: Wartezeit bis zur nächsten Karte (nur normales Lernen, nicht Blitz) */
    learnSessionPace: 'normal',
    /** Lerninhalt: all | ap1 | ap2 (URL ?layer= überschreibt) */
    learnContentLayer: 'all',
  },
  meta: {},
}
}

export function AppStoreProvider({ children }) {
  const [state, setState] = useState(null)
  const [loading, setLoading] = useState(true)
  const [persistNotice, setPersistNotice] = useState(null)
  const saveTimerRef = useRef(null)
  const pendingSaveRef = useRef(null)

  const flushSave = useCallback(() => {
    if (saveTimerRef.current != null) {
      clearTimeout(saveTimerRef.current)
      saveTimerRef.current = null
    }
    const payload = pendingSaveRef.current
    if (payload) {
      pendingSaveRef.current = null
      void saveState(payload).then((ok) => {
        if (!ok) setPersistNotice((prev) => prev ?? 'save-failed')
      })
    }
  }, [])

  const scheduleSave = useCallback((nextState) => {
    pendingSaveRef.current = nextState
    if (saveTimerRef.current != null) clearTimeout(saveTimerRef.current)
    saveTimerRef.current = window.setTimeout(() => {
      saveTimerRef.current = null
      const p = pendingSaveRef.current
      if (p) {
        pendingSaveRef.current = null
        void saveState(p).then((ok) => {
          if (!ok) setPersistNotice((prev) => prev ?? 'save-failed')
        })
      }
    }, SAVE_DEBOUNCE_MS)
  }, [])

  useEffect(() => {
    const onHidden = () => {
      if (document.visibilityState === 'hidden') flushSave()
    }
    window.addEventListener('pagehide', flushSave)
    document.addEventListener('visibilitychange', onHidden)
    return () => {
      window.removeEventListener('pagehide', flushSave)
      document.removeEventListener('visibilitychange', onHidden)
      flushSave()
    }
  }, [flushSave])

  useEffect(() => {
    let cancelled = false

    ;(async () => {
      let defaultCards
      try {
        defaultCards = await loadDefaultCards()
      } catch {
        if (!cancelled) {
          setPersistNotice((prev) => prev ?? 'load-fallback')
          setState(createDefaultState([]))
          setLoading(false)
        }
        return
      }

      if (cancelled) return

      const freshDefault = createDefaultState(defaultCards)

      const loadWithTimeout = Promise.race([
        loadState(),
        new Promise((_, reject) => {
          window.setTimeout(() => reject(new Error('idb-timeout')), LOAD_STATE_TIMEOUT_MS)
        }),
      ])

      try {
        const s = await loadWithTimeout
        if (cancelled) return

        if (s) {
          const savedHydrated = { ...s, cards: hydrateCardsFromPersisted(s, defaultCards) }
          const { merged, needsPersist } = mergePersistedAppState(
            freshDefault,
            savedHydrated,
            defaultCards,
            APP_STATE_VERSION,
          )
          const migrateCompact = shouldMigrateToCompactCardStorage(s)
          if (needsPersist || migrateCompact) {
            void saveState(merged).then((ok) => {
              if (!ok) setPersistNotice((prev) => prev ?? 'save-failed')
            })
          }
          setState(merged)
        } else {
          setState(freshDefault)
        }
      } catch {
        if (!cancelled) {
          setPersistNotice((prev) => prev ?? 'load-fallback')
          setState(freshDefault)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const dismissPersistNotice = useCallback(() => setPersistNotice(null), [])

  /** Explizit nach fehlgeschlagenem saveState (z. B. Import / Wipe in Einstellungen). */
  const notifyPersistSaveFailed = useCallback(() => {
    setPersistNotice('save-failed')
  }, [])

  const updateState = useCallback(
    (patchOrFn) => {
      setState((prev) => {
        if (!prev) return prev
        const patch = typeof patchOrFn === 'function' ? patchOrFn(prev) : patchOrFn
        const next = { ...prev, ...patch }
        scheduleSave(next)
        return next
      })
    },
    [scheduleSave]
  )

  if (loading) {
    return <AppLoadingScreen />
  }

  return (
    <AppStoreContext.Provider
      value={{ state, updateState, persistNotice, dismissPersistNotice, notifyPersistSaveFailed }}
    >
      {children}
    </AppStoreContext.Provider>
  )
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext)
  if (!ctx) throw new Error('useAppStore must be used within AppStoreProvider')
  return ctx
}
