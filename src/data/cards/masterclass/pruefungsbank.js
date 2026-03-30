/**
 * Tiefenblick – Prüfungsbank (FISI/FIAE, AP1/AP2)
 * Gemischte Aufgabentypen; Inhalte prüfungsnah, keine verbindliche IHK-Auskunft.
 */

export const PRUEFUNGSBANK_MASTERCLASS = {
  'pb-001': `**Nutzwertanalyse (NWA)** ergänzt den **reinen Preisvergleich** um **qualitative** Kriterien (Support, Sicherheit, Usability). Typisch: **Kriterien** wählen, **gewichten**, **bewerten**, **Nutzwert** summieren.

**Prüfung:** oft **kleines Rechenbeispiel** oder **Begründung**, warum nicht nur **Listenpreis**. **Transparenz** der Gewichtung ist wichtig.`,

  'pb-002': `**TCO** (**Total Cost of Ownership**) umfasst **Anschaffung**, **Betrieb** (Strom, Platz, Support), **Ausfallkosten** und **Entsorgung** über die **Lebensdauer**.

**ROI** und **Amortisation** beantworten **Wirtschaftlichkeit** der Investition; **Break-Even** = ab wann **Einzahlungen** die **Fixkosten** decken.

**Merke:** **günstiger Anschaffungspreis** kann **teure** TCO haben.`,

  'pb-003': `**Werkvertrag** (§ 631 BGB): geschuldeter **Erfolg** (z. B. Software mit Abnahme). **Dienstvertrag** (§ 611 BGB): geschuldete **Tätigkeit**, Erfolg **nicht** geschuldet.

**IT-Grenzfälle:** Wartung oft **Dienst**; Individualsoftware eher **Werk** – **Vertragstext** und **Abnahme** entscheiden mit.

**Prüfung:** **Merkmale** tabellarisch **nennen** reicht oft; **Beispiel** aus der Praxis **pluspunkt**.`,

  'pb-004': `**CAPEX** = **Investition** im **Anlagevermögen**, **Abschreibung** über Jahre. **OPEX** = **laufender Aufwand** (Miete, Cloud-Abos) im **Jahr**.

**Cloud** verschiebt oft **CAPEX → OPEX** (**Pay-as-you-go**).

**Prüfung:** **Begriffe** sauber trennen und **Beispiel** nennen.`,

  'pb-005': `**Kritischer Pfad** im **Netzplan**: längste **Kette** von Vorgängen **ohne Puffer** – bestimmt die **Mindest-Projektdauer**. **GP/FP** (**Gesamt-/Freier Puffer**) zeigen **Spielraum**.

**Gantt** = **Zeit** auf einer Achse; **Netzplan** = **Logik** und **Puffer**.

**Prüfung:** **Vorwärts-/Rückwärtsrechnung** oder **Puffer** erklären können.`,

  'pb-006': `**Lastenheft** = **Was** will der **Auftraggeber** (**fachlich**). **Pflichtenheft** = **Wie** setzt der **Auftragnehmer** um (**technisch**).

**Traceability:** Anforderungen **IDs** und **Tests** zuorden.

**Prüfung:** **Perspektive** nicht verwechseln – klassische **Fallfalle**.`,

  'pb-007': `**Wasserfall** = **sequenziell**, **spätes** Feedback. **Scrum**: **Product Owner**, **Scrum Master**, **Dev-Team**; **Sprints**, **Artefakte** (**Backlogs**, **Inkrement**).

**Tuckman**: Forming → Storming → Norming → **Performing** (Teamphasen).

**Prüfung:** **Rollen** Scrum **nennen** + **ein** Artefakt **erläutern**.`,

  'pb-008': `**RAID 0** = **Striping**, schnell, **keine** Redundanz. **RAID 1** = **Spiegel**, 50 % Kapazität, **hohe** Verfügbarkeit. **RAID 5** = **Striping + verteilte Parität**, **≥ 3** Platten, **eine** Platte ausfallfest. **RAID 10** = **Spiegel** von **Stripes**, oft **Performance + Sicherheit**.

**USV-Typen** (VFD/VI/VFI): **Schutzgrad** und **Umschaltverhalten** unterscheiden; **VA** für **Dimensionierung** (Scheinleistung).

**Prüfung:** **Stichworte** + **Einsatz** (z. B. DB-Server).`,

  'pb-009': `**HDD** = **rotierend**, günstig/GB, **Latenz** höher. **SSD/NVMe** = **Flash**, schnell, **höherer** Preis/GB.

**PoE** versorgt **APs**, **Phones**, **Kameras** über **Ethernet** (**802.3af/at/bt**).

**Prüfung:** **Vor-/Nachteile** **kurz** gegenüberstellen.`,

  'pb-010': `**OSI** 1–7 von **unten**: **Bitübertragung**, **Sicherung**, **Vermittlung**, **Transport**, **Sitzung**, **Darstellung**, **Anwendung** – **Merksatz** und **Beispielprotokoll** pro Schicht **üben**.

**Switch** = typ. **Schicht 2** (**MAC**), **Router** = **Schicht 3** (**IP**).

**Prüfung:** **Zuordnung** **HTTP/DNS/TCP/IP/Ethernet** **trainieren**.`,

  'pb-011': `**Subnetz** teilt **IPv4** in **Netz**- und **Hostanteil**; **Broadcast** = „**alle Hosts** im Subnetz“. **CIDR** \`/24\` = 24 **Netzbits**.

**IPv6**: **128 Bit**, **kein Broadcast**, **Link-Local** **fe80::/10**, **GUA** ab **2000::/3**; **Kompression** **::** nur **einmal**.

**Prüfung:** **kleine** Rechnung oder **Fehler** in Adresse **finden**.`,

  'pb-012': `**DHCP DORA**: **Discover** → **Offer** → **Request** → **Ack**. **DNS** löst **Namen → IP**. **ARP** löst **IP → MAC** im **LAN**.

**Standardports** (**Merken**): **HTTP 80**, **HTTPS 443**, **SSH 22**, **DNS 53**, **DHCP 67/68**, **SMTP 25/587**, **IMAP 143/993**.

**Prüfung:** **Ablauf** **skizzieren** oder **Port** **zuordnen**.`,

  'pb-013': `**CIA**: **Vertraulichkeit**, **Integrität**, **Verfügbarkeit**. **TOMs** strukturieren **Zutritt/Zugang/Zugriff/Weitergabe** (**BSI**-Logik).

**Backup**: **Voll**, **inkrementell**, **differenziell**; **3-2-1**; **RTO** (**Zeit** bis Wiederanlauf), **RPO** (**Datenverlust** tolerierbar).

**Prüfung:** **Begriffe** **definieren** + **Beispielmaßnahme**.`,

  'pb-014': `**DSGVO Art. 5**: u. a. **Zweckbindung**, **Datensparsamkeit**, **Speicherbegrenzung**. **AVV** nach **Art. 28** bei **Auftragsverarbeitung** (**Cloud**, **IT-Dienstleister**).

**DSB** (**Art. 39**): **Beratung**, **Überwachung**, **Anlaufstelle** – **Unabhängigkeit** wahren.

**Prüfung:** **Zweckbindung** vs. **Marketing** ohne Rechtsgrundlage **als Fehler** erkennen.`,

  'pb-015': `**Phishing** = **Social Engineering** per **Mail/Web**. **DDoS** = **viele** Quellen **fluten** den Dienst. **MitM** = **Abfangen/Manipulieren** der Kommunikation.

**MFA** = **Faktoren** aus **Wissen/Besitz/Inhärenz** **kombinieren**.

**Prüfung:** **Gegenmaßnahmen** (**Sensibilisierung**, **MFA**, **Filter**) **nennen**.`,

  'pb-016': `**SQL-DML**: **SELECT, INSERT, UPDATE, DELETE**. **JOINs**: **INNER** nur **Treffer**, **LEFT** alle **links** + **NULL** rechts.

**Normalformen** reduzieren **Redundanz**; **1NF** atomar, **2NF** volle Abhängigkeit vom **Schlüssel**, **3NF** keine **transitiven** Abhängigkeiten.

**Prüfung:** **kleine** Abfrage **lesen** oder **Anomalie** **erklären**.`,

  'pb-017': `**Pseudocode** + **Struktogramm**/**PAP** beschreiben **Ablauf** **implementierungsneutral**. **Schreibtischtest**: **Variablen** **Zeile für Zeile** **mitführen**.

**UML**: **Anwendungsfälle** (**Wer** tut **was**), **Aktivitätsdiagramm** (**Ablauf**), **Klassendiagramm** (**Struktur**).

**Prüfung:** **Fehler im Ablauf** finden = **typische** Punktefalle.`,

  'pb-018': `**ArbStättV**: **Beleuchtung** ca. **500 lx** am Bildschirmarbeitsplatz (Richtwerte je **Tätigkeit**), **Abstände**, **Blickpausen**. **Software-Ergonomie**: **Barrierefreiheit**, **Konsistenz**, **Fehlertoleranz**.

**SLA**: **Verfügbarkeit**, **Reaktionszeit**, **Wiederherstellungszeit** – **messbar** vereinbaren.

**Prüfung:** **SLA-Metrik** **nennen** und **messbar** machen.`,

  'pb-019': `**Fehleranalyse-Aufgaben** prüfen **Begriffsverwechslungen**: z. B. **Hub vs. Switch**, **TCP vs. UDP**, **Incident vs. Problem**, **Lasten- vs. Pflichtenheft**.

**Strategie:** **Definition** – **Merkmale** – **Mini-Beispiel** – **Fazit**.

**Merke:** Lieber **kurz korrekt** als **lang unpräzise**.`,

  'pb-020': `**IDS** **erkennt** und **alarmiert** (**passiv**). **IPS** **blockiert** (**aktiv**, **im Pfad**). **NGFW** = **Firewall** + **DPI**, **App-Control**, oft **IPS**.

**SIEM** **korreliert** **Logs** und **Alarme** für **SOC**-Arbeit.

**Prüfung:** **Einsatz** und **Risiko** (**False Positives** bei IPS) **erwähnen**.`,

  'pb-021': `**IaaS/PaaS/SaaS**: **Verantwortung** wandert **hoch** zum Anbieter; **Shared Responsibility** trotzdem: **Kunde** bleibt für **Daten**, **IAM**, **Konfiguration** zuständig (**je Modell**).

**Container** teilen **Host-Kernel**, **VM** hat **eigenes OS** – **Isolation** stärker bei **VM**.

**Prüfung:** **Modell** anhand **Beispiel** (**M365** = SaaS) **einordnen**.`,

  'pb-022': `**ITIL**: **Incident** = **Störung** schnell **beheben**; **Problem** = **Ursache** **dauerhaft** beseitigen. **Change** = **kontrollierte** Änderung mit **CAB**/**Rollback**.

**CMDB** = **CI** + **Beziehungen** für **Impact**-Analyse.

**Prüfung:** **Prozessziel** **je Begriff** **ein Satz**.`,

  'pb-023': `**Monitoring** = **Metriken**/Schwellen (**proaktiv**). **Logging** = **Ereignisse** **speichern** (**forensisch**, **Compliance**).

**SNMPv3** > v1/v2c wegen **Auth** + **Verschlüsselung**.

**Prüfung:** **Tool-Namen** sind **Bonus**, **Konzept** zählt.`,

  'pb-024': `**NAT** übersetzt **private → öffentliche** IPs; **Pat** für **Ports**. **VPN**: **Site-to-Site** (**Netze**) vs. **Client-to-Site** (**Roadwarrior**).

**SD-WAN** **steuert** **WAN** **per Software** über **mehrere** Uplinks.

**Prüfung:** **Szenario** **zuordnen** (Filiale ↔ HQ = **Site-to-Site**).`,

  'pb-025': `**OOP-Pfeiler**: **Kapselung**, **Vererbung**, **Polymorphismus**, **Abstraktion**. **MVC** trennt **Model**, **View**, **Controller**.

**REST** nutzt **HTTP-Verben** und **zustandslose** Kommunikation; **Idempotenz** bei **GET/PUT/DELETE** beachten.

**Prüfung:** **Diagramm** **lesen** oder **Rolle** **MVC** **zuordnen**.`,

  'pb-026': `**Git Branch** = parallele **Entwicklung**; **Merge** führt zusammen. **CI** integriert **häufig** und **testet automatisch**.

**SQL-Injection** verhindern mit **Prepared Statements**/**Parametern**.

**Prüfung:** **Sicherheitslücke** **erkennen** in **dynamischem** SQL-String.`,

  'pb-027': `**HTTP GET** = **lesen**, **Parameter in URL**; **POST** = **Body**, für **Änderungen**/**sensible** Daten geeigneter.

**HTTPS** = **TLS** über **HTTP** (**443**).

**Prüfung:** **Wann GET vs. POST** **begründen**.`,

  'pb-028': `**Compiler** übersetzt **ganzes** Programm **vorab**; **Interpreter** **zeilenweise**. **Linker** bündelt **Objektdateien** zu **Executable**.

**Algorithmus** ist **sprachneutral**; **Programm** ist **Implementierung**.

**Prüfung:** **Begriffe** nicht vermischen.`,

  'pb-029': `**Primärschlüssel** **eindeutig** + **NOT NULL**. **Fremdschlüssel** sichert **referentielle Integrität**.

**Index** beschleunigt **Suche**, kostet **Schreib**-Overhead. **View** = **gespeicherte Abfrage** (**logische Sicht**).

**Prüfung:** **1:n** vs. **n:m** (**Zwischentabelle**) **erklären**.`,

  'pb-030': `**Asymmetrische** Kryptografie: **öffentlich** verschlüsseln/signieren-je nach Verfahren, **privat** entschlüsseln/verifizieren – **Schlüsseltausch**-Problem gelöst.

**Symmetrisch** (**AES**) **schnell** für **Bulk**; **Hybrid** in **TLS** üblich.

**Prüfung:** **Zweck** **RSA** vs. **AES** **in einem Satz**.`,

  'pb-031': `**Verfügbarkeit** **99,9 %** ≈ **8,76 h** Ausfall/Jahr (**„Three Nines“**). **HA** durch **Redundanz**, **Cluster**, **Load Balancer**, **geographische** Verteilung.

**RTO/RPO** aus **BCM/BIA** ableiten.

**Prüfung:** **Prozent** in **Zeit** **umrechnen** üben.`,

  'pb-032': `**MFA** schützt vor **Credential Theft**. **PAM** schützt **Admin**/**Root**-Konten mit **JIT**, **Session Recording**, **Rotation**.

**Zero Trust**: **kein** implizites Vertrauen im **LAN**; **immer** **prüfen**.

**Prüfung:** **Maßnahme** zur **Laterale Movement**-Reduktion **nennen**.`,

  'pb-033': `**Microsegmentation** = **feingranulare** **Ost-West**-Kontrolle (**Zero Trust**). **STP** verhindert **Bridging-Loops** in **L2**.

**BGP** = **Internet-Routing** zwischen **AS**.

**Prüfung:** **Warum** **STP** in **redundantem** **L2**?`,

  'pb-034': `**IST-Analyse** erfasst **Ist-Zustand**; **SOLL-Konzept** beschreibt **Zielbild** und **Migration**.

**Stakeholder-Management** verhindert **Widerstand** und **Scope Creep**.

**Prüfung:** **Meilenstein** vs. **Aufgabe** (**Dauer 0**) **erkennen**.`,

  'pb-035': `**PDCA** = **Plan-Do-Check-Act** für ** kontinuierliche Verbesserung**. **BSC** = **4 Perspektiven** (**Finanzen**, **Kunden**, **Prozesse**, **Lernen**).

**SLA** vs. **OLA** (**intern**) – **Verwechslung** vermeiden.

**Prüfung:** **KPI** zu **Perspektive** **zuordnen**.`,

  'pb-036': `**Ergonomie**: **Monitoroberkante** **augenhöhennah**, **Unterarme** **horizontal**, **Fenster** **nicht** **blendend**. **Pausen** **mikro** + **makro**.

**Green IT**: **Energie**, **Lebenszyklus**, **Entsorgung** (**WEEE**).

**Prüfung:** **Maßnahme** für **Bildschirmarbeit** **nennen**.`,

  'pb-037': `**BBiG-Pflichten** Azubi: **Lernen**, **Weisungen** (rechtmäßig), **Sorgfalt** mit **Arbeitsmitteln**, **Schweigen** über **Geschäftsgeheimnisse**, **Berichtsheft**.

**IHK** organisiert **Prüfung**, **Fachausschuss** erstellt **Aufgaben**, **Zeugnis**.

**Prüfung:** **Pflicht** vs. **Recht** **trennen**.`,

  'pb-038': `**Multiple Choice** in der Prüfung: **Zweifel** → **offensichtlich falsche** Antworten **streichen**; **Fachbegriffe** **strikt** lesen (**„immer/nie“** = **Vorsicht**).

**Lückentext**/**Zuordnung**: **exakte** Schreibweise **trainieren** (**Abkürzungen** wie **DNS**, **DHCP**).

**Merke:** **Zeit** pro Aufgabe **limitieren**, **schwere** **markieren** und **zurückkommen**.`,

  'pb-039': `**Idempotenz** (**HTTP**): **GET** ändert **keinen** Serverzustand (**sicher**). **PUT**/**DELETE** sollen **wiederholbar** sein (**gleicher** Effekt wie **einmal**).

**POST** erzeugt oft **neue** Ressourcen → **typisch nicht** idempotent. **PATCH** **kann** idempotent sein, ist es **nicht** automatisch.

**Prüfung:** **Methode** + **Wirkung** **koppeln**, nicht **nur** **Statuscode** **auswendig**.`,

  'pb-040': `**INNER JOIN** = nur **Zeilen** mit **Treffer** **auf beiden** Seiten. **LEFT JOIN** = **alle** **links** + **NULL** rechts bei **keinem** Partner (**äußere** Verknüpfung).

**Praxis:** **Reporting** „**alle Kunden** + **letzte Bestellung**“ oft **LEFT**; **nur Kunden mit Bestellung** = **INNER**.

**Prüfung:** **Ergebnismenge** **skizzieren** oder **NULL**-Spalten **erklären**.`,

  'pb-041': `**CIA**: **Vertraulichkeit** (**Zugriff** nur **befugt**), **Integrität** (**unverändert**/vollständig), **Verfügbarkeit** (**wenn nötig** nutzbar).

**Erweiterungen** in Lehrplänen: **Authentizität**, **Nachweisbarkeit** – **CIA** bleibt **Grundgerüst**.

**Prüfung:** **Maßnahme** **je Ziel** **zuordnen** (**Verschlüsselung** → **C**, **Checksumme** → **I**).`,

  'pb-042': `**LDAP** (**Lightweight Directory Access Protocol**) = **Zugriff** auf **Verzeichnisdienste** (**AD**/OpenLDAP): **User**, **Gruppen**, **Geräte**, oft **hierarchisch** (**DN**).

**Unterschied** zu **SQL-DB**: **optimiert** für **Lookups** und **Authentifizierung**, nicht für **komplexe Transaktions-Reports**.

**Prüfung:** **Einsatz** **SSO**/**zentraler Accounts** **erklären**.`,

  'pb-043': `**Art. 6 DSGVO** listet **Rechtsgrundlagen** (**Einwilligung**, **Vertrag**, **Rechtspflicht**, **Lebensinteresse**, **öffentliche Aufgabe**, **berechtigtes Interesse** + **Interessenabwägung**).

**„Weil wir Lust haben“** ist **keine** Grundlage. **Marketing** oft nur mit **Einwilligung** oder **berechtigtem Interesse** + **Widerspruchsrecht** (**ePrivacy** beachten).

**Prüfung:** **Szenario** **Fehler** erkennen (**Zweck** fehlt / **Rechtsgrundlage** **erfunden**).`,

  'pb-044': `**HTTPS** = **HTTP** über **TLS**, **Standardport** **443** (**IANA**). **HTTP** bleibt **80**.

**HSTS** erzwingt **HTTPS** im **Browser**; **Zertifikat** + **Kette** müssen **stimmen**.

**Prüfung:** **Port** **nennen** + **Unterschied** **Klartext** vs. **TLS**.`,

  'pb-045': `**Vier-Augen-Prinzip** (**Dual Control**/**Maker-Checker**): **kritische** Aktionen **nicht** **allein** **durchstellen** (**Freigabe**, **Admin-Rechte**, **Go-Live**).

**ITIL/Compliance**: **SoD** (**Separation of Duties**) **verwandt**.

**Prüfung:** **Beispiel** **nennen** (**Deploy**, **Firewall-Regel**, **Benutzeranlage Admin**).`,

  'pb-046': `**CAP** (**Brewer**): bei **Partition** (**Netz** bricht) **nicht** **gleichzeitig** **starke C** + **starke A** + **P** – **Trade-offs** (**CP** vs. **AP**-Systeme).

**Praxis:** **NoSQL**/**verteilte DBs** **bewerben** oft **eine** **Priorität** (**Eventual Consistency**).

**Prüfung:** **Kurz** **erklären**, warum **„alles maximal“** **unrealistisch** ist.`,

  'pb-047': `**PMBOK**-**Prozessgruppen** (**vereinfachte Reihenfolge** zum Merken): **Initiierung** → **Planung** → **Ausführung** → **Überwachung & Steuerung** (parallel!) → **Abschluss**.

**Agile** **mappt** anders (**Sprints**), aber **Prüfung** fragt oft **klassische** **Phasen**/**Meilensteine**.

**Prüfung:** **Begriffe** **sortieren** oder **„was zuerst?“** **begründen**.`,

  'pb-048': `**LEFT (OUTER) JOIN** = **alle** Zeilen **links**; **ohne** Match **NULL** **rechts**. **RIGHT** = **Spiegelbild**. **FULL** = **beide** Seiten **komplett**.

**INNER** = **Schnittmenge** der **Treffer**.

**Prüfung:** **SQL** **lesen** und **Zeilenzahl** **schätzen** oder **NULL**-Spalten **erklären**.`,

  'pb-049': `**Funktionale Anforderungen** beschreiben **Was** das System **können** muss (z. B. RAM/GPU für **Anwendung X**). **Nicht-funktional** betrifft **Wie gut** oder **Rahmen**: **Performance**, **Zuverlässigkeit**, **Sicherheit**, **Usability**, **Lärm**, **Budget**, **Lieferzeit**.

**Prüfung (IT-1-Stil):** aus **Kundenmail** **Kriterien** **extrahieren** und **klassifizieren** – **rechtliche** Feinheiten nur wenn **Fall** vorgibt.`,

  'pb-050': `**Nicht-funktionale** Kriterien sind oft **K.-o.** in **NWA**: **Green IT**, **Support**, **Garantie**, **Zertifikate**, **Akustik**. Ohne sie wirkt ein **günstiger** PC im **Gesamtnutzen** schlechter.

**Prüfung:** **Tabelle** mit **Gewichtung**; **Begründung** **eines** Nachlasses oder **Pluspunkts**.`,

  'pb-051': `**NWA** in der **Klausur** = **Transparenz**: **Welches** Kriterium hat **welches** Gewicht und **warum**? Sonst ist die Empfehlung **nicht** nachprüfbar.

**Häufiger Fehler:** **Gewichte** **hinterher** so **drehen**, dass der **Wunsch-PC** gewinnt – Prüfer erkennen **„Fishing“**.`,

  'pb-052': `**NWA-Ablauf**: 1) **Kriterien** (**fachlich** + **nicht-funktional**), 2) **Gewichtung** (Summe z. B. 100 %), 3) **Bewertung** **Skala** pro **PC**, 4) **Nutzwert** Σ(Gewicht×Punkte), 5) **Entscheidung** **begründen** (**Kompromisse** nennen).

**Prüfung:** **Reihenfolge** **sortieren** oder **Lücke** im **Ablauf** finden.`,

  'pb-053': `**Antrag** = **Angebot** auf **Vertragsschluss** (**§§ 145 ff. BGB** grob). **Annahme** = **konkludent** oder **ausdrücklich** **einverstanden**, **ohne** **wesentliche** **Abweichungen**.

**Prüfung:** **E-Mail-Kette** **durchspielen**: **Angebot** **bindend**? **Frist**? **Zugang**? (**nicht** **Jura-Examen**, aber **Logik**).`,

  'pb-054': `**Unternehmer** (**B2B**) untereinander: **Angebote** sind oft **bindend** (**Kaufmann** **§ 362** HGB-**Kontext** in Fortbildung) – in **IHK-Aufgaben** steht meist **explizit** im Text, ob **bindend**/ **Frist**.

**Merke:** **immer** **Sachverhalt** **lesen**; keine **Pauschal-Regel** ohne **Fall**!`,

  'pb-055': `**Kaufvertrag** entsteht durch **übereinstimmende** **Willenserklärungen**. Nicht jedes **Angebot** ist **schon** **Vertrag**; **Preisangaben** **im Schaufenster** oft **Einladung zur Abgabe eines Antrags** (**invitatio ad offerendum**).

**Klausur:** **„Wirksam zustande gekommen?“** = **Schritte** **nennen** + **Abweichung**/**Annahme** **prüfen**.`,

  'pb-056': `**Green IT** in **Beschaffung**: **TDP**/Effizienz, **80 Plus**, **Langlebigkeit**, **Wartungsfreundlichkeit**, **Entsorgung** (**WEEE**). **Trade-off** zu **Performance** **erklären** können.

**Prüfung:** **NWA**-**Kriterium** „**Umwelt**“ **gewichten** + **Begründung** **Messgröße** (z. B. **kWh/Jahr** Schätzung).`,

  'pb-057': `**Gewährleistung** = **gesetzlich** bei **vertragswidriger** **Leistung** (**Mängel**): **Nachbesserung**, **Minderung**, ggf. **Rücktritt** – **Verjährung** beachten. **Garantie** = **freiwillige** **Zusage** (**Hersteller**/**Händler**) **nach** eigenen **Bedingungen**.

**Prüfung:** **Begriffe** **nicht** **vermischen**; **Mangel** ≠ **Garantiefall** **automatisch**.`,

  'pb-058': `**Quantitativer** **Vergleich** folgt **Kalkulation**: **Listenpreis** → **Rabatt** → **Skonto** → **Bezugskosten** = **Einstandspreis** (Prüfung: **Reihenfolge** und **Formel** sauber). **NWA** fängt **Rest** (**Qualität**) auf.

**Prüfung:** **kleine** **Rechenaufgabe** + **Entscheidung** **PC1 vs PC3**.`,

  'pb-059': `**Dual-Stack**: **IPv4** und **IPv6** **parallel** auf **Hosts**/**Schnittstellen** (**Übergangsarchitektur**). Vorteil: **schrittweise** **Migration**; Nachteil: **doppelter** **Betrieb** (**Firewall**, **DNS**, **Monitoring**).

**Prüfung:** **Szenario** „**Umstellung**“ – **warum** **beides** **an**?`,

  'pb-060': `**L2-Switch** **bridged** **Frames** nach **MAC**. **IP** am **Switch** dient meist **Management** (**SSH**/**WebUI**/**SNMP**/**NTP**) oder **L3-Features** (**SVI**/**Routing**) **wenn** **modell** **fähig**.

**Prüfung:** **NICHT** „**weil** **L2** **IP** **braucht**“ – **Management**/**L3** **funktional** **nennen**.`,

  'pb-061': `**DNS**-Probleme: **nslookup**/**dig** (**Antwort**/**Autorität**), **anderen** **Resolver** **testen**, **Hosts-Datei** **prüfen**. **ping** **Name** **testet** **DNS+ICMP**.

**Prüfung:** **3** **Fehlerquellen** **auf** **verschiedene** **OSI**-**Ebenen** **verteilen**.`,

  'pb-062': `**Layer-3**-**Symptome**: **falsches** **Subnetz**, **fehlendes** **Gateway**, **falsche** **statische** **Route**. **ping** **Gateway** vs. **externes** **Ziel** **differenzieren**.

**DNS** ist **eher** **Namensauflösung** (Anwendungsschicht) – in der **Klausur** **genau** lesen, welche **Schicht** gefragt ist.`,

  'pb-063': `**EMV** / **Nebensprechen** auf **langen** **UTP**-**Leitungen**: **Retries**, geringerer **Durchsatz**. **Abhilfe**: **höhere** **Kategorie**, **Schirmung**, **Abstand** zu **Störquellen**, **Verlegekonzept** mit **Erdung**/ **Potentialausgleich** (je nach Aufgabe).

**Prüfung:** **E-Mail** an die Kundin: **Ursache** (Klima **Ein**/**Aus**) + **technische** **Erwartung**.`,

  'pb-064': `**IPv6**-**Notation**: **::** **komprimiert** **eine** **Folge** **von** **0000**-**Gruppen**, **maximal** **einmal** **pro** **Adresse**. **führende** **Nullen** **pro** **Hextett** **weglassen** **darf**.

**Prüfung:** **gekürzt**/ und **vollständig** **hin**- und **herspielen**.`,

  'pb-065': `**fe80::/10** **Link-Local**: **automatisch** (oft **SLAAC**/ **temporär**) **für** **lokalen** **Link**; **NDP** (**Neighbor** **Discovery**). **Nicht** **global** **routbar**.

**Prüfung:** **Unterschied** **GUA**/ **ULA**/ **Link-Local** **nennen**.`,

  'pb-066': `**tracert**/**traceroute** nutzt **TTL**-**Inkrement** und **ICMP** **Time** **Exceeded** der **Zwischenrouter** – **Hop-Liste**.

**Limitierung:** **Firewalls** **filtern** **ICMP** → **Pfad** **unvollständig**.`,

  'pb-067': `**ping**: **Erreichbarkeit**/ **RTT** (**ICMP**). **arp**: **L2** **Auflösung** **IPv4**→**MAC** **im** **Segment**. **ipconfig**: **Windows**-**Basiskonfiguration** (**IP**, **Maske**, **GW**, **DNS**).

**Prüfung:** **Zuordnung** **Tool** → **Zweck** **(AP1** **Tabellen**).`,

  'pb-068': `**TLS**/ **Zertifikatsfehler** (**Browser**) = **HTTPS**/ **PKI** auf **Anwendung**/ **Darstellung**-**Ebene** des **Schichtenmodells** (**je** **nach** **Lehrbuch**-**Zählung**): **nicht** mit **defektem** **RJ45** **verwechseln**.

**Prüfung:** **3** **Ursachen** **unterschiedliche** **Layer** + **Passendes** **Diagnosemittel**.`,

  'pb-069': `**Vertraulichkeit** (**Confidentiality**): **Schutz** vor **unbefugter** **Offenlegung** (**Need-to-know**, **Verschlüsselung**, **Zugriffsrechte**).

**Prüfung:** **Schutzbedarfsklasse** **nennen** + **Begründung** **Personenbezug**/ **Sensible** **Infos**.`,

  'pb-070': `**Integrität** (**Integrity**): **Vollständigkeit** und **Unverfälschtheit** (**Checksumen**, **Hash**, **Signatur**, **Transaktionen**).

**Verwechslung:** **Integrität** ≠ **Authentizität** (**wer** **hat** **geschrieben**?) – **kombiniert** oft **Signatur**.`,

  'pb-071': `**Schutzbedarfsanalyse** vor **Lösungsdesign**: **welche** **Daten** **wie** **kritisch** (**Personen**, **Zeiten**, **Standorte**)? **Folgen** bei **Verlust**/ **Manipulation**?

**Prüfung:** **Matrix** **CIA** **×** **Datenfeld** **aus** **XML**/**Text** **ableiten**.`,

  'pb-072': `**XML** **hierarchisch** (**Parent**/ **Child**) → **relational** oft **1:n**: **User** (**1**) **→** **LogEntry** (**n**) **mit** **UserId** **FK**.

**Normalform**: **Wiederholgruppen** **auslagern** – **keine** **CSV**-**Sammelspalte**.`,

  'pb-073': `**Kardinalität** **1:n**: **Kind**-**Zeilen** **tragen** **FK** zum **übergeordneten** **PK**. **n** **Log**-**Einträge** **pro** **User** **ohne** **Duplizierung** **User**-**Attribute**.

**Prüfung:** **Zeichnung** oder **Begründung**: ein Benutzer, viele Log-Einträge.`,

  'pb-074': `**Klartext** **lokal** = **hohes** **Abgreif-Risiko** (**Mitre** **Pre-**/**Post**-**Export**). **Verschlüsselung** **(DB**/**Container**) **und** **OS**-**Rechte** **mindern** **Risiko**.

**Prüfung:** **Maßnahme** **zuordnen** **Schutzziel**.`,

  'pb-075': `**RPO**: **maximaler** **akzeptabler** **Datenverlust** **(Zeit**); steuert **Backup**/**Replikations**-**Intervall**. **RTO**: **maximale** **Ausfallzeit**.

**Zeiterfassung**: **Ausfall** **Server** **→** **Queue** **lokal** **(Verfügbarkeit** **arbeiten**); **bei** **Verlust** **Gerät** **RPO** **relevant**.`,

  'pb-076': `**PK** **pro** **Tabelle** **eindeutig** **zeilenidentifizierend**. **FK** **referenziert** **PK** **der** **Partner**-**Tabelle**. **LogId** **PK**, **UserId** **FK**.

**Prüfung:** **SQL**-**CREATE**/**ER**-**Fragment** **lesen**.`,

  'pb-077': `**CIA**-**Triade** als **Eselsbrücke** für **Schutzbedarf**-**Tabellen**. **Prüfung** oft **Lückentext** **oder** **Zuordnung** **Maßnahme**→**Ziel**.

**Beispiel**: **AES** **ruhelnd** **→** **C**; **Checksumme** **Download** **→** **I**; **Cluster** **→** **A**.`,

  'pb-078': `**XML** **Klartext** **im** **Profil**: **einfach** **mit** **Editor** **lesbar**; **Sicherung** **ohne** **Zusatzschutz** **riskant** **bei** **personenbezogenen** **Zeiten**/ **IDs**.

**Alternative**: **SQLite**/**SQLCipher**, **OS**-**DPAPI**, **verschlüsselte** **Container** – **je** **nach** **Aufgabe**.`,

  'pb-079': `**Fixkosten** (**Miete**, **Grundgebühren**) **unabhängig** von **Stückzahl**; **variable** **Kosten** **Material**, **Stücklohn** **pro** **Einheit**.

**Deckungsbeitrag** = **Preis** **−** **variable** **Stückkosten**; **Break-Even** **nach** **Fixkosten**.`,

  'pb-080': `**Betriebsrat** (**ein** **Betrieb**/ **Konzern**-**Einheiten** **Betriebsverbände**): **Mitbestimmung** **sozial** **nach** **BetrVG** (**Arbeitszeitmodelle**, **Regelungen** **Reise**/**Mobil** …) – **kein** **Manager**-**Ersatz**.

**Prüfung:** **Stichwort** **„**wann** **Mitbestimmung**?**“ **vs** **Managementvorbehalt**.`,

  'pb-081': `**GuV**-**Logik**: **Umsatz** **−** **Aufwendungen** **→** **Jahresüberschuss**/**fehlbetrag** (**vereinfacht**). **Perioden**, **Abgrenzungen**, **Steuern** **fein**.

**Prüfung:** **Begriff** **EBIT**/**DB** **oder** **kleines** **Rechenbeispiel**.`,

  'pb-082': `**Azubi**-**Pflichten**: **Lernen**, **Berufsschule**, **Prüfung**, **Weisungen** **im** **Rahmen** **Ausbildung**. **Betrieb**-**Pflicht**: **Ausbilden** **planvoll**.

**Kündigung**/ **Probezeit**: **gesetzliche** **Regeln** **kennen** **(Überblick)**.`,

  'pb-083': `**Mahnprozess**: **Freundliche** **Erinnerung** **→** **Mahnung** **mit** **Frist**; **Verzugszinsen**/ **Schadenersatz** **laut** **Vertrag**/ **BGB**-**Rahmen**.

**Prüfung:** **kommunikativer** **Schritt** **vor** **rechtlicher** **Eskalation**.`,

  'pb-084': `**BPMN** 2.0: **Pool** = **Teilnehmer**/ **Organisation** (**intern**/ **extern**). **Lane** = **Rolle**/ **Abteilung** **im** **Pool**.

**Nachrichtenfluss** **zwischen** **Pools** **(Message** **Flow**) **zeigt** **Kooperation**.`,

  'pb-085': `**XOR**-**Gateway**: **eine** **von** **n** **Pfaden** (**exklusiv**). **AND**/**parallel**: **alle** **Pfade**.

**Prüfung:** **Symbol** **erkennen** **oder** **Text**→**Gateway**-**Typ**.`,

  'pb-086': `**Swimlanes** **(Lanes)** **verbessern** **Zuständigkeiten** **ohne** **neuen** **Pool** **pro** **Mitarbeiter**. **Zu** **viele** **Lanes** → **Lesbarkeit** **leidet**.

**Vergleich** **UML**-**Aktivität** **vs** **BPMN** **nur** **Wenn** **Prüfer** **fragt**.`,

  'pb-087': `**LLM**-**Halluzinationen**: **plausible** **Falschinfos**. **Abhilfe**: **Quellen**/ **Tests**/ **Review**; **keine** **PROMPT**-**Secrets** **einfügen**.

**Compliance**: **Logging**, **Datenminimierung**, **PII** **maskieren**.`,

  'pb-088': `**Bias**: **Trainingdaten** **unter**/**überrepräsentieren** **Gruppen** → **diskriminierende** **Scores** (**HR**, **Scoring**).

**Maßnahmen**: **Audit** **Daten**, **Fairness**-**Metriken**, **Human**-**in**-**the**-**Loop**, **Erklärbarkeit** **wo** **möglich**.`,
}
