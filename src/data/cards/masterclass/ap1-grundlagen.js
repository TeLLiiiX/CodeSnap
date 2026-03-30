/**
 * Individuelle Tiefenblick-Texte – Thema AP1 · Grundlagen.
 * Schritt 1 von 10 Themen (weitere: ap1-hardware, ap1-network, …).
 * Format: Markdown-lite (**fett**), Absätze mit \n\n
 */
export const AP1_GRUNDLAGEN_MASTERCLASS = {
  'gr-f01': `**Algorithmus** heißt: Du hast eine **endliche** Folge von Schritten, die **eindeutig** sind (kein Rätselraten) und zu einem **Ergebnis** führen – typischerweise eine Problemlösung oder eine berechnete Ausgabe.

In der Prüfung reicht oft eine knappe **Definition**; gut ist ein Zusatz wie **„deterministisch“** oder **„terminierend“** (bricht ab), wenn du es sicher beherrschst.

**Merke:** Kochen nach Rezept, Navigationsanweisungen, Sortierverfahren – alles sind Alltags-Algorithmen; in der IT sind es Schleifen, Verzweigungen und Zuweisungen.`,

  'gr-f02': `**Compiler** übersetzt den **gesamten** Quellcode **vor** dem Lauf in Maschinencode (oder Zwischencode). Vorteil: viele Fehler und Optimierungen **früh**; Start der Ausführung erst, wenn der Build durch ist.

**Interpreter** arbeitet **während** der Laufzeit – oft **zeilen- oder blockweise**. Änderungen siehst du schneller, die reine Laufzeit kann schlechter sein als bei gut optimiertem Maschinencode.

**Abgrenzung in einem Satz:** Compiler = **vorher übersetzen**; Interpreter = **währenddessen ausführen**. Hybride (JIT) kombinieren beides – für AP1 reicht die klassische Unterscheidung.`,

  'gr-f03': `**Pseudocode** ist **keine** echte Programmiersprache, sondern eine **lesbare** Notation für Algorithmen – damit Teams und Prüfer **Logik** diskutieren können, ohne Syntax-Streit.

Typisch: Klammersetzung, Einrückung, **klare** Schleifen- und Wenn-Formulierungen. Er darf **unpräzise** sein, muss aber **verständlich** bleiben.

**Prüfungstipp:** Wenn du Pseudocode schreiben sollst: **Eingabe → Verarbeitung → Ausgabe** sichtbar machen; Variablennamen **sprechend** wählen.`,

  'gr-f04': `**O(n)** (gesprochen „Ordnung n“) gehört zur **Landau-Notation**: Sie beschreibt, wie stark der Aufwand **mindestens grob** mit der Eingabegröße **n** wächst – hier **linear**.

**Linear** heißt: Doppelte Datenmenge ≈ doppelter Aufwand (im typischen Bild). **Wichtig:** O(n) sagt nichts über die **konstanten Faktoren** (schnelle vs. langsame Konstante).

**Stolperfalle:** O(n) ist **nicht** „genau n Schritte“, sondern eine **obere Schranke** im Sinne der asymptotischen Analyse – für Grundlagen reicht die Intuition **„wächst proportional mit n“**.`,

  'gr-f05': `**Rekursion** = eine Funktion/Methode **ruft sich selbst** auf. Damit das nicht endlos läuft, brauchst du einen **Basisfall** (Abbruch) und jeden rekursiven Schritt muss das Problem **kleiner** werden (**Annäherung** an den Basisfall).

Klassische Beispiele: Fakultät, Baumdurchläufe, Teile-und-herrsche (z. B. Mergesort-Idee).

**Mündlich:** „Ich löse das Problem, indem ich **dieselbe Idee** auf ein **kleineres** gleiches Problem anwende, bis der einfache Fall trivial ist.“`,

  'gr-f06': `Eine **Datenstruktur** organisiert Daten im Speicher und definiert **Zugriffsregeln**: Was darf ich **einfügen**, **entfernen**, **suchen** – und was kostet das?

Beispiele: **Liste, Stack, Queue, Baum, Hash-Tabelle, Graph**. Die Wahl beeinflusst **Laufzeit** und **Speicher** massiv.

**Prüfungsfokus:** Du sollst **nicht** nur Namen nennen, sondern **wofür** die Struktur taugt (z. B. Stack für Rückgängig/Call-Stack, Queue für Warteschlangen).`,

  'gr-f07': `Ein **Stack** ist **LIFO**: **L**ast **I**n, **F**irst **O**ut – wie ein Stapel Teller: Oben zuletzt drauf, wird zuerst weggenommen.

Operationen: typisch **push** (legen) und **pop** (nehmen). Anwendungen: **Aufrufstack**, Klammerprüfung, Undo, Tiefensuche (DFS) mit Stack-Idee.

**Gegenstück zur Queue:** Queue ist **FIFO** – wer zuerst kommt, wird zuerst bedient.`,

  'gr-f08': `Eine **Queue** ist **FIFO**: **F**irst **I**n, **F**irst **O**ut – wie eine echte Warteschlange an der Kasse.

Operationen: **enqueue** (hinten anstellen), **dequeue** (vorne bedienen). Wichtig in **Scheduling**, **Breitensuche** (BFS), Puffern von Nachrichten/Events.

**Merksatz:** Stack = **umgekehrte** Reihenfolge; Queue = **faire** Reihenfolge.`,

  'gr-f09': `**Debugging** ist **systematische Fehlersuche**: nicht raten, sondern **Beobachten**, was der Code **wirklich** tut.

Mittel: **Debugger** (Haltepunkte, **Step** über Zeilen), **Logging**, Reproduktion, **Minimierung** des fehlerhaften Ausschnitts.

**Professionell:** Jeder Bug braucht eine **Hypothese** („Ich vermute X, weil …“) und einen **Test**, der sie bestätigt oder verwirft.`,

  'gr-f10': `Ein **Repository** in Git ist der **Projektordner inklusive Historie**: jeder **Commit** ist ein **Snapshot** mit Nachricht; **Branches** erlauben parallele Arbeit.

Ohne Versionskontrolle: **Chaos** bei Teamarbeit und bei der Frage „Was hat sich wann geändert?“.

**Begriff:** „Repo“ = Kurzform; in Prüfungen oft **Git** oder **Versionskontrolle** im selben Atemzug.`,

  'gr-f11': `Ein **Branch** ist eine **abzweigende Entwicklungslinie** – du experimentierst oder entwickelst ein Feature, **ohne** den Hauptstand sofort zu berühren.

Später führt ein **Merge** (Zusammenführung) die Änderungen zusammen; bei Konflikten **entscheidet** der Entwickler, welche Zeilen bestehen bleiben.

**Alltag:** **main/master** = stabiler Stand; **feature/…** = Arbeit an einer Story.`,

  'gr-f12': `**Open Source** = der **Quellcode ist einsehbar** (öffentlich oder für Partner). **Nicht** automatisch „alles gratis“ – **Lizenzen** regeln, ob du **verändern**, **weitergeben** oder **kommerziell nutzen** darfst.

Bekannte Lizenzen: MIT, Apache, GPL (copyleft) – für AP1 oft nur **qualitativ** gefragt: **Lizenz lesen** und **einhalten**.

**Merke:** Open Source betont **Transparenz und Zusammenarbeit**; Closed Source kann trotzdem legal und sinnvoll sein.`,

  'gr-f13': `Eine **IDE** bündelt, was du sonst aus vielen Tools zusammenklickst: **Editor**, **Build/Run**, **Debugger**, oft **Git**, **Refactoring**, **Tests**, **Linting**.

Vorteil: **schnellerer** Arbeitsfluss, weniger Kontextwechsel. Nachteil: kann **überladen** wirken – trotzdem Standard in der professionellen Entwicklung.

**Beispiele:** IntelliJ, VS Code (+ Erweiterungen), Visual Studio, Eclipse.`,

  'gr-f14': `**UTF-8** kodiert **Unicode-Zeichen** variabel mit **1–4 Byte**. Reine ASCII-Texte bleiben **kompatibel** (1 Byte wie früher); Emoji und Umlaute brauchen mehr Bytes.

Das macht UTF-8 zum **Web-Standard** und zur typischen Speicherung in Dateien/JSON.

**Prüfung:** UTF-8 vs. **feste** Breite (UTF-16/32) – UTF-8 spart oft Platz für westlichen Text, ist aber **variable Länge** pro Zeichen.`,

  'gr-f15': `**ASCII** ist ein **7-Bit**-Zeichensatz: **englische** Buchstaben, Ziffern, Satzzeichen, **Steuerzeichen** (z. B. Zeilenumbruch-Steuerung in der Frühzeit).

Er deckt **keine** Umlaute und kein volles Unicode ab – deshalb heute fast immer **UTF-8** darüber bzw. stattdessen.

**Merke:** ASCII = historischer **Kern**; in der Praxis **UTF-8** für Texte, ASCII-Teilmenge bleibt darin enthalten.`,

  'gr-f16': `Ein **Bug** ist ein **Defekt im Programm**: Es tut **nicht**, was Anforderung oder Spezifikation verlangen – oder es stürzt ab, hängt, liefert falsche Daten.

**Abgrenzung:** **Feature** fehlt ≠ Bug, wenn es nie verlangt war. **Regression** = früher ging es, jetzt nicht mehr.

**Qualitätssicherung:** Tests, Reviews, statische Analyse – reduzieren Bugs, eliminieren sie nie vollständig.`,

  'gr-f17': `**Refactoring** verbessert **Struktur und Lesbarkeit** des Codes, **ohne** das **nach außen sichtbare Verhalten** zu ändern (gleiche Funktionalität).

Ziele: **Duplikate** entfernen, **Namen** präzisieren, **Methoden** kleiner schneiden, **Abhängigkeiten** klären.

**Stolperfalle:** Refactoring ist **kein** Feature-Bau und **kein** Bugfix – wenn sich Verhalten ändert, ist es **kein** reines Refactoring mehr.`,

  'gr-f18': `**Pair Programming** = zwei Personen, **ein** Rechner (oder geteilter Fokus): **Driver** tippt, **Navigator** denkt mit, achtet auf Randfälle und Design.

Nutzen: **Wissenstransfer**, weniger **Tunnelblick**, oft **bessere** Qualität – Kosten: zwei Köpfe gleichzeitig gebunden.

**Prüfung:** Rollen **benennen** und **Nutzen** in einem Satz – das reicht meist.`,

  'gr-f19': `**CI/CD** fasst **Continuous Integration** und **Continuous Delivery/Deployment** zusammen: Code wird **automatisch** gebaut, getestet und – je nach Reife – **ausgeliefert**.

**CI:** häufiges Zusammenführen + automatische Tests → frühe Fehler. **CD:** Pipeline bis **Staging/Produktion** (Deployment-Strategien variieren).

**IHK-tauglich:** „Weniger manuelle Fehler, schnelleres Feedback, reproduzierbare Builds.“`,

  'gr-f20': `Ein **Linter** ist ein **statisches** Werkzeug: Es **führt** den Code nicht aus, sondern **analysiert** Text/AST nach **Stilregeln** und **typischen Fehlern** (ungenutzte Variablen, gefährliche Muster).

Ziel: **einheitlicher** Code, frühe **Qualitätswarnungen** – ergänzt Tests, ersetzt sie nicht.

**Beispiele:** ESLint (JS), Pylint, Checkstyle – je nach Ökosystem.`,

  'gr-f21': `**API** = **A**pplication **P**rogramming **I**nterface: **vertraglich** festgelegte **Schnittstelle**, über die Programme **Funktionen** oder **Daten** nutzen, **ohne** interne Details zu kennen.

REST-Endpoints, Bibliotheksfunktionen, Betriebssystem-Calls – alles sind APIs im weiteren Sinn.

**Prüfung:** Betone **Kapselung** und **Stabilität der Schnittstelle** gegenüber wechselnder **Implementierung**.`,

  'gr-f22': `**JSON** ist ein **textbasiertes** Datenaustauschformat: **Objekte** in geschweiften Klammern **{}**, **Arrays** in **[]**, **Schlüssel** als Strings, **Werte** als String/Zahl/bool/null oder wieder Objekt/Array.

Menschenlesbar, in Web-APIs **Standard**. Kein Kommentar im reinen JSON-Standard.

**Typisch:** JSON ↔ Objekte in Programmiersprachen per **Parser/Serializer**.`,

  'gr-f23': `**XML** ist eine **markup**-Sprache: **Tags** umschließen Inhalt, **hierarchisch** verschachtelbar, oft mit **Schema** (XSD) validierbar.

Früher sehr verbreitet in **Unternehmens-SOA**, Konfigurationen, Büroformate; heute vielerorts durch JSON ergänzt oder ersetzt – XML lebt aber noch (z. B. **Maven**, **SVG**, Altbestände).

**Gegen JSON:** XML ist **mehr** syntaktischer Overhead, dafür oft **strengere** Validierung und Namensräume möglich.`,

  'gr-f24': `Eine **Hash-Funktion** bildet beliebig lange Daten auf einen **kurzen** **Fingerabdruck** (Prüfsumme) ab. **Kryptografische** Hashes sind **praktisch einweg** und **kollisionsresistent** (schwer, zwei Eingaben mit gleichem Hash zu finden).

Einsatz: **Integrität** prüfen (Download), **Passwort-Speicherung** (nur Hash + Salt), **Blockchains**/Merkle – je nach Kontext.

**Wichtig:** Hash ≠ **Verschlüsselung** (Verschlüsselung ist umkehrbar mit Schlüssel; reiner Hash nicht).`,

  'gr-f25': `**Base64** kodiert **Binärdaten** in **druckbare ASCII-Zeichen**, damit sie z. B. in **E-Mail** (früher), **JSON-Textfeldern** oder **HTML** transportiert werden können.

Der Preis: **~33 % Größenplus** – dafür **keine** Steuerzeichen-Probleme im Textkanal.

**Merke:** Base64 ist **keine** Verschlüsselung – jeder kann dekodieren; es ist **Kodierung**, kein Geheimschutz.`,

  'gr-m01': `Ein **Byte** besteht in der Regel aus **8 Bits**. Das ist heute der **de-facto-Standard** in Rechnern, Speicheradressierung und Dateigrößen (wobei „Byte“ historisch nicht überall 8 Bit war – für die Prüfung gilt **8**).

**4/16/32 Bits** sind andere **Einheiten** – nicht das typische Byte.

**Merke:** 8 Bit ergeben **256** Zustände (0–255 **ohne** Vorzeichen-Betrachtung).`,

  'gr-m02': `**2¹⁰ = 1024** – der klassische **Kibi**-Sprung in der IT (**Kilo** umgangssprachlich). Deshalb: **1 KiB = 1024 Byte** (IEC), während **KB** im Marketing manchmal 1000 meint.

**512** ist 2⁹, **2048** ist 2¹¹ – nur **1024** passt zu **2¹⁰**.

**Prüfung:** Wenn „ungefähr“ gefragt ist, ist **1024** die erwartete Antwort.`,

  'gr-m03': `Hexadezimal zählt 0–9 und **A–F** (10–15). **F** ist also **15** dezimal – nicht 16 (das wäre **10₁₆**).

**255** wäre **FF** in einem Byte – hier geht es nur um eine einzelne Hex-Ziffer.

**Tipp:** Hex-Felder in Farbcodes (#RRGGBB) trainieren das Zählen bis F.`,

  'gr-m04': `**Big-O** beschreibt das **Wachstum** von Laufzeit oder Speicher in Abhängigkeit von der Eingabegröße – typischerweise als **obere Schranke** („im schlimmsten Fall grob so teuer“).

**UML** modelliert Struktur/Verhalten, **SQL** fragt Daten ab, **REST** ist ein Architekturstil für HTTP-APIs – nicht Laufzeitnotation.

**Merke:** O(1), O(log n), O(n), O(n log n), O(n²) auswendig **einordnen** können.`,

  'gr-m05': `Der **Debugger** lässt die Ausführung **anhalten** (**Breakpoint**), **Schritt für Schritt** weiterlaufen und **Variablen/Call-Stack** inspizieren – genau dafür ist er da.

Er **ersetzt** keinen Compiler, repariert keine Hardware und installiert keine Treiber – alles **Unsinn** als Distraktoren.

**Prüfung:** Debugger = **Beobachten zur Laufzeit**; Linter = **statisch vor** der Laufzeit.`,

  'gr-m06': `Ein **Git-Commit** sichert einen **Snapshot** des Repos mit **Nachricht** in der **History** – das ist das Herzstück der Nachverfolgbarkeit.

Commits **löschen** die History nicht (außer mit gefährlichen Spezialoperationen, die hier nicht gemeint sind), starten keinen Server und formatieren nicht automatisch Code.

**Workflow:** Änderungen **stagen** → **commit** → optional **push**.`,

  'gr-m07': `**Merge-Konflikt:** Dieselbe **Stelle** (Zeilen/Region) wurde in **zwei Branches** unterschiedlich geändert; Git kann nicht automatisch entscheiden – **du** musst auflösen.

Ohne Internet, RAM oder Monitor passiert das nicht – das sind **Scherz-Antworten**.

**Konfliktmarker:** <<<<<<<, =======, >>>>>>> in der Datei – nach dem Editieren: Konflikt **auflösen**, committen.`,

  'gr-m08': `Zahlensystem-Basen in der IT: **2** (binär), **8** (oktal, seltener), **10** (dezimal), **16** (hex). **π** ist **keine** diskrete Basis für Zifferndarstellung – mathematisch schön, praktisch unbrauchbar als Stellensystem.

**Merke:** Basis = wie viele **Ziffern** du pro Stelle hast; π passt nicht in dieses Schema.`,

  'gr-m09': `**Lossy** (verlustbehaftet) **entfernt** Information dauerhaft – kleinere Dateien, aber **irreversibel** (z. B. starke JPEG-Kompression). **Lossless** lässt sich **bitgenau** rekonstruieren (PNG, ZIP, FLAC).

Nicht „nur Audio“ oder „nur Word“ – beide Konzepte gelten **branchenübergreifend**.

**Prüfung:** Nenne ein **Beispiel** pro Typ, dann wirkt die Antwort reifer.`,

  'gr-m10': `**Syntax** = **Form** (Grammatik): Klammern, Schlüsselwörter, Reihenfolge – ob der Parser **akzeptiert**. **Semantik** = **Bedeutung**: Was **bewirkt** der korrekte Satz?

Beispiel: In Sprachen wie C kann im if-Kopf eine **Zuweisung** statt eines **Vergleichs** stehen – **syntaktisch** oft erlaubt, **semantisch** eine klassische Falle.

**Merke:** Syntax ohne Semantik ist leer; Semantik braucht **korrekte** Syntax als Träger.`,

  'gr-m11': `**DRY** = **Don’t Repeat Yourself**: **keine** duplizierte Logik pflegen – Änderungen nur **an einer** Stelle. Duplikate erzeugen **Inkonsistenz** und Bug-Risiko.

„Do Repeat Yourself“ ist das **Gegenteil** der Regel – absichtlich falsch als Falle.

**Praxis:** Gemeinsame Teile in **Funktionen/Klassen/Module** auslagern.`,

  'gr-m12': `**KISS** = **Keep It Short & Simple** (bzw. **Keep It Simple, Stupid** in der Originalform): **Einfachheit** vor **cleverer** Überkomplexität, solange es die Anforderungen erfüllt.

Die anderen Antworten sind **Wortspiele** ohne echte Prinzipien – reine Distraktoren.

**Abgrenzung:** KISS widerspricht nicht **sauberer** Architektur – es warnt vor **unnötiger** Komplexität.`,

  'gr-m13': `**Versionskontrolle** dient **Nachverfolgung von Änderungen** und **Zusammenarbeit** (Branches, Merges, Blame, History) – das ist der Kernnutzen.

Sie steuert **nicht** Druckqualität, CPU-Takt oder WLAN – das sind **themenfremde** Optionen.

**Beispiele:** Git, Subversion, Mercurial – Git dominiert heute in der Ausbildung.`,

  'gr-m14': `Ein **Repository** ist **mehr** als ein normaler Ordner: Es enthält die **.git**-Metadaten mit **kompletter Historie**, Branches, Tags usw.

„Nur Ordner ohne History“ ist **falsch**; Router und RAID sind **fachfremd**.

**Alltag:** Klonen = **Repo** von remote holen.`,

  'gr-m15': `Eine **Schleifeninvariante** ist eine **Aussage**, die **vor** der Schleife gilt, **in jeder Iteration** wiederhergestellt wird und **nach** Ende die **Korrektheit** des Ergebnisses beweist.

Sie hat **nichts** mit Farbe, CPU-Cache oder WLAN zu tun – das sind **Scherz-Distraktoren**.

**Beispiel:** Bei Summe über Array: „Summe enthält die Summe der ersten **i** Elemente.“`,

  'gr-r01': `Die Binärzahl **1** hat nur die **2⁰-Stelle** gesetzt → **1** dezimal.

**Merke:** Jede Stelle von **rechts** mit Potenzen von 2 gewichten: … 2³, 2², 2¹, 2⁰.

**Kontrolle:** Rückumwandlung 1₁₀ = **1₂** – trivial, aber das Prinzip ist überall dasselbe.`,

  'gr-r02': `**10₂** = **1·2¹ + 0·2⁰ = 2** dezimal.

Die **rechte** Stelle ist immer 2⁰, die **linke** hier 2¹.

**Häufiger Fehler:** „10“ mit dezimaler Zehn verwechseln – **Kontext** „Binär zu Dezimal“ beachten.`,

  'gr-r03': `**101₂** = **1·2² + 0·2¹ + 1·2⁰ = 4 + 0 + 1 = 5**.

Schreibe dir die **Stellenwerte** unter die Bits – dann addierst du nur noch die Einsen.

**Training:** 3-Bit-Zahlen 0–7 **auswendig** erkennen beschleunigt Prüfungen.`,

  'gr-r04': `**1000₂** = **1·2³ = 8** dezimal (alle niedrigeren Stellen 0).

**Merke:** Eine **1** an Position **k** (von rechts 0 gezählt) bedeutet **2ᵏ**.

**Muster:** 10…0₂ ist immer eine **Potenz von 2**.`,

  'gr-r05': `**1111₂** = **8+4+2+1 = 15** – das ist das Maximum einer **4-Bit**-Zahl ohne Vorzeichen.

**Trick:** Vier Einsen = **2⁴ − 1 = 15**.

**Byte-Bezug:** 1111 1111 wäre 255 – hier nur vier Bits.`,

  'gr-r06': `**10000₂** = **1·2⁴ = 16** dezimal.

Die **1** steht an der **fünften** Stelle von rechts (Index 4) → 2⁴.

**Merke:** Anzahl der Stellen **nach** der führenden 1 = Exponent der Zweierpotenz.`,

  'gr-r07': `**1100100₂** zerlegen: **64 + 32 + 4 = 100** (2⁶+2⁵+2²).

Am besten von **rechts** oder mit **Tabelle** der Stellenwerte arbeiten, bis es sitzt.

**Kontrolle:** 100₁₀ zurück durch **Halbierungsreste** – muss wieder **1100100** ergeben.`,

  'gr-r08': `**11111111₂** = **255** – ein **voll** gesetztes Byte (**8 Bits**), das größte **unsigned** 8-Bit-Wert (0–255).

**Merke:** **n** Einsen in Folge = **2ⁿ − 1**.

**Praxis:** Farbwerte, Bitmasken, Charset-Grenzen – überall begegnet dir 255.`,

  'gr-r09': `**2₁₀** nach Binär: **2 ÷ 2 = 1 Rest 0**, dann **1 ÷ 2 = 0 Rest 1** → Reste von unten nach oben lesen: **10₂**.

**Kontrolle:** **10₂ = 2₁₀** – passt.

**Alternativ:** Kleinste Potenz ≤ 2 ist 2¹ → 10₂.`,

  'gr-r10': `**4₁₀ = 100₂**, weil **2² = 4** – genau **eine 1** an der **dritten** Stelle von rechts.

**Kontrolle:** 1·4 + 0·2 + 0·1 = 4.

**Muster:** Reine Zweierpotenzen sind **immer eine 1** und sonst Nullen in Binär.`,

  'gr-r11': `**9₁₀** in Binär: **8+1** → Stellen für 2³ und 2⁰ gesetzt → **1001₂**.

Division mit Rest: 9/2=4 R1, 4/2=2 R0, 2/2=1 R0, 1/2=0 R1 → **1001**.

**Kontrolle:** 8+1=9 ✓`,

  'gr-r12': `**13₁₀ = 8+4+1** → Bits an 2³, 2², 2⁰ → **1101₂**.

**Kontrolle:** 8+4+0+1 = 13.

**Training:** Zahlen 0–15 binär **flüssig** lesen lohnt sich für jede Grundlagenprüfung.`,

  'gr-r13': `**32₁₀ = 2⁵** → in Binär **1** gefolgt von **fünf Nullen**: **100000₂**.

Sechs Stellen insgesamt, höchstwertiges Bit an Position 5.

**Kontrolle:** 32 passt exakt in eine **Zweierpotenz** – kein Rest bei der Zerlegung.`,

  'gr-r14': `**64₁₀ = 2⁶** → **1000000₂** (**1** und **sechs** Nullen).

**Merke:** Jede Verdopplung schiebt die **1** eine Stelle nach links in Binär (bei reinen Potenzen).

**Kontrolle:** 64 ist **2⁶** – Stellenanzahl stimmt.`,

  'gr-r15': `**128₁₀ = 2⁷** → **10000000₂** (**1** und **sieben** Nullen) – typisch für **MSB** in signed-Byte-Diskussionen (Sign-Bit), hier nur die **Zahl** 128.

**Byte-Kontext:** 128 ist **Hälfte** des 8-Bit-unsigned Bereichs in gewisser Weise „Mitte“ für Vorzeichen-Ideen.

**Kontrolle:** 2⁷ = 128 exakt.`,
}
