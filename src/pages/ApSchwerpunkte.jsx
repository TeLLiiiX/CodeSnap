import React from 'react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle.js'
import { AP_SCHWERPUNKTE_PATH_PREFIX } from '../data/cards/theme-bw-ap-pillars.js'
import './ApSchwerpunkte.css'

const PB_BANK = 'Prüfungsbank · BW & IHK'

function learnZone(zoneLabel) {
  return `/lernen?zone=${encodeURIComponent(zoneLabel)}`
}

function learnPrefix(prefix) {
  return `/lernen?zonePrefix=${encodeURIComponent(prefix)}`
}

const LINK_ALL_SCHWERPUNKTE = learnPrefix(AP_SCHWERPUNKTE_PATH_PREFIX)
const LINK_ALL_PRUEFUNGSBANK = learnPrefix(PB_BANK)

const PILLARS = [
  {
    title: 'Wirtschaftlichkeit & kaufmännische Prozesse',
    zoneSuffix: 'Wirtschaft',
    bullets: [
      'Angebotsvergleich: Kalkulationsschema (Listenpreis → Einstand), NWA',
      'TCO, ROI, Amortisation, Break-Even',
      'Stromkosten, CO₂-Vergleiche',
      'Kauf-, Werk-, Dienst-, Miet-, Leasingvertrag; Mangel vs. Verzug',
      'Make-or-Buy',
    ],
  },
  {
    title: 'Projektmanagement & Planung',
    zoneSuffix: 'Projektmanagement',
    bullets: [
      'Netzplan: Vorwärts-/Rückwärtsrechnung, GP/FP, kritischer Pfad',
      'Gantt',
      'Lastenheft vs. Pflichtenheft',
      'Wasserfall vs. Scrum (Rollen, Sprints, Artefakte)',
      'Tuckman: Forming → Storming → Norming → Performing',
    ],
  },
  {
    title: 'IT-Systeme, Hardware & Peripherie',
    zoneSuffix: 'Hardware',
    bullets: [
      'CPU, RAM (DDR, Kanäle), Mainboard, Busse',
      'HDD / SSD / NVMe',
      'Schnittstellen (USB-C, Thunderbolt, HDMI, DisplayPort, RJ45)',
      'USV: VFD, VI, VFI; Dimensionierung (VA, cos φ)',
      'RAID 0, 1, 5, 10',
    ],
  },
  {
    title: 'Netzwerktechnik',
    zoneSuffix: 'Netzwerk',
    bullets: [
      'OSI-Schichten',
      'IPv4-Subnetting; IPv6 (Aufbau, ::, Adressarten)',
      'DNS, DHCP (DORA), HTTP/S, SSH, FTP, SMTP, IMAP/POP3 + Ports',
      'Diagnose: ping, ipconfig, tracert, nslookup, arp, netstat',
    ],
  },
  {
    title: 'IT-Sicherheit & Datenschutz',
    zoneSuffix: 'Sicherheit',
    bullets: [
      'CIA: Vertraulichkeit, Integrität, Verfügbarkeit',
      'TOM (Zutritt, Zugang, Zugriff, Weitergabe …)',
      'Backup: Voll, inkrementell, differentiell; 3-2-1; RTO/RPO',
      'DSGVO-Grundsätze, Datenschutzbeauftragte',
      'Malware, Phishing, DDoS',
    ],
  },
  {
    title: 'Softwareentwicklung & Logik (BW)',
    zoneSuffix: 'Software',
    bullets: [
      'SQL, ER-Modell, Normalisierung',
      'Pseudocode, Struktogramm, PAP',
      'UML: Use-Case, Aktivität, Klassen',
      'Schreibtischtest',
    ],
  },
  {
    title: 'Arbeitsplatzgestaltung & Ergonomie',
    zoneSuffix: 'Ergonomie',
    bullets: [
      'ArbStättV / ASR: Beleuchtung (~500 lx), Abstände, Monitor',
      'Software-Ergonomie, Barrierefreiheit, CI',
      'Green IT, Recycling, Siegel (Energy Star, TCO)',
      'SLA: Verfügbarkeit, Reaktions-, Wiederherstellungszeit',
    ],
  },
]

export function ApSchwerpunktePage() {
  useDocumentTitle('AP · Schwerpunkte & PDFs')

  return (
    <article className="page apguide">
      <p className="page__eyebrow">Baden-Württemberg · FIAE</p>
      <h1 className="page__h1">AP-Schwerpunkte & Original-PDFs</h1>
      <p className="page__lead">
        Hier sind die sieben Themensäulen mit Stichworten, passenden Lernkarten in der App und dem PDF-Archiv aus deinen Uploads unter{' '}
        <code>public/assets/game/aufgaben</code>. Nach neuen Dateien: <code>npm run teil2:manifest</code> ausführen.
      </p>

      <div className="apguide__actions">
        <Link className="btn btn--primary" to={LINK_ALL_SCHWERPUNKTE}>
          Alle neuen Schwerpunkt-Karten
        </Link>
        <Link className="btn btn--ghost" to={LINK_ALL_PRUEFUNGSBANK}>
          Gesamte Prüfungsbank (BW &amp; IHK)
        </Link>
        <Link className="btn btn--ghost" to="/teil2-aufgaben">
          PDF-Aufgaben &amp; Lösungen
        </Link>
        <Link className="btn btn--ghost" to="/ihk-mindmap">
          IHK Master Map (Mindmap)
        </Link>
        <Link className="btn btn--ghost" to="/lernen">
          Lernen ohne Filter
        </Link>
      </div>

      <section className="apguide__grid" aria-label="Themensäulen">
        {PILLARS.map((p, i) => {
          const zone = `${AP_SCHWERPUNKTE_PATH_PREFIX} · ${p.zoneSuffix}`
          return (
            <section key={p.zoneSuffix} className="apguide__card">
              <span className="apguide__card-index" aria-hidden>
                {i + 1} / {PILLARS.length}
              </span>
              <h2 className="apguide__card-title">{p.title}</h2>
              <ul className="apguide__bullets">
                {p.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <Link className="apguide__learn" to={learnZone(zone)}>
                Nur diese Säule lernen →
              </Link>
            </section>
          )
        })}
      </section>

      <div className="page__actions apguide__footer">
        <Link to="/" className="btn btn--ghost">
          ← Hub
        </Link>
      </div>
    </article>
  )
}
