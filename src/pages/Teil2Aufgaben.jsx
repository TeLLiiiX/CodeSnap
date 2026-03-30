import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { publicAssetUrl } from '../lib/publicAssetUrl.js'
import manifest from '../data/teil2-pdf-manifest.json'
import './Teil2Aufgaben.css'

const BASE = manifest.basePath

function isLikelyTeil2(b) {
  const hay = `${b.sectionLabel} ${b.folderLabel}`.toLowerCase()
  return hay.includes('teil2') || hay.includes('teil 2') || hay.includes('_teil2')
}

function pdfUrl(rel) {
  if (!rel) return null
  return publicAssetUrl(`${BASE}/${rel}`)
}

export function Teil2AufgabenPage() {
  useDocumentTitle('AP · Originalaufgaben (PDF)')
  const [query, setQuery] = useState('')
  const [teil2Only, setTeil2Only] = useState(false)

  const filtered = useMemo(() => {
    const bundles = manifest.bundles ?? []
    const q = query.trim().toLowerCase()
    return bundles.filter((b) => {
      if (teil2Only && !isLikelyTeil2(b)) return false
      if (!q) return true
      const blob = `${b.sectionLabel} ${b.folderLabel} ${b.stemLabel}`.toLowerCase()
      return blob.includes(q)
    })
  }, [query, teil2Only])

  const grouped = useMemo(() => {
    const m = new Map()
    for (const b of filtered) {
      const key = b.sectionLabel || '—'
      if (!m.has(key)) m.set(key, [])
      m.get(key).push(b)
    }
    return [...m.entries()].sort(([a], [b2]) => a.localeCompare(b2, 'de'))
  }, [filtered])

  return (
    <article className="page teil2">
      <p className="page__eyebrow">IHK · Prüfungsunterlagen</p>
      <h1 className="page__h1">Originalaufgaben (PDF)</h1>
      <p className="page__lead">
        Aufgaben und Lösungen aus <code>public/assets/game/aufgaben</code> – zum Üben wie in der echten Prüfung.
        Nach dem Kopieren neuer PDFs: <code>npm run teil2:manifest</code> ausführen, damit die Liste aktuell bleibt.{' '}
        <Link to="/ap-schwerpunkte">Themensäulen &amp; passende Karten</Link>
      </p>

      <div className="teil2__toolbar">
        <label className="teil2__search">
          <span className="visually-hidden">Suche</span>
          <input
            type="search"
            className="teil2__input"
            placeholder="Suche (Jahr, BT, AE, SI, …)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </label>
        <label className="teil2__toggle">
          <input type="checkbox" checked={teil2Only} onChange={(e) => setTeil2Only(e.target.checked)} />
          <span>Nur Ordner „Teil 2“</span>
        </label>
      </div>

      <p className="teil2__meta" role="status">
        {filtered.length} von {(manifest.bundles ?? []).length} Einträgen
        {manifest.pdfCount != null ? ` · ${manifest.pdfCount} PDF-Dateien gesamt` : ''}
      </p>

      <div className="teil2__sections">
        {grouped.map(([section, rows]) => (
          <section key={section} className="teil2__section">
            <h2 className="teil2__section-title">{section === '.' ? 'Weitere Dateien' : section}</h2>
            <div className="teil2__table-wrap">
              <table className="teil2__table">
                <thead>
                  <tr>
                    <th scope="col">Thema / Datei</th>
                    <th scope="col">Unterordner</th>
                    <th scope="col">Aufgabe</th>
                    <th scope="col">Lösung</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((b, ri) => (
                    <tr key={b.id ?? `${section}::${b.stemLabel ?? ri}`}>
                      <td className="teil2__stem">{b.stemLabel}</td>
                      <td className="teil2__folder">{b.folderLabel !== b.sectionLabel ? b.folderLabel : '—'}</td>
                      <td>
                        {b.taskRel ? (
                          <a
                            className="teil2__link"
                            href={pdfUrl(b.taskRel)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            PDF öffnen
                          </a>
                        ) : (
                          <span className="teil2__na">—</span>
                        )}
                      </td>
                      <td>
                        {b.solutionRel ? (
                          <a
                            className="teil2__link teil2__link--muted"
                            href={pdfUrl(b.solutionRel)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Lösung
                          </a>
                        ) : (
                          <span className="teil2__na">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="teil2__empty">Keine Treffer – Filter zurücksetzen oder Suchbegriff ändern.</p>
      )}

      <div className="page__actions teil2__footer">
        <Link to="/" className="btn btn--ghost">
          ← Hub
        </Link>
        <Link to="/ap-schwerpunkte" className="btn btn--ghost">
          AP-Schwerpunkte
        </Link>
        <Link to="/lernen" className="btn btn--primary">
          Zur Lern-Quest
        </Link>
      </div>
    </article>
  )
}
