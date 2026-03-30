/**
 * Tiefenblick – AP1 · Sicherheit & Datenschutz (Roadmap Schritt 4)
 */

export const AP1_SECURITY_MASTERCLASS = {
  'se-f01': `**Vertraulichkeit** (Confidentiality): Informationen sind nur für **befugte** Personen oder Systeme **lesbar** – Unbefugte nicht.

**Maßnahmen:** Verschlüsselung, Zugriffskontrolle, Need-to-know, sichere Kanäle (TLS).

**Prüfung:** Nicht mit **Integrität** verwechseln – Vertraulichkeit = **Wer darf es wissen?**`,

  'se-f02': `**Integrität**: Daten sind **unverfälscht** und **vollständig** – niemand hat sie unbemerkt geändert oder Teile entfernt.

**Maßnahmen:** Checksummen/Hashes, digitale Signaturen, Versionskontrolle, Schreibschutz.

**Abgrenzung:** **Verfügbarkeit** betrifft „erreichbar“; Integrität = **Inhalt stimmt**.`,

  'se-f03': `**Verfügbarkeit** (Availability): Systeme und Daten sind **wenn gebraucht nutzbar** – Ausfälle, Überlast und Angriffe (DoS) sind die klassischen Gegenspieler.

**Maßnahmen:** Redundanz, Backups, Wartungsfenster planen, Kapazität, Incident Response.

**CIA:** Zusammen mit Vertraulichkeit und Integrität die **drei Eckpfeiler** der IT-Sicherheit.`,

  'se-f04': `Die **CIA-Triade** fasst Kernziele zusammen: **C**onfidentiality, **I**ntegrity, **A**vailability – auf Deutsch oft **Vertraulichkeit, Integrität, Verfügbarkeit**.

In Prüfungen manchmal **erweitert** (z. B. Authentizität, Nachweisbarkeit) – für AP1 reicht meist **CIA**.

**Merke:** Kein Ziel ersetzt das andere; **Trade-offs** sind normal (strengere Sicherheit kann UX kosten).`,

  'se-f05': `**Phishing**: Täuschung per **E-Mail, SMS, Webseite** oder Anruf, damit du **Zugangsdaten**, TANs oder **Malware-Installation** lieferst.

**Varianten:** Spear Phishing (zielgenau), Smishing, Vishing.

**Schutz:** Misstrauen bei Dringlichkeit, **keine** Links aus dubiosen Mails klicken, offizielle Kanäle nutzen, **MFA**.`,

  'se-f06': `**Ransomware** verschlüsselt oder sperrt Daten und **erpresst Lösegeld** – oft kombiniert mit **Datendiebstahl** (Double Extortion).

**Wichtig:** Backups **offline/air-gapped**, **Patching**, E-Mail-Filter, Schulung – **Zahlung** garantiert keine Wiederherstellung.

**BCDR:** Incident-Plan: Isolieren, forensische Spuren, Wiederherstellung statt blind zahlen.`,

  'se-f07': `**Trojaner** tarnt sich als **nützliche Software** (Spiel, Tool), führt aber **versteckte Schadfunktionen** aus – anders als reiner **Wurm** nicht zwingend selbstverbreitend.

**Lieferwege:** Downloads, E-Mail-Anhänge, kompromittierte Webseiten.

**Merke:** „Virus“ umgangssprachlich oft Sammelbegriff – präzise: **Trojaner** = Tarnung + Nutzlast.`,

  'se-f08': `Eine **Firewall** filtert und kontrolliert **Netzwerkverkehr** nach Regeln (Ports, IPs, Zonen) – **Grenze** zwischen Vertrauensbereichen.

**Typen:** Host-Firewall (OS), **Perimeter**-Firewall, Next-Gen mit App-Erkennung.

**Grenzen:** Kein Ersatz für **Patches** oder **sichere Apps** – nur **ein** Layer der **Defense in Depth**.`,

  'se-f09': `**IDS** (**Intrusion Detection System**) **erkennt** verdächtige Muster und **alarmiert** – greift meist **nicht** aktiv ein.

**IPS** (**… Prevention**) kann **blockieren** oder Sessions **unterbrechen** – höheres Risiko für **False Positives**.

**Prüfung:** IDS = **passiv/warnend**, IPS = **aktiv** in den Datenstrom.`,

  'se-f10': `**2FA** (**Zwei-Faktor-Authentifizierung**): Zwei **unterschiedliche** Kategorien – typisch **Wissen** (Passwort) + **Besitz** (App, Token) oder **Inherence** (Biometrie).

**Schwach:** Zwei Mal nur „Wissen“ (zwei Passwörter) = **kein** echtes 2FA.

**Merke:** **MFA** ist der Überbegriff für **mehrere** Faktoren.`,

  'se-f11': `**Least Privilege**: Jeder Account, jeder Dienst bekommt nur die **minimal nötigen** Rechte – Reduziert **Schaden bei Kompromittierung**.

**Praxis:** Rollen statt Einzelrechte-Chaos, regelmäßige **Reviews**, **Service-Accounts** eingeschränkt.

**Verwandt:** **Need to know** (Daten) vs. Least Privilege oft **Rechte** auf Systemebene.`,

  'se-f12': `**Penetrationstest**: **Autorisierte** Sicherheitsprüfung mit **Angriffssimulation**, um **Schwachstellen** vor echten Angreifern zu finden.

**Abgrenzung:** Nicht gleich **Vulnerability Scan** – Pentest nutzt **Exploitation** und **Ketten**.

**Rechtlich:** Immer **schriftlicher Auftrag** und klarer **Scope** – sonst Straftat!`,

  'se-f13': `**Hardening**: Systeme **absichern** – unnötige **Dienste** aus, sichere **Defaults**, **Patches**, starke **Authentifizierung**, Logging.

**Baseline** + **CIS Benchmarks** sind Praxis-Referenzen.

**Merke:** „Aus der Kiste sicher“ gibt es selten – **Konfiguration** ist entscheidend.`,

  'se-f14': `**SIEM** (**Security Information and Event Management**): **Sammelt** Logs vieler Quellen, **korreliert** Ereignisse, unterstützt **Alerts** und **Forensik**.

**Use Case:** „Viele fehlgeschlagene Logins + Datenexfiltration“ als **Muster** erkennen.

**Ohne Prozesse** nur teure Log-Sammlung – **Playbooks** und Personal nötig.`,

  'se-f15': `**DSGVO**: **EU-Datenschutz-Grundverordnung** – einheitlicher Rahmen für **personenbezogene Daten** in der EU/EEA mit **hohen Bußgeldern**.

**Prinzipien:** Rechtmäßigkeit, Transparenz, Zweckbindung, **Datenminimierung**, Speicherbegrenzung …

**Merke:** **BDSG** und Landesgesetze **ergänzen** – für Prüfung oft **DSGVO-Art. 5** und **Betroffenenrechte** kennen.`,

  'se-f16': `**Personenbezogene Daten** sind alle Informationen, die eine **identifizierte oder identifizierbare** **natürliche Person** betreffen – Name, E-Mail, IP (oft), Standort, Kundennummer …

**Besondere Kategorien** (Art. 9): z. B. Gesundheit, Religion – **extra** streng.

**Pseudonymisierung** mindert Risiko, ersetzt aber **nicht** immer die Einordnung als personenbezogen.`,

  'se-f17': `**Verantwortlicher** (Controller): Entscheidet **allein oder gemeinsam** über **Zweck** und **Mittel** der Verarbeitung – trägt **Hauptpflichten** (Dokumentation, Rechtsgrundlage, Verträge …).

**Beispiel:** Unternehmen gegenüber **Kundendaten**.

**NICHT** automatisch der **Auftragsverarbeiter** – der handelt **im Auftrag**.`,

  'se-f18': `**Auftragsverarbeiter** (Processor): Verarbeitet Daten **im Auftrag** des Verantwortlichen – z. B. **Cloud-Hosting**, Payroll-Dienstleister.

**Pflicht:** **AV-Vertrag** Art. 28, **Weisungen** befolgen, **Subprozessoren** regeln.

**Merke:** Wer **Zweck bestimmt**, ist **Verantwortlicher** – nicht wer die Server besitzt.`,

  'se-f19': `**TOM**: **Technische und organisatorische Maßnahmen** zum Schutz personenbezogener Daten – Zutrittskontrolle, Verschlüsselung, Schulungen, **Zugriffskonzepte**, Backup …

In **Verzeichnis der Verarbeitungstätigkeiten** und **AV-Verträgen** zentral.

**Prüfung:** TOM = **konkrete** Schutzmaßnahmen, keine vage „wir nehmen uns vor“.`,

  'se-f20': `**Privacy by Design / Default**: Datenschutz **von Anfang an** in Produkt und Prozesse – **Datenminimierung** und sichere **Standards** **ohne** dass der Nutzer alles einstellen muss.

**Gegenteil:** Nachträgliches „Privacy Patch“ nach Go-live.

**Art. 25 DSGVO** – in Prüfungen oft mit **Privacy by Default** kombiniert abgefragt.`,

  'se-f21': `**Antivirus-/Endpoint-Schutz**: Erkennt **Malware** **signaturbasiert** und **heuristisch/verhaltensbasiert**, blockiert oder quarantänisiert.

**Grenzen:** **Zero-Day**, **Living off the Land**, verschlüsselte Payloads – **nicht** alleinige Lösung.

**EDR** geht tiefer (Endpoint Detection and Response).`,

  'se-f22': `**Zero-Day**: Sicherheitslücke, die **beim Ausnutzen** noch **keinen** (oder keinen wirksamen) **Patch** hat – Angreifer haben **Vorsprung**.

**Mitigation:** Defense in Depth, **Least Privilege**, **Netzsegmentierung**, Monitoring.

**Merke:** „Zero-Day“ bezieht sich auf **Wissen/Patch-Status**, nicht auf „keine Lücke existiert“.`,

  'se-f23': `**Social Engineering**: **Manipulation von Menschen** – Vertrauen, Autorität, Dringlichkeit ausnutzen, statt nur Software zu hacken.

**Klassiker:** Pretexting, Baiting, **Tailgating** am Zutritt.

**Schutz:** **Sensibilisierung**, klare **Prozesse** (keine Passwörter am Telefon), **Verifizierung**.`,

  'se-f24': `**Backup**: Kopie von Daten/Systemen zur **Wiederherstellung** nach Verlust (Hardware, Ransomware, Bedienfehler).

**Testen:** Restore-Übungen – ungetestetes Backup ist **Hypothese**.

**3-2-1** ist die **Faustregel** für Resilienz (Kopien, Medien, Offsite).`,

  'se-f25': `**3-2-1 Backup-Regel**: **3** Kopien der Daten, auf **2** verschiedenen **Medientypen**, **1** Kopie **extern/offline** (Air Gap) gegen Ransomware und Brand.

**Cloud** kann „offsite“ sein – aber **Verschlüsselung** und **Zugriffskontrolle** beachten.

**RTO/RPO** definieren, **wie schnell** und **wie aktuell** die Wiederherstellung sein muss.`,

  'se-m01': `**TLS** (früher SSL) schützt den **Transport**: **Verschlüsselung** (Vertraulichkeit), **Integrität** (MAC/AEAD), optional **Server-Authentifizierung** – **nicht** magisch „alles sicher“.

**Anwendungsdaten** können trotzdem unsicher sein (XSS, schlechte Logik).

**Merke:** TLS = **Kanal**; **CPU-Temperatur** etc. sind **Ablenkantworten**.`,

  'se-m02': `Passwörter **niemals** im **Klartext** speichern. **Richtig:** **Hash** (z. B. bcrypt/Argon2), **pro Passwort ein Salt**, **langsame** Funktion gegen **Brute-Force**.

**Base64** ist **Kodierung**, **kein** Schutz – sofort decodierbar.

**Pepper** (geheimer Server-Schlüssel) optional zusätzlich – Salt ist **pro Eintrag** öffentlich speicherbar.`,

  'se-m03': `**Beschwerderecht** Art. 77 DSGVO: Betroffene können sich bei einer **Aufsichtsbehörde** beschweren – **unabhängig** von anderen Rechten.

**Kein** Ersatz für **Abmahnung** beim Unternehmen, aber **wichtiger** Hebel.

**Merke:** „Nur USA“ / Fax-Spaßantworten sind **falsch**.`,

  'se-m04': `**Datenminimierung** (Art. 5 Abs. 1 lit. c): Nur **notwendige** personenbezogene Daten erheben – **so wenig wie möglich** für den Zweck.

**Gegenteil:** „Erst alles sammeln, später schauen“ – **DSGVO-kritisch**.

**Logs:** Müssen **befristet** und **zweckgebunden** sein – „keine Logs“ ist keine Definition von Minimierung.`,

  'se-m05': `**Einwilligung** muss nach Art. 6/7/8 DSGVO u. a. **freiwillig**, für den **spezifischen Zweck informiert**, in **eindeutiger** Handlung erfolgen – **kein** vorgehäktes Kästchen.

**Alternative Rechtsgrundlagen:** Vertrag, berechtigtes Interesse (mit **Abwägung**) …

**Merke:** Stillschweigende „Weiternutzung“ ist **riskant**.`,

  'se-m06': `**MFA** fügt **zusätzliche** Faktoren hinzu – ein **gestohlenes Passwort** reicht dann **meist nicht**.

**Ausnahmen:** **SIM-Swap**, **MFA-Fatigue**, **Phishing-Proxies** – deshalb **phishing-resistente** Faktoren (FIDO2) wo möglich.

**„Immer schwächer als Passwort“** ist **Unsinn**.`,

  'se-m07': `**Wurm** verbreitet sich **selbstständig** über Netzwerke/Schwachstellen/E-Mail – **ohne** dass du eine Datei manuell weitergeben musst.

**Klassischer Virus** hängt oft an **Hosts** (Datei ausführen) – heute verschwimmen Grenzen, aber **Prüfungsmerke**: Wurm = **autonomes** Spreading.

**„Nur Mac/Router“** sind **Stolperfallen**.`,

  'se-m08': `**Keylogger** zeichnet **Tastatureingaben** auf – **Software** (Malware) oder **Hardware** (USB-Dongle am PC).

**Gefahr:** Passwörter, PINs, **sensible** Formulare.

**Schutz:** Endpoint-Schutz, **virtuelle Tastatur** nur bedingt, **MFA** erschwert Replay der alleinigen Passwort-Eingabe.`,

  'se-m09': `**Brute-Force**: **Systematisches Durchprobieren** von Passwörtern/PINs – oft automatisiert mit **Wortlisten** (**Dictionary Attack** ist verwandt).

**Gegenmaßnahmen:** **Rate Limiting**, **Lockout**/Delay, **CAPTCHA**, starke Passwörter, **MFA**.

**„Schnelles Backup“** passt **semantisch nicht**.`,

  'se-m10': `**SQL-Injection**: Nicht vertrauenswürdige **Eingaben** werden in **SQL-Abfragen** eingebaut – Angreifer liest/ändert **Datenbank**-Inhalte.

**Schutz:** **Prepared Statements**/Parameterbinding, **Least Privilege** für DB-User, Input-Validation.

**Backup/VLAN** sind **fachfremd** – klassische **OWASP**-Thematik.`,

  'se-m11': `**XSS** (**Cross-Site Scripting**): Angreifer bringt **Skript** in eine Seite, die im **Browser des Opfers** läuft – **Session-Diebstahl**, Defacement, Keylogging im Browser.

**Typen:** Reflected, Stored, DOM-based.

**Schutz:** **Encoding**, **CSP**, sichere Frameworks – nicht mit **SQLi** verwechseln.`,

  'se-m12': `**CSRF** (**Cross-Site Request Forgery**): Opfer ist **eingeloggt**; bösartige Seite **löst** unwissentlich eine **Aktion** in der Session aus (z. B. Einstellung ändern).

**Schutz:** **CSRF-Token**, **SameSite-Cookies**, kritische Aktionen mit **Re-Auth**.

**Kein** CPU-Register-Thema – **Web-Sicherheit**.`,

  'se-m13': `**Sandboxing**: **Isolierte** Umgebung für **untrusted Code** – Browser-Tab, App-Container, **VM**, **Wasm**-Sandbox – **Schaden begrenzen**.

**Prinzip:** Kompromittierte App erreicht **nicht** das ganze OS.

**Druckerpool/WLAN-Kanal** sind **Absurdoptionen** in diesem Kontext.`,

  'se-m14': `**Need to know**: Jemand sieht nur **Informationen**, die für **seine Rolle/Aufgabe nötig** sind – eng mit **Least Privilege** und **Datenminimierung** verwandt.

**Militär/Enterprise** klassisch; **DSGVO** stützt ähnliche Ideen bei Zugriffen.

**„Alle sehen alles“** widerspricht dem Prinzip **vollständig**.`,

  'se-m15': `**Protokollierung** (**Logging**): **Nachvollziehbarkeit** **Wer hat wann was getan?** – Basis für **Forensik**, **Compliance**, **Incident Response**.

**Wichtig:** **Schutz** der Logs (Integrität, Zugriff), **Retention** nach Zweck.

**Marketing/Musik** sind **Distraktoren**.`,

  'se-m16': `**DSB** = **Datenschutzbeauftragter** (ggf. **extern**) – berät, **überwacht** Verarbeitungen, Anlaufstelle, **kooperiert** mit Behörden (**Art. 37–39**).

**Pflicht** nur unter **Bedingungen** (Kernverarbeitung, großmaßstäbliche **Art. 9/10**, Behörden …).

**Abkürzungs-Wortwitze** in MC-Antworten absichtlich **falsch**.`,

  'se-m17': `**Auftragsverarbeitung** nach **Art. 28 DSGVO** erfordert einen **Vertrag** mit **Pflichtinhalten** – **nicht** „optional immer“.

Regelt **Weisungen**, **TOM**, **Subauftragsverarbeiter**, **Löschung**, **Hilfe** bei Betroffenenrechten.

**„Nur USA/Krankenhäuser“** – **falsch**; **viele** SaaS-Szenarien sind **Auftragsverarbeitung**.`,

  'se-m18': `**Speicherbegrenzung** (Art. 5 Abs. 1 lit. e): Daten nur **so lange**, wie für Zwecke **nötig** oder **gesetzlich** vorgeschrieben – **Löschkonzepte** und **Fristen**.

**Unbegrenzt** ohne Rechtsgrundlage = **Problem**.

**„1 Tag“** pauschal = **Unsinn**; es kommt auf **Zweck** und **Recht** an.`,

  'se-m19': `**Pseudonymisierung** (Art. 4 Nr. 5): Identifikatoren werden durch **Kennung** ersetzt – **ohne Zusatzinformation** (getrennt aufbewahrt) **keine** Zuordnung zur Person.

**Reversibel** mit **Schlüssel** – unterscheidet sich von **Anonymisierung**.

**„Verschlüsselung = gleich“** – **falsch**; andere **Schutzziele** und **Definition**.`,

  'se-m20': `**Anonymisierung**: Daten lassen **keine** **Identifizierung** der Person mehr zu – **nicht** nur „schwer“, sondern **praktisch ausgeschlossen** (hohe Anforderung!).

**Einfaches** Entfernen des Namens reicht oft **nicht** (Kombination mit anderen Daten).

**Reversibel mit Passwort** = **eher** Verschlüsselung/Pseudonymisierung, **nicht** Anonymität.`,

  'se-m21': `**Meldung** **Datenschutzverletzung** Art. 33/34: Unter Bedingungen **ohne schuldhaftes Zögern**, wo möglich **innerhalb 72 Stunden** an **Aufsichtsbehörde**; Betroffene **wenn hohes Risiko**.

**Dokumentation** auch bei **nicht** meldepflichtigen Fällen sinnvoll.

**„Nie melden“** = **falsch**; Frist und **Begründung** bei Verzug nötig.`,

  'se-m22': `**DPI** (**Deep Packet Inspection**): **Tiefere Analyse** von Paketinhalten/Protokollen über reines **Forwarding** hinaus – **Firewall/IPS**, **QoS**, teils **rechtlich** sensibel (Privatsphäre).

**Nicht** „Druck pro Zoll“ (anderes **DPI**-Akronym).

**Datenbankindex** – **homophon** absichtlich **falsch**.`,

  'se-m23': `**VPN** baut einen **verschlüsselten Tunnel** über **unsichere Netze** (Internet, Hotspot) – **Vertraulichkeit/Integrität** des **Transports** zwischen Client und Gateway.

**Kein** Ersatz für **Malware-Schutz** oder **schwache** interne Segmente.

**„Nur Video/LAN/Marke“** – **Unsinn** als Definition.`,

  'se-m24': `**Air Gap**: **Physische Trennung** – System ohne **Netzwerkverbindung** zu unsicheren Netzen (kritische Steuerung, **Backup**-Archiv).

**Stärkster** Schutz gegen **Remote-Exploits** – teuer in **UX** und **Betrieb**.

**WLAN-Boost/Cloud** sind **Gegenteil** der Idee.`,

  'se-m25': `**Security by Obscurity**: Sicherheit **nur** durch **Geheimhaltung** des Designs („niemand kennt unser Protokoll“) – **schlechte** Basis, weil **Geheimnis** oft **leakt**.

**Kerckhoffs’ Prinzip**: Stärke liegt im **Schlüssel**, nicht in verstecktem Algorithmus.

**2FA/TLS 1.3** sind **positive** Maßnahmen, **kein** Obscurity-Ersatz.`,

  'se-m26': `**Honeytoken** / Honeypot-Element: **Köder** (Dummy-Datei, Fake-API-Key), dessen **Zugriff** **sofort Alarm** auslöst – **Detection** von Angreifern/Insidern.

**Unterscheidet** sich von **Honeypot**-Systemen (ganze **Täuschungsumgebung**).

**Honigglas** wörtlich – **Wortspiel** in der falschen Antwort.`,

  'se-m27': `**Patch Management**: **Regelmäßige** Einspielung von **Sicherheitsupdates** – schließt **bekannte** Lücken, die Angreifer **in CVE-Datenbanken** wiederfinden.

**Fenster** planen, **Tests**, **Rollback** – **Notfall-Patches** für **Kritische** CVEs.

**„Nur Router/Mobile/Design“** – zu **eng**; **alles** mit Software braucht **Updates**.`,

  'se-m28': `**Complete Mediation** (Saltzer/Schroeder): **Jeder** Zugriff auf **geschützte** Ressourcen wird **jedes Mal** **geprüft** – kein **dauerhaftes** Umgehen der Kontrolle nach erstem OK.

**Gegenteil:** „Einmal eingeloggt, für immer vertraut“ ohne **Re-Check**.

**„Einmalig für immer“** in der Frage als **falsche** Antwort gedacht – richtig ist **jede** Zugriffsprüfung.`,

  'se-m29': `**OAuth 2.0** / **OpenID Connect**: **Delegation** der **Autorisierung** – „Login mit …“ ohne Passwort an Dritte zu geben; **Tokens** mit **Scopes**.

**Nicht** Datenbanknormalform – **Naming** nur **Kollision**.

**VLAN/Festplatte** – **fachfremd**.`,

  'se-m30': `**OWASP Top 10**: Liste der **häufigsten** **Web**-Anwendungsrisiken (Injection, Broken Access Control, **Kryptografie**-Fehler, XSS …) – **Lehrplan** und **Checkliste** für Entwickler.

**Wird** regelmäßig **aktualisiert** – für Prüfung **Begriff** und **Kategorien** kennen.

**Hardware/SQL-Dialekte** – **falsche** Zuordnung.`,
}
