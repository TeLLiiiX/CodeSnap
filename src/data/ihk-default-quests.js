/**
 * IHK Heilbronn-Franken default quests based on Rahmenlehrplan
 * AP1: Hardware, Netzwerk, IT-Sicherheit
 * AP2: UML, SQL, API, Design Patterns, WiSo
 */

import { DEFAULT_CARD_COUNT } from './defaultCardCount.js'

export const DEFAULT_DOMAINS = [
  {
    id: 'domain-ap1-basics',
    title: 'Basis-Citadelle',
    subtitle: 'AP1 Grundlagen',
    difficulty: 'easy',
    unlockRequirement: null,
    sortIndex: 0,
  },
  {
    id: 'domain-ap1-hardware',
    title: 'Hardware-Turm',
    subtitle: 'Hardware & Arbeitsplatz',
    difficulty: 'easy',
    unlockRequirement: 'domain-ap1-basics',
    sortIndex: 1,
  },
  {
    id: 'domain-ap1-network',
    title: 'Netzwerk-Citadelle',
    subtitle: 'TCP/IP, Subnetze, Protokolle',
    difficulty: 'medium',
    unlockRequirement: 'domain-ap1-basics',
    sortIndex: 2,
  },
  {
    id: 'domain-ap1-security',
    title: 'Sicherheits-Dungeon',
    subtitle: 'IT-Sicherheit & Datenschutz',
    difficulty: 'medium',
    unlockRequirement: 'domain-ap1-basics',
    sortIndex: 3,
  },
  {
    id: 'domain-ap2-uml',
    title: 'UML-Akademie',
    subtitle: 'Klassendiagramme, Sequenzdiagramme',
    difficulty: 'medium',
    unlockRequirement: 'domain-ap1-basics',
    sortIndex: 4,
  },
  {
    id: 'domain-ap2-sql',
    title: 'Datenbank-Dungeon',
    subtitle: 'SQL, Normalisierung',
    difficulty: 'medium',
    unlockRequirement: 'domain-ap2-uml',
    sortIndex: 5,
  },
  {
    id: 'domain-ap2-api',
    title: 'API-Bastion',
    subtitle: 'REST, HTTP, API-Design',
    difficulty: 'hard',
    unlockRequirement: 'domain-ap2-sql',
    sortIndex: 6,
  },
  {
    id: 'domain-ap2-patterns',
    title: 'Design-Pattern-Festung',
    subtitle: 'Entwurfsmuster',
    difficulty: 'hard',
    unlockRequirement: 'domain-ap2-api',
    sortIndex: 7,
  },
  {
    id: 'domain-wiso',
    title: 'WiSo-Wacht',
    subtitle: 'Wirtschafts- und Sozialkunde',
    difficulty: 'easy',
    unlockRequirement: 'domain-ap1-basics',
    sortIndex: 8,
  },
  {
    id: 'domain-ihk-heilbronn',
    title: 'IHK Heilbronn Special',
    subtitle: 'Regionale Prüfungsschwerpunkte',
    difficulty: 'expert',
    unlockRequirement: 'domain-ap2-patterns',
    sortIndex: 9,
  },
  {
    id: 'domain-aaa-paket',
    title: 'AAA Lernpaket',
    subtitle: 'Mündlich, CMD, Angriffsmuster (externes Material)',
    difficulty: 'medium',
    unlockRequirement: 'domain-ap1-basics',
    sortIndex: 10,
  },
]

/** Default quests (formerly decks) per domain */
export const DEFAULT_QUESTS = [
  { id: 'quest-welcome', domainId: 'domain-ap1-basics', title: 'Willkommen im Grid', description: 'Einstiegs-Quest für die IT-Welt', isDailyQuest: true, sortIndex: 0 },
  {
    id: 'quest-ihk-master-bank',
    domainId: 'domain-ap1-basics',
    title: 'IHK Master-Fragenbank',
    description: `${DEFAULT_CARD_COUNT} Karten: AP1, AP2, WiSo, Prüfung & Region`,
    isDailyQuest: false,
    sortIndex: 1,
  },
  { id: 'quest-hardware-1', domainId: 'domain-ap1-hardware', title: 'Hardware-Grundlagen', description: 'CPU, RAM, Peripherie', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-hardware-2', domainId: 'domain-ap1-hardware', title: 'Konfiguration & Nutzereinweisung', description: 'AP1 Prüfungsbereich', isDailyQuest: false, sortIndex: 2 },
  { id: 'quest-network-1', domainId: 'domain-ap1-network', title: 'TCP/IP & Subnetting', description: 'IPv4, CIDR, Subnetze', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-network-2', domainId: 'domain-ap1-network', title: 'Protokolle & Dienste', description: 'HTTP, DNS, DHCP', isDailyQuest: false, sortIndex: 1 },
  { id: 'quest-security-1', domainId: 'domain-ap1-security', title: 'IT-Sicherheit', description: 'Viren, Firewall, Backup', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-security-2', domainId: 'domain-ap1-security', title: 'Datenschutz (DSGVO)', description: 'AP1-relevant', isDailyQuest: false, sortIndex: 1 },
  { id: 'quest-uml-1', domainId: 'domain-ap2-uml', title: 'Klassendiagramme', description: 'UML Notation', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-uml-2', domainId: 'domain-ap2-uml', title: 'Sequenz- & Aktivitätsdiagramme', description: 'AP2 Softwareplanung', isDailyQuest: false, sortIndex: 1 },
  { id: 'quest-sql-1', domainId: 'domain-ap2-sql', title: 'SQL Grundlagen', description: 'SELECT, INSERT, UPDATE, DELETE', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-sql-2', domainId: 'domain-ap2-sql', title: 'Normalisierung & Joins', description: '1NF bis 3NF', isDailyQuest: false, sortIndex: 1 },
  { id: 'quest-api-1', domainId: 'domain-ap2-api', title: 'REST & HTTP', description: 'Methoden, Statuscodes', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-api-2', domainId: 'domain-ap2-api', title: 'API-Design', description: 'Endpoints, Versioning', isDailyQuest: false, sortIndex: 1 },
  { id: 'quest-patterns-1', domainId: 'domain-ap2-patterns', title: 'Erzeugungsmuster', description: 'Singleton, Factory', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-patterns-2', domainId: 'domain-ap2-patterns', title: 'Struktur- und Verhaltensmuster', description: 'Adapter, Observer', isDailyQuest: false, sortIndex: 1 },
  { id: 'quest-wiso-1', domainId: 'domain-wiso', title: 'Wirtschafts- und Sozialkunde', description: 'Betriebsorganisation, Recht', isDailyQuest: false, sortIndex: 0 },
  { id: 'quest-ihk-special', domainId: 'domain-ihk-heilbronn', title: 'IHK Heilbronn-Franken Spezial', description: 'Lokal betonte Themen', isDailyQuest: false, sortIndex: 0 },
  {
    id: 'quest-aaa-bundle',
    domainId: 'domain-aaa-paket',
    title: 'AAA · Mündlich & Praxis',
    description: 'Im Lernen: Filter „AAA ·“ (Fragekatalog, CMD, Angriffsmuster)',
    isDailyQuest: false,
    sortIndex: 0,
  },
]
