/**
 * Interaktive IHK-Master-Mindmap (Neon-Theme, Abhängigkeitskanten, Klick → Code-Harvest /lernen).
 * @module renderIHKMindmap
 */

import './renderIHKMindmap.css'

const PREFERRED_AREA_ORDER = [
  'Netzwerke',
  'Hardware',
  'Systemintegration',
  'Programmierung',
  'Datenbanken',
  'Sicherheit',
  'BWL & WiSo',
  'Querschnitt',
]

const RELEVANCE_GLOW = {
  AP1: { rgb: '34, 211, 238' },
  'AP2-AE': { rgb: '167, 139, 250' },
  'AP2-FISI': { rgb: '251, 146, 60' },
}

const COL_W = 272
const ROW_H = 92
const PAD = 44
const NODE_W = COL_W - 20
const NODE_H = 76

/**
 * @param {Array<{ id: string, area: string }>} nodes
 */
export function buildAreaColumnOrder(nodes) {
  const order = [...PREFERRED_AREA_ORDER]
  const seen = new Set(order)
  for (const n of nodes) {
    if (n.area && !seen.has(n.area)) {
      order.push(n.area)
      seen.add(n.area)
    }
  }
  return order
}

/**
 * @param {Array<{ id: string, area: string, depends_on?: string[] }>} nodes
 */
export function layoutIhkMasterMap(nodes) {
  const areaOrder = buildAreaColumnOrder(nodes)
  const byArea = new Map()
  for (const n of nodes) {
    const a = n.area || '—'
    if (!byArea.has(a)) byArea.set(a, [])
    byArea.get(a).push(n)
  }

  let maxRows = 0
  /** @type {Map<string, { x: number, y: number, w: number, h: number }>} */
  const geom = new Map()

  areaOrder.forEach((area, col) => {
    const list = byArea.get(area) || []
    maxRows = Math.max(maxRows, list.length)
    list.forEach((n, row) => {
      const x = PAD + col * COL_W
      const y = PAD + row * ROW_H
      geom.set(n.id, { x, y, w: NODE_W, h: NODE_H })
    })
  })

  const width = PAD * 2 + areaOrder.length * COL_W
  const height = PAD * 2 + maxRows * ROW_H + 24

  return { areaOrder, geom, width, height, colW: COL_W, rowH: ROW_H }
}

/**
 * @param {Array<{ depends_on?: string[], id: string }>} nodes
 * @returns {Array<{ from: string, to: string }>}
 */
export function buildDependencyEdges(nodes) {
  const edges = []
  for (const n of nodes) {
    const deps = n.depends_on
    if (!Array.isArray(deps)) continue
    for (const fromId of deps) {
      if (fromId && fromId !== n.id) edges.push({ from: fromId, to: n.id })
    }
  }
  return edges
}

function relevanceStyle(rel) {
  const g = RELEVANCE_GLOW[rel] ?? RELEVANCE_GLOW.AP1
  return {
    '--ihk-node-rgb': g.rgb,
  }
}

/**
 * Rendert die Mindmap in einen Container (Vanilla DOM).
 *
 * @param {HTMLElement} container
 * @param {{
 *   data: { nodes: Array<Record<string, unknown>> },
 *   getNodeStatus?: (node: Record<string, unknown>) => 'locked'|'in_progress'|'mastered',
 *   onNavigate: (pathWithQuery: string) => void,
 * }} options
 * @returns {() => void} cleanup
 */
export function renderIHKMindmap(container, options) {
  const { data, getNodeStatus, onNavigate } = options
  const nodes = Array.isArray(data?.nodes) ? data.nodes : []
  const layout = layoutIhkMasterMap(nodes)
  const edges = buildDependencyEdges(nodes)

  container.classList.add('ihk-mindmap-root')
  container.innerHTML = ''

  const scroll = document.createElement('div')
  scroll.className = 'ihk-mindmap__scroll'
  const stage = document.createElement('div')
  stage.className = 'ihk-mindmap__stage'
  stage.style.width = `${layout.width}px`
  stage.style.height = `${layout.height}px`
  stage.style.minWidth = `${layout.width}px`
  stage.style.minHeight = `${layout.height}px`

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('class', 'ihk-mindmap__svg')
  svg.setAttribute('width', String(layout.width))
  svg.setAttribute('height', String(layout.height))
  svg.setAttribute('aria-hidden', 'true')

  const fragment = document.createDocumentFragment()
  for (const e of edges) {
    const ga = layout.geom.get(e.from)
    const gb = layout.geom.get(e.to)
    if (!ga || !gb) continue
    const x1 = ga.x + ga.w / 2
    const y1 = ga.y + ga.h
    const x2 = gb.x + gb.w / 2
    const y2 = gb.y
    const mid = (y1 + y2) / 2
    const d = `M ${x1} ${y1} C ${x1} ${mid}, ${x2} ${mid}, ${x2} ${y2}`
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
    path.setAttribute('d', d)
    path.setAttribute('class', 'ihk-mindmap__edge')
    fragment.appendChild(path)
  }
  svg.appendChild(fragment)
  stage.appendChild(svg)

  for (const n of nodes) {
    const g = layout.geom.get(n.id)
    if (!g) continue
    const el = document.createElement('button')
    el.type = 'button'
    el.className = 'ihk-mindmap__node'
    el.dataset.id = n.id
    const status = getNodeStatus ? getNodeStatus(n) : n.status || 'locked'
    el.dataset.status = status
    el.dataset.relevance = n.relevance || 'AP1'
    Object.assign(el.style, relevanceStyle(n.relevance))
    el.style.left = `${g.x}px`
    el.style.top = `${g.y}px`
    el.style.width = `${g.w}px`
    el.style.minHeight = `${g.h}px`

    const title = document.createElement('span')
    title.className = 'ihk-mindmap__node-topic'
    title.textContent = n.topic || n.id

    const meta = document.createElement('span')
    meta.className = 'ihk-mindmap__node-meta'
    const area = document.createElement('span')
    area.className = 'ihk-mindmap__node-area'
    area.textContent = n.area || ''
    const rel = document.createElement('span')
    rel.className = 'ihk-mindmap__node-rel'
    rel.textContent = n.relevance || ''
    const st = document.createElement('span')
    st.className = 'ihk-mindmap__node-state'
    st.textContent =
      status === 'mastered' ? 'Mastered' : status === 'in_progress' ? 'Läuft' : 'Offen'

    meta.append(area, rel, st)
    el.append(title, meta)

    const link = typeof n.mission_link === 'string' ? n.mission_link : ''
    el.title = `${n.topic} — Code-Harvest starten`

    const activate = () => {
      if (link) onNavigate(link)
    }
    el.addEventListener('click', activate)
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault()
        activate()
      }
    })

    stage.appendChild(el)
  }

  scroll.appendChild(stage)
  container.appendChild(scroll)

  const legend = document.createElement('div')
  legend.className = 'ihk-mindmap__legend'
  legend.innerHTML = `
    <span class="ihk-mindmap__legend-item ihk-mindmap__legend--ap1">AP1</span>
    <span class="ihk-mindmap__legend-item ihk-mindmap__legend--ae">AP2 Anwendungsentwicklung</span>
    <span class="ihk-mindmap__legend-item ihk-mindmap__legend--fisi">AP2 Systemintegration</span>
    <span class="ihk-mindmap__legend-hint">Kanten = empfohlene Lernreihenfolge · Klick startet Mission</span>
  `
  container.appendChild(legend)

  return () => {
    container.innerHTML = ''
    container.classList.remove('ihk-mindmap-root')
  }
}
