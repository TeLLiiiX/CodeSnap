/**
 * Tiefenblick – AP2 · SQL & Datenbanken (Roadmap Schritt 6)
 */

export const AP2_SQL_MASTERCLASS = {
  'sq-f01': `**PRIMARY KEY**: stellt sicher, dass jede **Zeile** einer Tabelle **eindeutig identifizierbar** ist – höchstens **ein** PK pro Tabelle (kann aus **mehreren Spalten** zusammengesetzt sein: **Composite PK**).

**Index** wird meist **automatisch** angelegt – schnelle Suche, **keine** Duplikate im Schlüssel.

**Merke:** **UNIQUE** erlaubt mehrere solcher Constraints; **PK** ist die **Haupt**-Identität.`,

  'sq-f02': `**FOREIGN KEY**: Spalte(n) verweisen auf **PRIMARY** (oder UNIQUE) Key einer **anderen** Tabelle – modelliert **Beziehungen** und ermöglicht **referentielle Integrität**.

**ON DELETE/UPDATE**-Aktionen (**CASCADE**, **SET NULL**, **RESTRICT** …) definieren Verhalten bei Änderungen am Parent.

**NULL** in FK-Spalte bedeutet oft „**keine** Zuordnung“ – wenn erlaubt.`,

  'sq-f03': `**Erste Normalform (1NF)**: jede Zelle enthält **atomare** (nicht weiter zerlegbare) Werte – **keine** **Wiederholungsgruppen** in einer „Spalte“ (keine Listen/Arrays in einem Feld im klassischen relationalen Modell).

**Praxis:** Telefon1, Telefon2 statt „Telefonliste in einem String“ – oder **eigene** Tabelle.

**Prüfung:** 1NF ist **Voraussetzung** für 2NF/3NF.`,

  'sq-f04': `**Zweite Normalform (2NF)**: Tabelle in **1NF** und jede **Nicht-Schlüssel**-Spalte ist **voll funktional abhängig** vom **gesamten** zusammengesetzten Schlüssel – **keine** partiellen Abhängigkeiten nur von **einem** Teil des Schlüssels.

**Klassiker:** Bestellposition: Produktname hängt nur von **Produkt-ID**, nicht vom **ganzen** (Bestellnr, Pos) – auslagern.

**Ziel:** Redundanz und **Update-Anomalien** reduzieren.`,

  'sq-f05': `**Dritte Normalform (3NF)**: **2NF** und **keine** **transitiven** Abhängigkeiten: Nicht-Schlüssel-Attribut darf **nicht** von einem **anderen** Nicht-Schlüssel-Attribut funktional abhängen (nur direkt vom Schlüssel).

**Beispiel:** PLZ → Ort in derselben Kundentabelle – Ort gehört eher in **Orts**-Tabelle.

**BCNF** ist noch strenger – für AP2 oft 3NF + Verständnis reicht.`,

  'sq-f06': `**INNER JOIN**: nur **Zeilen**, für die die **Join-Bedingung** in **beiden** Tabellen **matcht** – **Schnittmenge** der passenden Kombinationen.

Ohne passende Partnerzeile **fällt** die Zeile aus dem Ergebnis.

**Merke:** **ON**-Bedingung klar formulieren – sonst **kartesisches Produkt** (siehe CROSS JOIN).`,

  'sq-f07': `**LEFT OUTER JOIN**: **alle** Zeilen der **linken** Tabelle; zu jeder wird **passende** rechte Seite gehängt – fehlt sie, stehen rechte Spalten **NULL**.

**RIGHT/FULL OUTER** analog spiegelnd bzw. beide Seiten.

**Use Case:** „Alle Kunden **und** ihre Bestellungen, auch **ohne** Bestellung.“`,

  'sq-f08': `**GROUP BY**: fasst Zeilen mit **gleichen** Gruppierungswerten zusammen; im **SELECT** dann typischerweise **Aggregatfunktionen** (**COUNT**, **SUM**, **AVG** …) über die Gruppe.

**Regel (SQL-Standard):** Nicht aggregierte Spalten im SELECT müssen in **GROUP BY** stehen (oder funktional abhängig – je nach DB).

**Häufiger Fehler:** Spalte vergessen → Fehler oder **MySQL**-Modus-abhängig.`,

  'sq-f09': `**HAVING**: filtert **Gruppen** **nach** der Aggregation – Gegenstück zu **WHERE**, das **vor** Gruppierung auf **Zeilen** wirkt.

**Beispiel:** „Nur Lieferanten mit **mehr als** 10 Bestellungen“ → **HAVING COUNT(*) > 10**.

**Merke:** **WHERE** kann keine **SUM(col)**-Bedingung ersetzen, **HAVING** schon.`,

  'sq-f10': `**WHERE vs. HAVING**: **WHERE** **vor** **GROUP BY** – schränkt **Rohzeilen** ein; **HAVING** **danach** – wendet Bedingungen auf **Aggregat-Ergebnisse** pro Gruppe an.

**Performance:** Frühes Filtern mit **WHERE** reduziert Daten für **GROUP BY**.

**Prüfung:** „Filter auf Gruppensumme“ = **HAVING**; „Filter auf einzelne Zeile“ = **WHERE**.`,

  'sq-f11': `**Index**: **B-Tree** (typisch) beschleunigt **Suche**, **JOIN** und **ORDER BY** auf indexierten Spalten – kostet **Platz** und **Schreib-Overhead** (INSERT/UPDATE/DELETE).

**Sinnvoll:** häufige **WHERE**-/**JOIN**-Spalten; **nicht** blind alles indexieren.

**Covering Index** kann sogar **nur aus Index** lesen – sehr schnell.`,

  'sq-f12': `**Transaktion**: logische **Arbeitseinheit** – entweder **COMMIT** (dauerhaft) oder **ROLLBACK** (alles zurück). **ACID**-Eigenschaften beschreiben Garantien.

**Isolation Level** steuert, wie stark parallele Transaktionen sich sehen (**READ COMMITTED**, **SERIALIZABLE** …).

**Anwendung:** Überweisung – Abbuchung und Gutschrift **gemeinsam** oder **gar nicht**.`,

  'sq-f13': `**Atomicity**: „**Alles oder nichts**“ – alle Schritte der Transaktion **schlagen fehl** oder **gelingen gemeinsam**; kein **Teilerfolg** nach außen sichtbar.

**Rollback** stellt vorherigen Zustand wieder her.

**Gegenteil:** ohne Transaktion können **inkonsistente** Zwischenzustände entstehen.`,

  'sq-f14': `**Consistency**: Datenbank bleibt in **gültigen** Zuständen – **Constraints** (PK, FK, CHECK) und **Geschäftsregeln** (in App oder DB) werden **eingehalten**.

**Commit** nur, wenn alle Regeln **erfüllt** sind.

**Abgrenzung:** **CAP** in verteilten Systemen ist **anderes** „Consistency“ – Kontext beachten.`,

  'sq-f15': `**Isolation**: parallele Transaktionen **stören** sich **kontrolliert** – ohne Isolation: **Dirty Reads**, **Non-repeatable Reads**, **Phantoms**.

**Locking** oder **MVCC** implementieren Isolation.

**Trade-off:** höhere Isolation oft **weniger** Durchsatz – **Level** wählen.`,

  'sq-f16': `**Durability**: nach erfolgreichem **COMMIT** sind Änderungen **dauerhaft** überlebt – auch bei **Stromausfall** (sobald Storage es garantiert: **WAL**, fsync …).

**Ohne Durability** könnten „bestätigte“ Daten **verloren** gehen.

**Replikation** erhöht Ausfallsicherheit zusätzlich.`,

  'sq-f17': `**VIEW**: **gespeicherte SELECT-Abfrage** unter Namen – wirkt wie **virtuelle Tabelle**, vereinfacht **komplexe** Queries und kann **Rechte** kapseln.

**Materialized View** (wenn unterstützt): physisch gespeichert, **schneller**, **Refresh** nötig.

**Einfache Views** oft **aktualisierbar** unter Einschränkungen – nicht immer.`,

  'sq-f18': `**Stored Procedure**: **Prozedur** in der **Datenbank** gespeichert, **serverseitig** ausgeführt – **Performance** (weniger Roundtrips), **zentralisierte** Logik, **Rechte** auf Prozedur statt Tabellen.

**Nachteile:** **Vendor-Lock-in**, **Versionierung**, Mischung mit App-Logik.

**Trigger** vs. Prozedur: Trigger **ereignisgesteuert**.`,

  'sq-f19': `**Trigger**: **automatisch** ausgeführt bei **INSERT**, **UPDATE**, **DELETE** (und manchmal **DDL**) – für **Audit**, **Denormalisierung**, **Integrität** (vorsichtig!).

**Rekursion**/Kaskaden können **überraschen** – gut dokumentieren.

**Alternative:** Logik in **App** oder **Change Data Capture**.`,

  'sq-f20': `**NULL** bedeutet **„unbekannt“** oder **„nicht anwendbar“** – **nicht** gleich 0 oder leerer String.

**Vergleiche:** **col = NULL** ist in SQL **fast immer falsch** – stattdessen **IS NULL** / **IS NOT NULL**.

**Aggregat:** **COUNT(col)** zählt **keine** NULLs; **COUNT(*)** zählt **Zeilen**.`,

  'sq-f21': `**COUNT(*)** zählt **alle Zeilen** der Gruppe/Ergebnis – **unabhängig** von NULL in Spalten.

**COUNT(spalte)** zählt **Nicht-NULL**-Werte in **spalte** – nützlich für „wie viele **ausgefüllte** Werte“.

**COUNT(DISTINCT spalte)** zählt **eindeutige** Nicht-NULL-Werte.`,

  'sq-f22': `**LIKE**: Musterabgleich für Strings – **%** = **beliebige** Zeichenfolge (auch leer), **_** = **genau ein** Zeichen (SQL-Standard).

**Escape** für wörtliches %/_ wenn nötig.

**Performance:** **führendes** % macht Indexnutzung oft **unmöglich** – **Full Table Scan**.`,

  'sq-f23': `**ORDER BY**: sortiert die **Ergebnismenge** – **ASC** (Standard) oder **DESC**, mehrere Spalten als **Tiefbrecher**.

**Stabil** nur, wenn Schlüssel mit sortiert wird – sonst **nicht garantierte** Reihenfolge bei Gleichstand.

**Indices** können Sortierung **vermeiden** (Index Scan bereits sortiert).`,

  'sq-f24': `**LIMIT** / **OFFSET** (PostgreSQL/MySQL) oder **FETCH FIRST** (SQL Standard) **paginieren** Ergebnisse – **OFFSET** groß wird **langsam** (alle Zeilen „überspringen“).

**Keyset Pagination** (**WHERE id > ?**) skaliert besser.

**Syntax** ist **DB-spezifisch** – in Prüfungen oft **Konzept** statt exakter Dialekt.`,

  'sq-f25': `**ER-Modell** (**Entity-Relationship**): **konzeptionelles** Datenmodell – **Entitäten**, **Attribute**, **Beziehungen** mit **Kardinalitäten** (1:1, 1:n, n:m).

**n:m** wird in relationalen DBs über **Assoziationstabelle** mit zwei FKs aufgelöst.

**Übergang:** ER-Diagramm → relationales **Schema** (Tabellen, PK/FK).`,

  'sq-m01': `**FROM a, b** ohne **JOIN**-Bedingung erzeugt das **kartesische Produkt**: **jede** Zeile von **a** mit **jeder** von **b** – bei großen Tabellen **explodiert** die Zeilenzahl.

**Immer** **explizit** **JOIN … ON** oder **WHERE**-Verknüpfung verwenden.

**„Immer Fehler“** stimmt **nicht** – SQL erlaubt es, es ist nur meist **falsch gewollt**.`,

  'sq-m02': `**CREATE TABLE** ist **DDL** und legt **Tabellenstruktur** an (Spalten, Typen, Constraints).

**INSERT** fügt **Daten** ein; **ALTER USER**/**GRANT VIEW** sind **andere** Kategorien.

**DROP**/**ALTER TABLE** ergänzen **Lebenszyklus** des Schemas.`,

  'sq-m03': `**DROP TABLE** **entfernt** die Tabelle **inkl.** Struktur und Daten (je nach DB **CASCADE** auf abhängige Objekte).

**TRUNCATE** leert **schnell**, behält **Struktur**; **DELETE** ohne WHERE leert **zeilenweise** mit mehr Log.

**Vorsicht:** **kein** Undo ohne Backup.`,

  'sq-m04': `**ALTER TABLE** ändert **Schema**: Spalten **hinzufügen**/ändern/entfernen, Constraints, manchmal **umbenennen** – **online** je nach DB und Operation teuer.

**DML** (**UPDATE**) ändert **Zeileninhalte**, nicht die **Definition**.

**Große Tabellen:** **Migrationen** planen (Downtime, Backfill).`,

  'sq-m05': `**UNIQUE**-Constraint: Werte in Spalte(n) müssen **eindeutig** sein – **mehrere** NULLs oft erlaubt (je nach DB: **ein** NULL vs. mehrere).

**Unterschied PK:** UNIQUE kann **optional**, **mehrfach** pro Tabelle; PK ist **Identifikation**.

**Index** wird typischerweise angelegt.`,

  'sq-m06': `**CHECK**-Constraint: **boolesche Bedingung** **pro Zeile** – z. B. **Alter >= 0**, **Status IN (...)** – verhindert **ungültige** Daten **in der DB**.

**Komplexe** Regeln können **Performance** bei Massen-INSERT kosten.

**Nicht** Ersatz für **alle** Business-Regeln in der App.`,

  'sq-m07': `**ON DELETE CASCADE**: wenn **Parent**-Zeile **gelöscht** wird, werden **abhängige** **Child**-Zeilen **automatisch mitgelöscht** – **Kettenreaktion** möglich.

**Design-Entscheidung:** sinnvoll für **starke** Komposition, **gefährlich** bei **irrtümlichem** Parent-Delete.

**Alternative:** **RESTRICT** (verbietet Löschen) oder **SET NULL**.`,

  'sq-m08': `**ON DELETE SET NULL**: beim Löschen des **Parents** wird der **FK** in den Kindern auf **NULL** gesetzt – **Kind** bleibt, **Beziehung** wird gelöst.

**Voraussetzung:** FK-Spalte **NULL**-fähig.

**Nicht** „Parent löschen“ – das ist **CASCADE** oder **RESTRICT**.`,

  'sq-m09': `**Subqueries** in **WHERE** (und **FROM**, **SELECT**) sind **Standard-SQL** – z. B. **WHERE col IN (SELECT …)**, **WHERE EXISTS (…)**.

**Korrelierte** Subqueries können **teuer** sein – manchmal **JOIN** optimierbar.

**„Nur MySQL“** ist **falsch** – **portabel** mit Dialekt-Hinweisen.`,

  'sq-m10': `**EXISTS (Subquery)** prüft, ob die **Unterabfrage mindestens eine Zeile** liefert – **TRUE/FALSE**, **kein** Rückgabewert der Inhalte nötig.

Oft **schneller** als **IN** bei großen Listen, wenn **kurzschließen** möglich.

**COUNT** in Subquery nur um **> 0** zu prüfen ist **umständlicher** als **EXISTS**.`,

  'sq-m11': `**UNION** **entfernt** **Duplikate** (wie **DISTINCT** über das Gesamtergebnis) – **teurer** (Sort/Dedup).

**UNION ALL** **hängt** Ergebnisse **an** und **behält Duplikate** – **schneller**, wenn Duplikate OK oder unmöglich.

**Spaltenanzahl** und **kompatiblen Typen** müssen **passen**.`,

  'sq-m12': `**COALESCE(a, b, c, …)** liefert das **erste Argument**, das **nicht NULL** ist – oder **NULL**, wenn alle NULL.

**ISNULL**/NVL sind **Vendor-Äquivalente**.

**„Erster NULL“** wäre **falsch** – das wäre eher exotische Logik, nicht COALESCE.`,

  'sq-m13': `**CASE WHEN** … **THEN** … **ELSE** … **END**: **bedingter Ausdruck** in **SELECT**, **ORDER BY**, manchmal **WHERE** – ersetzt **if/else** in SQL.

**Einfach** (CASE val WHEN …) vs. **gesucht** (CASE WHEN bedingung …).

**Kein** Ersatz für **Trigger-Schleifen** – SQL denkt **mengenorientiert**.`,

  'sq-m14': `**ROW_NUMBER() OVER (PARTITION BY … ORDER BY …)** vergibt **fortlaufende Nummern** **pro Partition** – z. B. „**neueste** Bestellung **pro Kunde**“ mit **rn = 1** in äußerer Abfrage.

**RANK**/**DENSE_RANK** behandeln **Gleichstände** anders.

**Window Functions** arbeiten **ohne** Zeilen einzuklappen (im Gegensatz zu **GROUP BY**).`,

  'sq-m15': `**Denormalisierung**: **bewusst** **Redundanz** einführen (z. B. **Summe** cachen, **Namen** duplizieren) für **Lese-Performance** oder **einfachere** Queries – **Kosten**: **Update-Anomalien**, mehr Speicher.

Typisch in **Data Warehousing** und **Star Schema**.

**Gegenteil** von **Normalisierung** – beides hat **seinen** Platz.`,

  'sq-m16': `**Star Schema**: zentrale **Faktentabelle** (**Messgrößen**, FKs zu Dimensionen) + **Dimensionstabellen** (**Zeit**, **Produkt**, **Kunde** …) – **OLAP**/**BI**-Standard.

**Snowflake**: Dimensionen **weiter normalisiert**.

**Key-Value**/**Graph** – **andere** Welt als klassisches **Star**.`,

  'sq-m17': `**SQL**-Datenbanken: **relationales Modell**, **Schema**, **SQL**, starke **ACID**-Tradition (je nach Engine).

**NoSQL**: **Dokument** (MongoDB), **Key-Value**, **Wide-Column**, **Graph** – **unterschiedliche** Konsistenz- und Abfragemodelle.

**„Immer gleich“**/**Excel** – **falsch**; **Polyglot Persistence** in echten Systemen üblich.`,

  'sq-m18': `**Prepared Statements** (**parameterisierte** Queries): Platzhalter **?** / **:name** – **Werte** werden **gebunden**, **kein** Zusammenbauen von SQL-Strings mit User-Input → **Schutz** vor **SQL-Injection**.

**ORMs** nutzen das **unter der Haube**.

**„Risiko höher“** ist **invertiert** – **falsch**.`,

  'sq-m19': `**Deadlock**: zwei (oder mehr) Transaktionen **halten** jeweils Locks und **warten** auf Ressourcen der **anderen** – **Zyklus** → **keiner** kommt voran.

**DB** bricht typisch **eine** Transaktion **ab** (**Victim**), andere kann weiterlaufen.

**Prävention:** **einheitliche** Lock-Reihenfolge, kurze Transaktionen.`,

  'sq-m20': `**Optimistic Locking**: **keine** Sperre beim Lesen – beim **Schreiben** wird **Version**/Zeitstempel geprüft; **Konflikt** → **Retry** oder **Fehler** (**lost update** verhindert).

**Gut** bei **wenig** Konflikten, **hoher** Parallelität.

**„Sofort sperren“** beschreibt **pessimistic** Locking – **nicht** optimistic.`,

  'sq-m21': `**Pessimistic Locking**: **Sperre** (**SELECT … FOR UPDATE**) beim **Lesen**/vor Schreiben – **andere** warten oder **scheitern**, **Konflikte** früh **serialisiert**.

**Kosten:** **mehr** Blocking, **Deadlock**-Risiko.

**Gegensatz** zu **optimistic** (erst beim Commit **prüfen**).`,

  'sq-m22': `**Surrogate Key**: **künstlicher** technischer Schlüssel (**SERIAL**, **UUID**, **IDENTITY**) **ohne** fachliche Bedeutung – **stabil**, **kurz**, **einfache** Referenzen.

**Natural Key** kann sich **ändern** (Umbenennung) – **problem** für FKs.

**„Natürlicher Schlüssel“** wäre **Gegenteil**.`,

  'sq-m23': `**Natural Key**: **fachlich** sinnvolle Kombination, die **eindeutig** ist (**ISBN**, **Steuernummer** …) – **verständlich**, kann aber **lang** oder **änderbar** sein.

**Surrogate** wird oft **zusätzlich** genutzt für **Performance** und **Stabilität**.

**„Nur INT/Datum“** – **falsch**; Natural Keys können **verschiedene** Typen haben.`,

  'sq-m24': `**Referentielle Integrität** verletzt: **FK-Wert** existiert **nicht** als **PK** (oder UNIQUE-Ziel) in der **Parent**-Tabelle – Insert/Update wird **abgelehnt** (wenn enforced).

**ON DELETE** kann **Waisen** verhindern.

**„Alles ok“** – **falsch** bei genau diesem Szenario.`,

  'sq-m25': `**DDL** (**Data Definition Language**): **Schema** – **CREATE**, **ALTER**, **DROP** (Tabellen, Indizes …).

**DML** (**Data Manipulation**): **INSERT**, **UPDATE**, **DELETE**, **SELECT** (manche zählen SELECT zu DQL).

**DCL**: **GRANT**/**REVOKE** – **Rechte**.`,

  'sq-m26': `**GRANT**/**REVOKE**: **DCL** – vergibt oder entzieht **Rechte** auf Objekte (**SELECT**, **INSERT**, **ROLE** …).

**Prinzip Least Privilege** auch in der DB.

**Kein** Ersatz für **DML**-Operationen auf Datenzeilen.`,

  'sq-m27': `**SERIAL** (PostgreSQL) / **AUTO_INCREMENT** (MySQL) / **IDENTITY** (SQL Server): **automatische** **ganzzahlige** Surrogate-Keys – **einfach** für **INSERT**.

**Sequenzen** können **Lücken** haben nach **Rollback** – meist **egal**.

**„Manuell“**/**VARCHAR** – **falsch** als Hauptidee.`,

  'sq-m28': `**CROSS JOIN**: **explizites** kartesisches Produkt – **jede** Zeile links × **jede** rechts (ohne **ON**).

**Selten** gewollt; manchmal für **Kombinatorik**/Stammdaten.

**„Nur gleiche Zeilen“** – **falsch**; das wäre **INNER JOIN** mit **Gleichheit** auf allen Spalten o. ä.`,

  'sq-m29': `**SELF JOIN**: dieselbe Tabelle **zweimal** im **FROM** mit **Alias** (**employee e JOIN employee m ON e.manager_id = m.id**) – modelliert **Hierarchien** und **Beziehungen innerhalb** einer Tabelle.

**Völlig** **möglich** und **häufig**.

**„Unmöglich“** – **falsch**; **UNION** ist **andere** Operation.`,

  'sq-m30': `**EXPLAIN** (bzw. **EXPLAIN ANALYZE**): zeigt **Ausführungsplan** – **Indexnutzung**, **geschätzte Kosten**, **Join-Reihenfolge** – Basis für **Query-Tuning**.

**Löscht keine Daten** – **nur** Analyse.

**DB-spezifische** Syntax und Ausgabe – **Konzept** ist übertragbar.`,
}
