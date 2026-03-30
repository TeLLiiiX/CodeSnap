import React, { useRef, useCallback, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useGamification } from '../context/GamificationContext.jsx'
import { useQuest } from '../context/QuestContext.jsx'
import { useAppStore } from '../context/AppStore.jsx'
import { useStudyDue } from '../hooks/useStudyDue.js'
import { useStudyWeak } from '../hooks/useStudyWeak.js'
import { getNextExamCountdown, formatGermanDate } from '../lib/time/examCountdown.js'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { APP_NAME } from '../lib/brand.js'
import { WorldMap } from '../components/WorldMap.jsx'
import { HubBackdrop } from '../components/HubBackdrop.jsx'
import { HubActionIcon } from '../components/HubActionIcon.jsx'
import { HubPwaInstall } from '../components/HubPwaInstall.jsx'
import { CharacterSelectModal } from '../components/CharacterSelectModal.jsx'
import './Home.css'

const IT_QUOTES = [
  'Code ist wie Humor. Wenn du ihn erklären musst, ist er schlecht.',
  'Das einzige, was wir zu fürchten haben, ist die Furcht vor dem Fehler.',
  'First, solve the problem. Then, write the code.',
  'AP1 & AP2 – Deine Prüfung ist der Boss. Du bist der Held.',
  'Jeder Expert war einmal ein Anfänger. Jeder Boss war einmal ein Tutorial.',
  'Die beste Zeit, Code zu schreiben, war vor 20 Jahren. Die zweitbeste Zeit ist jetzt.',
  'Lernen ist nicht das Problem. Nicht anfangen ist das Problem.',
  'Du musst nicht alles wissen. Du musst nur wissen, wo es steht – und es lernen.',
  'Ein Streak von 1 Tag ist besser als ein Streak von 0 Tagen.',
  'Die IHK-Prüfung wartet. Dein Fortschritt nicht. Weiter so!',
]

export function HomePage() {
  useDocumentTitle(`Hub – ${APP_NAME}`)
  const gam = useGamification()
  const { character, avatarId, setAvatarId } = gam
  const { quests } = useQuest()
  const { state, updateState } = useAppStore()
  const { dueTotal } = useStudyDue(state)
  const { weakTotal } = useStudyWeak(state)
  const examCountdown = useMemo(
    () => getNextExamCountdown(state?.settings?.examDates),
    [state?.settings?.examDates]
  )
  const reducedMotion = state?.settings?.reducedMotion ?? false
  const fogOfWarEnabled = state?.settings?.fogOfWarEnabled ?? true

  const setStrategicViewMode = useCallback(
    (focusMode) => {
      updateState({ settings: { ...state.settings, fogOfWarEnabled: focusMode } })
    },
    [state.settings, updateState]
  )

  const [charModalOpen, setCharModalOpen] = useState(false)
  const hubRef = useRef(null)
  const onHubPointer = useCallback(
    (e) => {
      if (reducedMotion) return
      const el = hubRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2
      el.style.setProperty('--hub-look-x', `${x * 10}px`)
      el.style.setProperty('--hub-look-y', `${y * 10}px`)
    },
    [reducedMotion]
  )
  const onHubLeave = useCallback(() => {
    const el = hubRef.current
    if (!el) return
    el.style.setProperty('--hub-look-x', '0px')
    el.style.setProperty('--hub-look-y', '0px')
  }, [])

  const level = gam?.level ?? 1
  const levelTitle = gam?.levelTitle ?? 'IT-Novize'
  const xpProgress = gam?.xpProgress ?? 0
  const xpToNext = gam?.xpToNext ?? null
  const streak = gam?.currentStreak ?? 0

  const quoteIndex = Math.abs(
    new Date().toDateString().split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  ) % IT_QUOTES.length
  const quote = IT_QUOTES[quoteIndex]

  const fireScale = Math.min(2, 0.8 + streak * 0.15)

  return (
    <article
      ref={hubRef}
      className="page hub hub--alive"
      onMouseMove={onHubPointer}
      onMouseLeave={onHubLeave}
    >
      <div className="hub__stars" aria-hidden />
      <HubBackdrop />
      <CharacterSelectModal
        open={charModalOpen}
        onClose={() => setCharModalOpen(false)}
        selectedId={avatarId}
        onSelect={setAvatarId}
      />
      <section className="hub__welcome">
        <div className="hub__brand-lockup">
          <img
            src="/codesnap/codesnap-logo.png"
            alt=""
            className="hub__brand-logo"
            width={52}
            height={52}
            decoding="async"
          />
          <div className="hub__brand-copy">
            <span className="hub__brand-name">{APP_NAME}</span>
            <span className="hub__brand-tag">IHK · Fokus &amp; Karteikarten</span>
          </div>
        </div>
        <div className="hub__hero-row">
          <button
            type="button"
            className="hub__char-bubble"
            onClick={() => setCharModalOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={charModalOpen}
            title="Charakter wechseln"
          >
            <span className="hub__char-bubble-ring" aria-hidden />
            <img src={character?.portraitUrl} alt="" className="hub__char-img" width={56} height={56} decoding="async" />
          </button>
          <div className="hub__hero-text">
            <p className="hub__eyebrow">
              Willkommen zurück{character?.name ? ` · ${character.name}` : ''}
            </p>
            <h1 className="hub__title">{levelTitle}</h1>
          </div>
        </div>
        <button type="button" className="hub__char-cta" onClick={() => setCharModalOpen(true)}>
          Charakter &amp; Avatar wählen
        </button>
        <div className="hub__level-block">
          <div className="hub__level-badge" aria-hidden>
            {level}
          </div>
          <div className="hub__level-info">
            <div className="hub__xp-bar-wrap">
              <div
                className="hub__xp-bar-fill"
                style={{ width: `${xpProgress * 100}%` }}
                role="progressbar"
                aria-valuenow={Math.round(xpProgress * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
            <p className="hub__xp-text">
              {xpToNext != null ? (
                <>+{xpToNext} XP bis Level {level + 1}</>
              ) : (
                <>Level {level} erreicht</>
              )}
            </p>
          </div>
        </div>
      </section>

      <HubPwaInstall />

      <section className="hub__roadmap" aria-label="Empfohlener Lernplan für AP1, AP2 und WiSo">
        <div className="hub__roadmap-inner">
          <p className="hub__roadmap-eyebrow">Dein Plan</p>
          <h2 className="hub__roadmap-title">AP1 · AP2 · WiSo – so gehst du vor</h2>
          <ol className="hub__roadmap-steps">
            <li>
              <strong>Täglich kurz:</strong>{' '}
              <Link to="/lernen/session?mode=due">Heute fällig</Link>
              {weakTotal > 0 && (
                <>
                  {' · '}
                  <Link to="/lernen/session?mode=weak">Schwächen ({weakTotal})</Link>
                </>
              )}
              {' · '}
              <Link to="/pruefung">Prüfungsmodus</Link>
              {' · '}
              <Link to="/lernen/session?blitz=90">Blitz-Sturm (90s)</Link>
            </li>
            <li>
              <strong>Prüfungsnähe:</strong>{' '}
              <Link to={`/lernen?zonePrefix=${encodeURIComponent('Prüfungsbank · BW & IHK')}`}>
                Prüfungsbank BW &amp; IHK
              </Link>
              {' · '}
              <Link to={`/lernen?zonePrefix=${encodeURIComponent('Prüfungsbank · AP Schwerpunkte')}`}>
                AP Schwerpunkte (BW)
              </Link>
              {' · '}
              <Link to={`/lernen?zonePrefix=${encodeURIComponent('AAA ·')}`}>
                AAA (Mündlich, CMD, Angriffsmuster)
              </Link>
            </li>
            <li>
              <strong>Rundum:</strong>{' '}
              <Link to="/statistik">Statistik</Link> (Lücken sichtbar machen)
              {' · '}
              <Link to="/teil2-aufgaben">Teil 2 · PDFs</Link>
              {' · '}
              <Link to="/einstellungen">Savegame exportieren</Link>
            </li>
          </ol>
          <p className="hub__roadmap-hint">
            Themen-Überblick im Projekt:{' '}
            <code className="hub__roadmap-code">npm run report:cards</code>
          </p>
        </div>
      </section>

      <section className="hub__strategic-command" aria-label="Strategic Command Map – Sichtmodus">
        <div className="hub__strategic-command-inner">
          <div className="hub__strategic-command-copy">
            <p className="hub__strategic-command-eyebrow">Strategic Command</p>
            <h2 className="hub__strategic-command-title">Focus Mode vs. Overview</h2>
            <p className="hub__strategic-command-desc">
              Steuert die interaktive{' '}
              <Link to="/ihk-mindmap" className="hub__strategic-command-link">
                IHK Map
              </Link>
              : bei <strong>Focus</strong> bleiben nur freigeschaltete und aktive Missionen klar lesbar (ADHS-freundlich).
              <strong> Overview</strong> zeigt den kompletten Lehrplan als Drahtgitter-Vorschau.
            </p>
          </div>
          <div
            className="hub__vision-switch"
            role="group"
            aria-label="Kartenansicht: Focus Mode oder Strategic Overview"
          >
            <button
              type="button"
              className={`hub__vision-option${fogOfWarEnabled ? ' hub__vision-option--active' : ''}`}
              onClick={() => setStrategicViewMode(true)}
              aria-pressed={fogOfWarEnabled}
            >
              <span className="hub__vision-option-label">Focus Mode</span>
              <span className="hub__vision-option-hint">Nebel an · Fokus</span>
            </button>
            <button
              type="button"
              className={`hub__vision-option${!fogOfWarEnabled ? ' hub__vision-option--active' : ''}`}
              onClick={() => setStrategicViewMode(false)}
              aria-pressed={!fogOfWarEnabled}
            >
              <span className="hub__vision-option-label">Strategic Overview</span>
              <span className="hub__vision-option-hint">Nebel aus · Gesamtbild</span>
            </button>
          </div>
        </div>
      </section>

      {examCountdown && (
        <aside className="hub__exam-banner" role="status" aria-live="polite">
          <span className="hub__exam-banner__main">
            {examCountdown.days === 0
              ? 'Prüfung heute'
              : examCountdown.days === 1
                ? 'Noch 1 Tag'
                : `Noch ${examCountdown.days} Tage`}{' '}
            <span className="hub__exam-banner__date">· {formatGermanDate(examCountdown.isoDate)}</span>
          </span>
          <span className="hub__exam-banner__links">
            <Link to="/lernen/session?mode=due" className="hub__exam-banner__link">
              Rhythmus
            </Link>
            {weakTotal > 0 && (
              <>
                {' · '}
                <Link to="/lernen/session?mode=weak" className="hub__exam-banner__link">
                  Schwächen ({weakTotal})
                </Link>
              </>
            )}
            {' · '}
            <Link to="/pruefung" className="hub__exam-banner__link">
              Boss üben
            </Link>
          </span>
        </aside>
      )}

      <WorldMap />

      <section className="hub__actions" aria-label="Hauptaktionen">
        <Link to="/lernen" className="hub__card hub__card--green">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="grid" fallback="◉" />
          </span>
          <span className="hub__card-title">Enter the Grid</span>
          <span className="hub__card-desc">Lernmodus · Quests & Üben</span>
        </Link>
        <Link to="/lernabenteuer" className="hub__card hub__card--party">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="grid" fallback="👥" />
          </span>
          <span className="hub__card-title">LernAbenteuer</span>
          <span className="hub__card-desc">Bis zu 8 Spieler · Hot Seat · Highscore</span>
        </Link>
        <Link to="/teil2-aufgaben" className="hub__card hub__card--amber">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="forge" fallback="📄" />
          </span>
          <span className="hub__card-title">Originalaufgaben PDF</span>
          <span className="hub__card-desc">AP Teil 1 & 2 · IHK-Dateien aus dem Archiv</span>
        </Link>
        <Link to="/ap-schwerpunkte" className="hub__card hub__card--blue">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="forge" fallback="📚" />
          </span>
          <span className="hub__card-title">AP · Schwerpunkte</span>
          <span className="hub__card-desc">7 Säulen · Lernkarten · Link zu PDFs</span>
        </Link>
        <Link
          to="/lernen?mode=due"
          className="hub__card hub__card--rhythm"
          aria-label={`Heute fällig, ${dueTotal} Karten im Wiederholungs-Rhythmus`}
        >
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="grid" fallback="◐" />
          </span>
          <span className="hub__card-title">Heute fällig</span>
          <span className="hub__card-desc">
            Lernmodus ·{' '}
            {dueTotal > 0 ? `${dueTotal} Karten im Rhythmus` : 'Rhythmus startet beim Lernen'}
          </span>
          {dueTotal > 0 && <span className="hub__due-pill">{dueTotal > 99 ? '99+' : dueTotal}</span>}
        </Link>
        <Link
          to="/lernen/session?mode=weak"
          className="hub__card hub__card--weak"
          aria-label={`Schwächen bohren, ${weakTotal} Karten`}
        >
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="forge" fallback="◎" />
          </span>
          <span className="hub__card-title">Schwächen bohren</span>
          <span className="hub__card-desc">
            {weakTotal > 0 ? `${weakTotal} Karten nachschärfen` : 'Entsteht aus Fehlern'}
          </span>
          {weakTotal > 0 && (
            <span className="hub__due-pill hub__due-pill--weak">{weakTotal > 99 ? '99+' : weakTotal}</span>
          )}
        </Link>
        <Link to="/pruefung" className="hub__card hub__card--red">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="boss" fallback="⚔" />
          </span>
          <span className="hub__card-title">Boss Arena</span>
          <span className="hub__card-desc">Prüfungsmodus · zeitlimitiert</span>
        </Link>
        <Link to="/decks" className="hub__card hub__card--blue">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="forge" fallback="⚒" />
          </span>
          <span className="hub__card-title">Quest Forge</span>
          <span className="hub__card-desc">{quests?.length ? `${quests.length} Quests` : 'Decks & Quests bauen'}</span>
        </Link>
        <Link to="/statistik" className="hub__card hub__card--gold">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="trophy" fallback="🏆" />
          </span>
          <span className="hub__card-title">Trophy Room</span>
          <span className="hub__card-desc">Stats & Achievements</span>
        </Link>
        <Link to="/einstellungen" className="hub__card hub__card--grey">
          <span className="hub__card-icon" aria-hidden>
            <HubActionIcon slug="settings" fallback="⚙" />
          </span>
          <span className="hub__card-title">Control Center</span>
          <span className="hub__card-desc">Einstellungen</span>
        </Link>
      </section>

      <section className="hub__briefing">
        <div className="hub__streak" title={`${streak} Tage Streak`}>
          <span
            className="hub__streak-fire"
            style={{ transform: `scale(${fireScale})` }}
            aria-hidden
          >
            🔥
          </span>
          <span className="hub__streak-value">{streak}</span>
          <span className="hub__streak-label">Tage Streak</span>
        </div>
        <blockquote className="hub__quote">
          {quote}
        </blockquote>
      </section>
    </article>
  )
}
