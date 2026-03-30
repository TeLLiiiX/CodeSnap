/**
 * QuestContext – domains, quests (decks), unlock logic
 * Bridges legacy "areas/decks" with gamified "domains/quests"
 */

import React, { useContext, useMemo } from 'react'
import { DEFAULT_DOMAINS, DEFAULT_QUESTS } from '../data/ihk-default-quests.js'
import { DOMAIN_COLORS } from '../lib/gamification/constants.js'

const QuestContext = React.createContext(null)

/** Map legacy area/deck to domain/quest for backwards compat */
export function useLegacyMapping(state) {
  const areas = state?.areas ?? []
  const decks = state?.decks ?? []
  const domains = (state?.domains ?? DEFAULT_DOMAINS).length ? state.domains : DEFAULT_DOMAINS
  const quests = (state?.quests ?? []).length ? state.quests : (decks.length ? decks.map((d) => ({ ...d, domainId: d.areaId })) : DEFAULT_QUESTS)

  return {
    domains: domains.length ? domains : areas.map((a) => ({ ...a, id: a.id, title: a.title, difficulty: 'medium' })),
    quests: quests.length ? quests : decks,
  }
}

export function QuestProvider({ children, state }) {
  const { domains, quests } = useLegacyMapping(state)

  const isDomainUnlocked = useMemo(() => {
    const unlocked = new Set()
    // TODO: completedQuestIds aus Fortschritt ableiten für präzisere Freischaltung

    const check = (id) => {
      if (unlocked.has(id)) return true
      const dom = domains.find((d) => d.id === id)
      if (!dom) return true
      if (!dom.unlockRequirement) {
        unlocked.add(id)
        return true
      }
      if (check(dom.unlockRequirement)) unlocked.add(id)
      return unlocked.has(id)
    }
    domains.forEach((d) => check(d.id))
    return (id) => unlocked.has(id)
  }, [domains])

  const getDomainColor = (domain) => DOMAIN_COLORS[domain?.difficulty ?? 'medium'] ?? DOMAIN_COLORS.medium

  const value = useMemo(
    () => ({
      domains,
      quests,
      isDomainUnlocked,
      getDomainColor,
    }),
    [domains, quests, isDomainUnlocked]
  )

  return <QuestContext.Provider value={value}>{children}</QuestContext.Provider>
}

export function useQuest() {
  const ctx = useContext(QuestContext)
  return ctx ?? { domains: [], quests: [], isDomainUnlocked: () => true, getDomainColor: () => '#3b82f6' }
}
