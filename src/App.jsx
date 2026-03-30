/**
 * CodeSnap – gamifizierte IHK-Lernapp
 * Routes: /, /lernen, /teil2-aufgaben, /ap-schwerpunkte, /pruefung, /statistik, /quests, /einstellungen
 */

import React, { lazy, Suspense } from 'react'
import { Routes, Route, Link, NavLink } from 'react-router-dom'
import { useAppStore } from './context/AppStore.jsx'
import { GamificationProvider } from './context/GamificationContext.jsx'
import { QuestProvider } from './context/QuestContext.jsx'
import { StatusBar } from './components/StatusBar.jsx'
import { IhkParallaxBackdrop } from './components/IhkParallaxBackdrop.jsx'
import { GlobalUiFeedback } from './components/GlobalUiFeedback.jsx'
import { signalUiActivate } from './lib/ui/uiFeedback.js'
import { RouteFallback } from './components/RouteFallback.jsx'
import { InstallPrompt } from './components/InstallPrompt.jsx'
import { LevelUpCelebration } from './components/LevelUpCelebration.jsx'
import { StreakMilestoneToast } from './components/StreakMilestoneToast.jsx'
import { KonamiPrism } from './components/KonamiPrism.jsx'
import { StorageNoticeBanner } from './components/StorageNoticeBanner.jsx'
import { useFocusMainOnRoute } from './hooks/useFocusMainOnRoute.js'
import './App.css'

const HomePage = lazy(() => import('./pages/Home.jsx').then((m) => ({ default: m.HomePage })))
const LernenHubPage = lazy(() => import('./pages/LernenHubPage.jsx').then((m) => ({ default: m.LernenHubPage })))
const LernenPage = lazy(() => import('./pages/Lernen.jsx').then((m) => ({ default: m.LernenPage })))
const DecksPage = lazy(() => import('./pages/Decks.jsx').then((m) => ({ default: m.DecksPage })))
const PruefungPage = lazy(() => import('./pages/Pruefung.jsx').then((m) => ({ default: m.PruefungPage })))
const EinstellungenPage = lazy(() =>
  import('./pages/Einstellungen.jsx').then((m) => ({ default: m.EinstellungenPage }))
)
const StatistikPage = lazy(() => import('./pages/Statistik.jsx').then((m) => ({ default: m.StatistikPage })))
const Teil2AufgabenPage = lazy(() =>
  import('./pages/Teil2Aufgaben.jsx').then((m) => ({ default: m.Teil2AufgabenPage }))
)
const LernAbenteuerPage = lazy(() =>
  import('./pages/LernAbenteuer.jsx').then((m) => ({ default: m.LernAbenteuerPage }))
)
const ApSchwerpunktePage = lazy(() =>
  import('./pages/ApSchwerpunkte.jsx').then((m) => ({ default: m.ApSchwerpunktePage }))
)
const IhkMindmapPage = lazy(() =>
  import('./pages/IhkMindmapPage.jsx').then((m) => ({ default: m.IhkMindmapPage }))
)
const BattleHubPage = lazy(() =>
  import('./pages/BattleHubPage.jsx').then((m) => ({ default: m.BattleHubPage }))
)
const BattleArenaPage = lazy(() =>
  import('./pages/BattleArenaPage.jsx').then((m) => ({ default: m.BattleArenaPage }))
)
const BattleLeaderboardPage = lazy(() =>
  import('./pages/BattleLeaderboardPage.jsx').then((m) => ({ default: m.BattleLeaderboardPage }))
)

const NAV_ITEMS = [
  { to: '/', label: 'Start', short: 'Hub' },
  { to: '/lernen', label: 'Quests / Lernen', short: 'Lernen' },
  { to: '/battle', label: 'Live-Duell', short: 'Duell' },
  { to: '/lernabenteuer', label: 'LernAbenteuer', short: 'Party' },
  { to: '/teil2-aufgaben', label: 'AP · PDF-Aufgaben', short: 'Teil 2' },
  { to: '/ap-schwerpunkte', label: 'AP · Schwerpunkte', short: 'Themen' },
  { to: '/pruefung', label: 'Boss Fight', short: 'Boss' },
  { to: '/statistik', label: 'Trophy Room', short: 'Trophäen' },
  { to: '/quests', label: 'Quest Builder / Decks', short: 'Forge' },
  { to: '/einstellungen', label: 'Einstellungen', short: 'Setup' },
]

function Nav({ soundEnabled = true, reducedMotion = false }) {
  const fire = () => {
    signalUiActivate({ sound: soundEnabled, visual: !reducedMotion, scope: 'nav' })
  }
  return (
    <nav className="app-nav app-nav--game-hud" aria-label="Hauptnavigation">
      <a href="#main-content" className="app-nav__skip">
        Zum Inhalt springen
      </a>
      {NAV_ITEMS.map(({ to, label, short }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) => `app-nav__link${isActive ? ' app-nav__link--active' : ''}`}
          title={label}
          onClick={fire}
        >
          <span className="app-nav__label-full">{label}</span>
          <span className="app-nav__label-short">{short}</span>
        </NavLink>
      ))}
    </nav>
  )
}

function AppInner() {
  useFocusMainOnRoute()
  const { state, updateState, persistNotice, dismissPersistNotice } = useAppStore()
  const soundEnabled = state?.settings?.soundEffectsEnabled ?? true
  const reducedMotion = state?.settings?.reducedMotion ?? false

  return (
    <GamificationProvider state={state} updateState={updateState}>
      <QuestProvider state={state} updateState={updateState}>
        <div className="app">
          <StorageNoticeBanner kind={persistNotice} onDismiss={dismissPersistNotice} />
          <IhkParallaxBackdrop reducedMotion={reducedMotion} />
          <KonamiPrism />
          <LevelUpCelebration />
          <StreakMilestoneToast />
          <GlobalUiFeedback />
          <div className="app-hud-stack">
            <StatusBar />
            <Nav soundEnabled={soundEnabled} reducedMotion={reducedMotion} />
          </div>
          <Suspense fallback={<RouteFallback />}>
            <main id="main-content" className="app__main" tabIndex={-1}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/lernen/session" element={<LernenPage />} />
                <Route path="/lernen" element={<LernenHubPage />} />
                <Route path="/battle/arena" element={<BattleArenaPage />} />
                <Route path="/battle/leaderboard" element={<BattleLeaderboardPage />} />
                <Route path="/battle" element={<BattleHubPage />} />
                <Route path="/lernabenteuer" element={<LernAbenteuerPage />} />
                <Route path="/pruefung" element={<PruefungPage />} />
                <Route path="/statistik" element={<StatistikPage />} />
                <Route path="/quests" element={<DecksPage />} />
                <Route path="/decks" element={<DecksPage />} />
                <Route path="/teil2-aufgaben" element={<Teil2AufgabenPage />} />
                <Route path="/ap-schwerpunkte" element={<ApSchwerpunktePage />} />
                <Route path="/ihk-mindmap" element={<IhkMindmapPage />} />
                <Route path="/einstellungen" element={<EinstellungenPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
          </Suspense>
          <InstallPrompt />
        </div>
      </QuestProvider>
    </GamificationProvider>
  )
}

function NotFoundPage() {
  return (
    <article className="page page--lost">
      <p className="page__eyebrow">404</p>
      <h1 className="page__h1">Seite nicht gefunden</h1>
      <p className="page__lead">Diese Adresse gibt es nicht. Über die Navigation kommst du zurück.</p>
      <div className="page__actions">
        <Link to="/" className="btn btn--primary">
          Zur Startseite
        </Link>
      </div>
    </article>
  )
}

export default AppInner
