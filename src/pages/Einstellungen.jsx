import React, { useRef, useState } from 'react'
import { useGamification } from '../context/GamificationContext.jsx'
import { useAppStore } from '../context/AppStore.jsx'
import { CharacterSelectModal } from '../components/CharacterSelectModal.jsx'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { saveState } from '../lib/db/indexedDB.js'
import { APP_STATE_VERSION } from '../lib/db/appStateVersion.js'
import { DEFAULT_DOMAINS, DEFAULT_QUESTS } from '../data/ihk-default-quests.js'
import { DEFAULT_CARDS } from '../data/ihk-default-cards.js'
import { clearHallOfFame } from '../lib/party/lernAbenteuerHallOfFame.js'
import { clearPartyXpMarks } from '../lib/party/lernAbenteuerPartyXp.js'
import './Einstellungen.css'

const defaultState = {
  version: APP_STATE_VERSION,
  areas: [],
  domains: DEFAULT_DOMAINS,
  decks: [],
  quests: DEFAULT_QUESTS,
  cards: [...DEFAULT_CARDS],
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
    flashAsMultipleChoice: false,
    repeatWrongCardsInSession: true,
    pauseOnTabSwitch: true,
    srsMaxPerSession: 36,
    srsMaxNewPerSession: 14,
    srsWeakMaxPerSession: 28,
    fogOfWarEnabled: true,
    srsPickWrongInterval: true,
    srsPickCorrectGrade: true,
    focusTimeMessagesEnabled: true,
    learnMixTopics: true,
    learnSessionPace: 'normal',
    learnContentLayer: 'all',
  },
  meta: {},
}

function ExamDatesEditor({ state, updateState }) {
  const examDateRef = useRef(null)
  const examDates = Array.isArray(state?.settings?.examDates) ? [...state.settings.examDates] : []

  const addExamDate = () => {
    const raw = examDateRef.current?.value
    if (!raw || examDates.includes(raw)) return
    const next = [...examDates, raw].sort()
    updateState({ settings: { ...state.settings, examDates: next } })
    examDateRef.current.value = ''
  }

  const removeExamDate = (iso) => {
    updateState({
      settings: { ...state.settings, examDates: examDates.filter((d) => d !== iso) },
    })
  }

  return (
    <div className="einstellungen__exam-block">
      <div className="einstellungen__field">
        <label htmlFor="exam-date-input">Prüfungstermin</label>
        <div className="einstellungen__exam-add">
          <input id="exam-date-input" ref={examDateRef} type="date" />
          <button type="button" className="btn btn--ghost" onClick={addExamDate}>
            Eintragen
          </button>
        </div>
      </div>
      {examDates.length > 0 && (
        <ul className="einstellungen__exam-list">
          {examDates.map((d) => (
            <li key={d} className="einstellungen__exam-item">
              <span>{d}</span>
              <button type="button" className="btn btn--ghost" onClick={() => removeExamDate(d)}>
                Entfernen
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function EinstellungenPage() {
  useDocumentTitle('Einstellungen')
  const { state, updateState, notifyPersistSaveFailed } = useAppStore()
  const { character, avatarId, setAvatarId } = useGamification()
  const importRef = useRef(null)
  const [labLocalMsg, setLabLocalMsg] = useState(null)
  const [importErrorMsg, setImportErrorMsg] = useState(null)
  const [charModalOpen, setCharModalOpen] = useState(false)

  const handleExport = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      version: state?.version ?? 2,
      gamification: state?.gamification ?? {},
      quests: state?.quests ?? [],
      cards: state?.cards ?? [],
      domains: state?.domains ?? [],
      progress: state?.progress ?? {},
      settings: state?.settings ?? {},
      meta: state?.meta ?? {},
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ihk-lernapp-savegame-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setImportErrorMsg(null)
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const raw = JSON.parse(reader.result)
        const merged = {
          ...defaultState,
          gamification: { ...defaultState.gamification, ...raw.gamification },
          quests: Array.isArray(raw.quests) ? raw.quests : defaultState.quests,
          cards:
            Array.isArray(raw.cards) && raw.cards.length > 0 ? raw.cards : [...DEFAULT_CARDS],
          domains: Array.isArray(raw.domains) ? raw.domains : defaultState.domains,
          progress: raw.progress && typeof raw.progress === 'object' ? raw.progress : defaultState.progress,
          settings: { ...defaultState.settings, ...raw.settings },
          meta: raw.meta && typeof raw.meta === 'object' ? raw.meta : {},
        }
        void saveState(merged).then((ok) => {
          if (!ok) {
            alert(
              'Daten wurden übernommen, aber der Browser konnte nicht dauerhaft speichern (z. B. voller Speicher). Bitte unter „Savegame exportieren“ ein Backup anlegen.'
            )
            updateState(merged)
            return
          }
          updateState(merged)
          window.location.reload()
        })
      } catch {
        alert('Ungültige Savegame-Datei. Bitte eine gültige JSON-Datei wählen.')
      }
    }
    reader.readAsText(file, 'UTF-8')
    e.target.value = ''
  }

  const handleWipe = () => {
    const msg = 'ALLE DATEN LÖSCHEN?\n\nXP, Level, Streak, Quests, Karten und Fortschritt werden auf Level 1 zurückgesetzt. Dies kann nicht rückgängig gemacht werden.'
    if (!window.confirm(msg)) return
    const second = 'Wirklich alles zurücksetzen? Schreibe "RESET" zum Bestätigen.'
    const answer = window.prompt(second)
    if (answer?.trim().toUpperCase() !== 'RESET') return
    void saveState(defaultState).then((ok) => {
      if (!ok) {
        notifyPersistSaveFailed()
        updateState(defaultState)
        return
      }
      updateState(defaultState)
      window.location.reload()
    })
  }

  const visualEffects = !(state?.settings?.reducedMotion ?? false)
  const setVisualEffects = (v) =>
    updateState({ settings: { ...state.settings, reducedMotion: !v } })

  const pomodoroMinutes = state?.settings?.pomodoroFocusMinutes ?? 25
  const setPomodoroMinutes = (v) => {
    const n = Math.max(5, Math.min(60, parseInt(v, 10) || 25))
    updateState({ settings: { ...state.settings, pomodoroFocusMinutes: n } })
  }

  const handleClearLabLocal = () => {
    const msg =
      'Lokale LernAbenteuer-Daten löschen?\n\n' +
      'Betrifft: Bestenliste und den Merker für Party-XP (du könntest dieselbe Partie-ID erneut +XP geben, ' +
      'wenn du die Markierungen löschst). Dein Profil-XP, Karten und Savegame bleiben unverändert.'
    if (!window.confirm(msg)) return
    clearHallOfFame()
    clearPartyXpMarks()
    setLabLocalMsg('LernAbenteuer: lokale Liste und Party-XP-Markierungen gelöscht.')
    window.setTimeout(() => setLabLocalMsg(null), 6000)
  }

  return (
    <article className="page einstellungen">
      <CharacterSelectModal
        open={charModalOpen}
        onClose={() => setCharModalOpen(false)}
        selectedId={avatarId}
        onSelect={setAvatarId}
      />
      <p className="page__eyebrow">Control Center</p>
      <h1 className="page__h1">Einstellungen</h1>

      <section className="einstellungen__section einstellungen__section--profile">
        <h2 className="einstellungen__section-title">Profil</h2>
        <p className="einstellungen__section-desc">Avatar für Hub und Statusleiste – wird im Savegame mitgespeichert.</p>
        <div className="einstellungen__profile">
          <div className="einstellungen__profile-avatar-wrap">
            <img src={character?.portraitUrl} alt="" width={48} height={48} className="einstellungen__profile-img" />
          </div>
          <div className="einstellungen__profile-text">
            <p className="einstellungen__profile-name">{character?.name ?? '—'}</p>
            <p className="einstellungen__profile-role">{character?.title ?? ''}</p>
          </div>
          <button type="button" className="btn btn--ghost" onClick={() => setCharModalOpen(true)}>
            Charakter wählen
          </button>
        </div>
      </section>

      <section className="einstellungen__section">
        <h2 className="einstellungen__section-title">Savegame</h2>
        <p className="einstellungen__section-desc">
          XP, Level, Streak und alle Quests als JSON sichern oder laden.
        </p>
        <div className="einstellungen__actions">
          <button type="button" className="btn btn--primary" onClick={handleExport}>
            Savegame exportieren
          </button>
          <input
            ref={importRef}
            type="file"
            accept=".json,application/json"
            className="einstellungen__file-input"
            onChange={handleImport}
            aria-label="Savegame importieren"
          />
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => importRef.current?.click()}
          >
            Savegame importieren…
          </button>
        </div>
        {importErrorMsg && (
          <p className="einstellungen__inline-msg einstellungen__inline-msg--error" role="alert">
            {importErrorMsg}
          </p>
        )}
      </section>

      <section className="einstellungen__section">
        <h2 className="einstellungen__section-title">Fokus & Komfort</h2>
        <p className="einstellungen__section-desc">
          Visuelle Effekte und Pomodoro-Timer für Lernsessions.
        </p>
        <div className="einstellungen__toggles">
          <label className="einstellungen__toggle">
            <input
              type="checkbox"
              checked={visualEffects}
              onChange={(e) => setVisualEffects(e.target.checked)}
            />
            <span>Visuelle Effekte</span>
            <small>Partikel und Shake bei richtigen Antworten (aus für ADHS/Komfort)</small>
          </label>
          <label className="einstellungen__toggle">
            <input
              type="checkbox"
              checked={state?.settings?.adventureMode ?? true}
              onChange={(e) =>
                updateState({ settings: { ...state.settings, adventureMode: e.target.checked } })
              }
            />
            <span>Abenteuer-Modus</span>
            <small>
              Story-Texte, Zonen-Namen und Kapitelstart beim Lernen – wie in einem RPG (abschaltbar für schnelles Üben)
            </small>
          </label>
          <label className="einstellungen__toggle">
            <input
              type="checkbox"
              checked={state?.settings?.flashAsMultipleChoice ?? false}
              onChange={(e) =>
                updateState({
                  settings: { ...state.settings, flashAsMultipleChoice: e.target.checked },
                })
              }
            />
            <span>Karteikarten als Multiple Choice</span>
            <small>
              Beim Lernen: Frage bleibt, die richtige Antwort erscheint zwischen Distraktoren aus derselben Quest
              (mindestens eine andere Karteikarte nötig). Prüfungssimulation unverändert.
            </small>
          </label>
          <label className="einstellungen__toggle">
            <input
              type="checkbox"
              checked={state?.settings?.repeatWrongCardsInSession ?? true}
              onChange={(e) =>
                updateState({
                  settings: { ...state.settings, repeatWrongCardsInSession: e.target.checked },
                })
              }
            />
            <span>Fehlerkarten wieder einbauen</span>
            <small>
              Nach dem Hilfe-Tutorial kommt dieselbe Karte einige Schritte später noch einmal – ohne zweites XP
              in derselben Sitzung (nur beim ersten richtigen Treffer).
            </small>
          </label>
          <label className="einstellungen__toggle">
            <input
              type="checkbox"
              checked={state?.settings?.pauseOnTabSwitch ?? true}
              onChange={(e) =>
                updateState({
                  settings: { ...state.settings, pauseOnTabSwitch: e.target.checked },
                })
              }
            />
            <span>Bei Tab-Wechsel pausieren</span>
            <small>
              Lernen und Boss-Prüfung: Timer stoppt und Inhalt wird ausgeblendet, sobald du den Tab oder das
              Fenster verlässt (z. B. weniger Ablenkung). Aus = nur manuell oder Leertaste pausieren.
            </small>
          </label>
          <label className="einstellungen__toggle">
            <input
              type="checkbox"
              checked={state?.settings?.focusTimeMessagesEnabled ?? true}
              onChange={(e) =>
                updateState({
                  settings: { ...state.settings, focusTimeMessagesEnabled: e.target.checked },
                })
              }
            />
            <span>Hinweise zur Lernzeit</span>
            <small>
              Schätzt deine aktive Zeit im Lernen heute (ohne Pause). Seltene Motivations-Hinweise bei
              Fokus-Meilensteinen; am Session-Ende ein kurzer Abschluss-Text, wenn es sich lohnt.
            </small>
          </label>
          <label className="einstellungen__toggle">
            <input
              type="checkbox"
              checked={state?.settings?.learnMixTopics ?? true}
              onChange={(e) =>
                updateState({ settings: { ...state.settings, learnMixTopics: e.target.checked } })
              }
            />
            <span>Themen mischen</span>
            <small>
              Neue Lern-Sitzung: Fragen aus verschiedenen Gebieten (pathLabel) möglichst abwechselnd – weniger
              Ermüdung, bessere Verteilung im Gedächtnis.
            </small>
          </label>
        </div>
        <div className="einstellungen__field">
          <label htmlFor="learn-pace">Tempo zur nächsten Karte (nach richtig)</label>
          <select
            id="learn-pace"
            value={state?.settings?.learnSessionPace ?? 'normal'}
            onChange={(e) =>
              updateState({
                settings: { ...state.settings, learnSessionPace: e.target.value },
              })
            }
          >
            <option value="comfortable">Behaglich – mehr Zeit zum Nachlesen</option>
            <option value="normal">Normal</option>
            <option value="snappy">Zügig – schneller weiter</option>
          </select>
          <small>Gilt im normalen Lernmodus (nicht Blitz-Sturm).</small>
        </div>
        <div className="einstellungen__field">
          <label htmlFor="learn-layer">Lerninhalt (Themen-Schicht)</label>
          <select
            id="learn-layer"
            value={state?.settings?.learnContentLayer ?? 'all'}
            onChange={(e) =>
              updateState({
                settings: { ...state.settings, learnContentLayer: e.target.value },
              })
            }
          >
            <option value="all">Alles – gemischt nach Bank</option>
            <option value="ap1">AP1 &amp; Prüfungsbank-Schwerpunkte (ohne AP2 in der Pfadzeile)</option>
            <option value="ap2">AP2 – Vertiefung</option>
          </select>
          <small>
            Filtert Karten nach <code className="einstellungen__code">pathLabel</code>. Überschreiben: URL-Parameter{' '}
            <code className="einstellungen__code">?layer=ap1</code> oder <code className="einstellungen__code">ap2</code> /{' '}
            <code className="einstellungen__code">all</code>.
          </small>
        </div>
        <div className="einstellungen__field">
          <label htmlFor="pomodoro-min">Pomodoro-Dauer (Minuten)</label>
          <input
            id="pomodoro-min"
            type="number"
            min={5}
            max={60}
            value={pomodoroMinutes}
            onChange={(e) => setPomodoroMinutes(e.target.value)}
          />
        </div>
      </section>

      <section className="einstellungen__section">
        <h2 className="einstellungen__section-title">Prüfung & Rhythmus</h2>
        <p className="einstellungen__section-desc">
          Prüfungstermin für den Countdown auf dem Hub. Rhythmus-Limits für „Heute fällig“ und Schwächen.
        </p>
        <ExamDatesEditor state={state} updateState={updateState} />
        <div className="einstellungen__field-row">
          <div className="einstellungen__field">
            <label htmlFor="srs-max">Rhythmus: max. Karten / Sitzung</label>
            <input
              id="srs-max"
              type="number"
              min={8}
              max={120}
              value={state?.settings?.srsMaxPerSession ?? 36}
              onChange={(e) => {
                const n = Math.max(8, Math.min(120, parseInt(e.target.value, 10) || 36))
                updateState({ settings: { ...state.settings, srsMaxPerSession: n } })
              }}
            />
          </div>
          <div className="einstellungen__field">
            <label htmlFor="srs-new">… davon neu (ungeplant)</label>
            <input
              id="srs-new"
              type="number"
              min={0}
              max={50}
              value={state?.settings?.srsMaxNewPerSession ?? 14}
              onChange={(e) => {
                const n = Math.max(0, Math.min(50, parseInt(e.target.value, 10) || 14))
                updateState({ settings: { ...state.settings, srsMaxNewPerSession: n } })
              }}
            />
          </div>
          <div className="einstellungen__field">
            <label htmlFor="srs-weak">Schwächen max. / Sitzung</label>
            <input
              id="srs-weak"
              type="number"
              min={5}
              max={80}
              value={state?.settings?.srsWeakMaxPerSession ?? 28}
              onChange={(e) => {
                const n = Math.max(5, Math.min(80, parseInt(e.target.value, 10) || 28))
                updateState({ settings: { ...state.settings, srsWeakMaxPerSession: n } })
              }}
            />
          </div>
        </div>
        <label className="einstellungen__toggle einstellungen__toggle--srs-wrong">
          <input
            type="checkbox"
            checked={state?.settings?.srsPickWrongInterval ?? true}
            onChange={(e) =>
              updateState({
                settings: { ...state.settings, srsPickWrongInterval: e.target.checked },
              })
            }
          />
          <span>Nach Fehler: Intervall wählen (1 / 5 / 10 Min. oder Standard)</span>
          <small>Wie AnkiDroid: du entscheidest, wann die Karte wieder fällig ist. Aus = sofort SM-2 „wiederholen“.</small>
        </label>
        <label className="einstellungen__toggle einstellungen__toggle--srs-correct">
          <input
            type="checkbox"
            checked={state?.settings?.srsPickCorrectGrade ?? true}
            onChange={(e) =>
              updateState({
                settings: { ...state.settings, srsPickCorrectGrade: e.target.checked },
              })
            }
          />
          <span>Nach richtiger Antwort: Schwer / Gut / Einfach</span>
          <small>Wie Anki: steuert den nächsten Wiederholungs-Abstand. Aus = es wird immer „Gut“ (normal) gewertet.</small>
        </label>
      </section>

      <section className="einstellungen__section">
        <h2 className="einstellungen__section-title">LernAbenteuer (lokal)</h2>
        <p className="einstellungen__section-desc">
          Hot-Seat-Bestenliste und technische Merker für einmalige Party-XP liegen nur in diesem Browser (
          <code className="einstellungen__code">localStorage</code>
          ). Dein Level und die Kartenbibliothek werden nicht angetastet.
        </p>
        <div className="einstellungen__actions">
          <button type="button" className="btn btn--ghost" onClick={handleClearLabLocal}>
            Lokale LernAbenteuer-Daten löschen
          </button>
        </div>
        {labLocalMsg && (
          <p className="einstellungen__inline-msg" role="status">
            {labLocalMsg}
          </p>
        )}
      </section>

      <section className="einstellungen__section einstellungen__section--danger">
        <h2 className="einstellungen__section-title">Gefahrenzone</h2>
        <p className="einstellungen__section-desc">
          Alle lokalen Daten unwiderruflich löschen und auf Level 1 zurücksetzen.
        </p>
        <button
          type="button"
          className="btn einstellungen__wipe-btn"
          onClick={handleWipe}
        >
          Alle Daten löschen
        </button>
      </section>
    </article>
  )
}
