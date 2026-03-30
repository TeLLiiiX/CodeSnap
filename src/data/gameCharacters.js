/**
 * Spielbare Avatare – Assets unter public/assets/game/icons/ (Hub-Icons als Charakterbasis).
 * Eigene PNG/SVG: gleiche Pfade unter public/ ablegen.
 */

export const DEFAULT_AVATAR_ID = 'agent-forge'

export const GAME_CHARACTERS = [
  {
    id: 'agent-grid',
    name: 'Raster',
    title: 'Quest-Jäger',
    publicPath: 'assets/game/icons/hub-grid.svg',
  },
  {
    id: 'agent-forge',
    name: 'Schmied',
    title: 'Build & Craft',
    publicPath: 'assets/game/icons/hub-forge.svg',
  },
  {
    id: 'agent-boss',
    name: 'Gladiator',
    title: 'Boss-Modus',
    publicPath: 'assets/game/icons/hub-boss.svg',
  },
  {
    id: 'agent-trophy',
    name: 'Champion',
    title: 'Trophy Run',
    publicPath: 'assets/game/icons/hub-trophy.svg',
  },
  {
    id: 'agent-settings',
    name: 'Operator',
    title: 'Control',
    publicPath: 'assets/game/icons/hub-settings.svg',
  },
]

export function getCharacterById(id) {
  const found = GAME_CHARACTERS.find((c) => c.id === id)
  return found ?? GAME_CHARACTERS.find((c) => c.id === DEFAULT_AVATAR_ID) ?? GAME_CHARACTERS[0]
}
