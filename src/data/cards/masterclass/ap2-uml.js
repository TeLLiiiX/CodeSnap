/**
 * Tiefenblick – AP2 · UML & OOP (Roadmap Schritt 5)
 */

export const AP2_UML_MASTERCLASS = {
  'um-f01': `Im **Klassendiagramm** zeigt ein **Rechteck** die **Klasse**: oben **Name**, darunter **Attribute** (Felder), darunter **Operationen** (Methoden). Sichtbarkeit oft mit **+ / # / −** (public, protected, private).

**Zweck:** **Statische Struktur** – wer hat was, **nicht** der zeitliche Ablauf (dafür Sequenzdiagramm).

**Prüfung:** Unterscheide **Klasse** (Bauplan) vs. **Objekt** im **Objektdiagramm**.`,

  'um-f02': `**Vererbung** (Generalisierung): **Pfeil mit hohlem, nicht gefülltem Dreieck** zeigt zur **Oberklasse** (Supertype). Die Unterklasse **erbt** Attribute/Operationen und kann **spezialisieren**.

**Java:** **extends** eine Klasse; **Interfaces** werden oft **implementiert** (andere Pfeilform: Realisierung).

**Merke:** Dreieck zeigt immer zur **„ist-ein“**-Richtung zur **allgemeineren** Seite.`,

  'um-f03': `**Assoziation**: einfache **durchgezogene Linie** zwischen Klassen – strukturelle „**kennt**“- oder „**arbeitet mit**“-Beziehung, oft mit **Rollenname** und **Multiplizität**.

Stärker als **Dependency** (die nur **verwendet** etwas temporär).

**Lesen:** „A ist mit B verbunden“ – genaue Semantik aus **Rolle** und **Kardinalität** ableiten.`,

  'um-f04': `**Aggregation** („**hat**“ schwach): **hohle Raute** am **„Ganzes“**-Ende – Teil kann **konzeptionell ohne** Ganzes existieren (Lebensdauer **unabhängiger** als bei Komposition).

**Beispiel:** Universität **hat** Studenten – Student existiert auch ohne diese Uni.

**Notation:** Raute am **Container**, andere Seite oft **Teil**.`,

  'um-f05': `**Komposition** (starkes „**besteht aus**“): **gefüllte (schwarze) Raute** – Teil ist **existenziell stärker** ans Ganze gebunden; in Modellen oft: **mit Ganzes mitzerstört**/nicht sinnvoll allein.

**Beispiel:** Raum **enthält** Wände im Domänensinn – enger als lose Aggregation.

**Prüfung:** **Gefüllt** = Komposition, **hohl** = Aggregation (typische IHK/UML-Frage).`,

  'um-f06': `**Multiplizität „1..*“**: **mindestens eins**, **obere Grenze unbeschränkt** („viele“). Verwandt: **„0..*“** = optional viele, **1** = genau eins.

**Lesen am Assoziationsende:** Zahl(en) beschreiben **wie viele** Instanzen der Gegenseite pro Instanz hier.

**Achtung:** Ein **Stern (*)** allein je nach Lehrbuch = „0..*“ (null bis viele) oder „viele“ – im Kontext der Aufgabe prüfen.`,

  'um-f07': `**Schnittstelle** in UML: oft **«interface»**-Stereotyp am Klassen-Symbol oder **Kreis/Lollipop** (**provided interface**) bzw. **Socket** (**required**) in Komponentendiagrammen.

**OOP:** Nur **Vertrag** – in Java bis 7 rein abstrakt; ab 8 **default/static**-Methoden möglich.

**Merke:** **Realisierung** zur Klasse ≠ Vererbung zwischen Klassen.`,

  'um-f08': `**Sequenzdiagramm**: **Lebenslinien** (Objekte/Akteure), **Nachrichten** in **zeitlicher Reihenfolge** nach unten – ideal für **Interaktionen** und **Aufrufketten**.

**Fragmente:** **alt**, **opt**, **loop**, **par** strukturieren Fälle.

**Abgrenzung:** **Kommunikationsdiagramm** betont **Verbindungen** mit Nummerierung – weniger Zeitachsen-Fokus.`,

  'um-f09': `**Aktivitätsdiagramm**: **Ablauf** mit **Aktionen**, **Entscheidungen** (Raute), **Fork/Join** für **Parallelität**, **Swimlanes** für **Verantwortlichkeiten**.

Verwandt mit **Petri-Netz**-Ideen; gut für **Geschäftsprozesse** und Algorithmen.

**Nicht** für jedes Detail einer einzelnen Methoden-Interaktion – dafür oft **Sequenz**.`,

  'um-f10': `**Zustandsdiagramm** (**State Machine**): **Zustände** eines Objekts, **Übergänge** durch **Ereignisse** mit optionalen **Guards** und **Aktionen**.

**entry/**, **do/**, **exit/** strukturieren Verhalten im Zustand.

**Nutzen:** Wenn sich **Modus** stark ändert (Ticket, Bestellung, Gerät).`,

  'um-f11': `**Anwendungsfalldiagramm** (**Use Case**): **Akteure** (Menschen/externe Systeme) und **Use Cases** (**Systemfunktionen** aus Nutzersicht) – **Grenze** des Systems (Rectangle).

**include** / **extend** modellieren **Abhängigkeiten** zwischen Use Cases.

**Kein** Ersatz für **detaillierte** Anforderungen – grobes **Kommunikationsmodell**.`,

  'um-f12': `**Paketdiagramm**: **Gruppierung** von Modellelementen in **Paketen** – **Namensräume**, **Abhängigkeiten** zwischen Paketen (**import**, **access**).

Reduziert **Komplexität** in großen Modellen.

**Prüfung:** Paket ≠ **Deployment**-Knoten (Hardware).`,

  'um-f13': `**Kapselung** (**Encapsulation**): **Interner Zustand** und Implementierung **verborgen**, Zugriff über **wohldefinierte** Methoden (**Getter/Setter** mit Validierung).

**Vorteil:** **Invarianten** wahren, **Änderungen** lokalisieren.

**Merke:** **private** Felder + **public** API ist Standard in Java/C#.`,

  'um-f14': `**Vererbung** (**Inheritance**): Subklasse **erweitert** Basisklasse, **übernimmt** sichtbare Mitglieder, kann **überschreiben** (**Override**).

**„Ist-ein“**-Beziehung – missbräuchliche Vererbung erzeugt **steife** Hierarchien.

**Alternative:** **Komposition** + **Interfaces** (Favor Composition over Inheritance).`,

  'um-f15': `**Polymorphismus**: **Gleiche** Nachricht/Schnittstelle (**z. B. gleiche Methodensignatur**), **unterschiedliche** Implementierungen zur **Laufzeit** (**dynamisches Binden**).

**Beispiel:** Liste von **Shape** mit **draw()** – **Circle** und **Rectangle** verhalten sich anders.

**Voraussetzung:** Vererbung/Interface + **Override**.`,

  'um-f16': `**Abstrakte Klasse**: **keine Instanzen**; kann **abstrakte Methoden** (ohne Body) und **konkrete** Methoden enthalten – **Zwischenstufe** zwischen Interface und normaler Klasse.

**Java:** **abstract class**; mindestens eine abstrakte Methode **optional**, aber Sinn der Abstraktion.

**Nutzen:** **Template Method**-Muster, gemeinsame Basis.`,

  'um-f17': `**Interface**: **Vertrag** – welche **Operationen** existieren; **keine** (oder nur minimale) Zustandsdefinition. **Mehrfach-Realisierung** in Java/C# möglich, **Einfachvererbung** bei Klassen.

**UML:** **Realisierung** von Klasse zu Interface.

**Sprachen:** Unterschiede bei **Default-Methoden** (Java 8+), **Eigenschaften**.`,

  'um-f18': `**Konstruktor**: wird bei **Objekterzeugung** aufgerufen, **initialisiert** Zustand (**Felder**), kann **Überladung** haben.

**Java:** Name = Klassenname, **kein** Rückgabetyp; **super()**-Kette beachten.

**Merke:** Unterscheide **Konstruktor** vs. **statische Factory**-Methode.`,

  'um-f19': `**Getter/Setter** (**Accessor/Mutator**): **kontrollierter** Zugriff auf Attribute – **Validierung**, **Logging**, **Invarianten** statt **öffentlicher** Felder.

**Bean-Konvention:** getX/setX/isX für boolean.

**Trade-off:** Boilerplate vs. **Records**/**Properties** je nach Sprache.`,

  'um-f20': `**Statische Member** (**class fields/methods**): gehören zur **Klasse**, nicht zur **Instanz** – ein **gemeinsamer** Speicherort bzw. **Utility** ohne **this**-Objekt.

**Java:** **static** – **kein** Zugriff auf nicht-statische Felder ohne Instanz.

**Vorsicht:** **Globaler Zustand** erschwert Tests – sparsam einsetzen.`,

  'um-f21': `**Override** (**Überschreiben**): Subklasse **ersetzt** Implementierung einer **geerbten** Instanzmethode mit **gleicher Signatur** (plus **Covariance**-Regeln je nach Sprache).

**Java:** **@Override** verhindert **Tippfehler**.

**Nicht** verwechseln mit **Overload** (andere Parameterliste).`,

  'um-f22': `**Overload** (**Überladung**): **gleicher Methodenname**, **andere Parameterliste** (Typ/Anzahl); **Rückgabetyp** allein reicht in Java **nicht**.

**Compile-time**-Auflösung (**static binding**).

**Override** dagegen: gleiche Signatur, **dynamisches** Binden.`,

  'um-f23': `**Komposition vs. Aggregation – Leben**: **Komposition**: Teil ist **stark** ans Ganze gebunden, oft **keine** eigenständige Lebensdauer im Modell. **Aggregation**: **lockerer**, Teil kann **unabhängig** existieren.

**UML:** **Gefüllte** vs. **hohle** Raute – in Code nicht immer 1:1, **Modell** ist **Absicht**.

**Domain-Driven:** Begriffe **präzise** wählen.`,

  'um-f24': `**Dependency** (**Abhängigkeit**): **gestrichelter Pfeil** mit **offener Pfeilspitze** (oft) – „**nutzt kurzfristig**“ (**Parameter**, **lokale Variable**, **Signatur**) – **schwächer** als Assoziation.

Assoziation = **dauerhaftere** strukturelle Verknüpfung.

**Zu viele** Dependencies → **hohe Kopplung**.`,

  'um-f25': `Stereotyp **«entity»** (Anleihe **DDD**/Robustheit): **Domänenobjekt** mit **Identität** und oft **Lebenszyklus** – typischerweise **persistent** oder **geschäftsrelevant**.

**Gegenspieler im MVC-Robustheitsdiagramm:** **boundary**, **control**.

**Prüfung:** **entity** ≠ nur „Datenbankzeile“ – **Fachobjekt**.`,

  'um-m01': `**Navigierbarkeit** an der Assoziation: **Pfeil** am Ende zeigt, von **welcher** Seite man die andere **direkt erreicht** (Referenz in Code). **Bidirektional** = beide Seiten navigierbar oder **ohne** Pfeil je nach Notation/Lehrbuch.

**Implementierung:** Ein Feld **Partner partner** in A → Navigation **A → B**.

**„Nur Vererbung“** ist **falsch** – das ist andere Beziehung.`,

  'um-m02': `**Sequenzdiagramm** zeigt **Nachrichtenfolge** über die **Zeit** – erste Wahl für **„wer ruft wen in welcher Reihenfolge?“**.

**Klassendiagramm** = Struktur; **ER** = Datenmodell; **Deployment** = **Knoten**.

**Merke:** Für **Interaktion** immer **Sequenz** (oder Kommunikation) denken.`,

  'um-m03': `**final class** in Java: **nicht mehr vererbbar** – verhindert **Subklassen** (**String** ist final).

**Nicht** gleichbedeutend mit **abstract** (nicht instanziierbar).

**Interfaces** werden **implementiert**, nicht mit **final class** gemischt gedacht.`,

  'um-m04': `**SOLID – S**: **Single Responsibility Principle** – eine Klasse sollte **einen** Grund zur **Änderung** haben (**eine** klar umrissene **Verantwortlichkeit**).

**Gegenbeispiel:** **God Class** mit UI, DB, Mail in einer Datei.

**Rest:** S-O-L-I-D jeweils **eigenes** Prinzip – auswendig **Buchstaben** + **Kernaussage**.`,

  'um-m05': `**SOLID – O**: **Open/Closed Principle** – **offen für Erweiterung**, **geschlossen für Änderung**: neues Verhalten durch **Hinzufügen** (z. B. neue Klasse/Strategy), nicht durch **Ändern** alter **if/else-Ketten**.

**Interfaces** und **Polymorphismus** unterstützen das.

**„Only One Class“** etc. sind **Distraktoren**.`,

  'um-m06': `**SOLID – L**: **Liskov Substitution Principle** – Subtypen müssen **ohne Überraschung** **Basistyp-Verträge** einhalten (**Verhalten** konsistent); sonst bricht **Polymorphismus**.

**Klassiker:** Rechteck/Square-Paradoxon wenn **falsche** Spezialisierung.

**Substitution** in **Tests** und **APIs** durchdenken.`,

  'um-m07': `**SOLID – I**: **Interface Segregation Principle** – viele **kleine**, **fokussierte** Interfaces statt **eines** „**Fat Interface**“, das Klienten **zwingt**, ungenutzte Methoden zu **kennen**/implementieren.

**Ziel:** **Minimale** Abhängigkeiten pro Klient.

**„Internet Security“** = Wortspiel – **falsch**.`,

  'um-m08': `**SOLID – D**: **Dependency Inversion Principle** – High-Level-Module sollen **nicht** von Low-Level-Details abhängen; **beide** von **Abstraktionen** (**Interfaces**).

**Praxis:** **Dependency Injection**, **Factories**.

**„Data Driven“** klingt plausibel, ist aber **nicht** das **D** in SOLID.`,

  'um-m09': `**Rauten**: **Komposition** = **gefüllte** Raute am Ganzen; **Aggregation** = **hohle** Raute – **Standardantwort** in Prüfungen.

**Vertauschung** = häufiger Fehler in Klausuren.

**Merke:** Beide sind **Assoziationen** mit **Teil-Ganzes**-Semantik, **unterschiedliche** Stärke.`,

  'um-m10': `**extend** im Use-Case-Diagramm: **optionales** Zusatzverhalten unter **Bedingung** – Basis-Use-Case **bleibt** sinnvoll **ohne** Erweiterung.

**Pfeil** von **Extension** zu **Base** (Notation je nach Tool beachten).

**Nicht** „immer Pflicht“ – das wäre eher **include**-artig oder fester Ablauf.`,

  'um-m11': `**include**: **gemeinsames Pflichtverhalten**, das **immer** (in jedem durchlaufenen Szenario) in den Basis-Use-Case **eingebunden** wird – **Faktorisierung** wiederholter Schritte.

**extend** = **optional** unter Bedingung.

**„Nur GUI“** – **Unsinn** als Definition.`,

  'um-m12': `**Decision Node** im Aktivitätsdiagramm: **Raute** mit **eingehenden** und **mehreren ausgehenden** Kanten mit **Bedingungen** in **eckigen Klammern** / Guards.

**Merge** kann ebenfalls Raute sein – Kontext **eingehende vs. ausgehende** Kanten.

**Kreis** = oft **Start/End** oder **Join**-Varianten je nach Profil – **Decision** = **Raute**.`,

  'um-m13': `**Fork** und **Join** (schwarze **Balken**): **Parallelität** – mehrere **Aktivitätsstränge** **gleichzeitig**, **Join** **synchronisiert** wieder.

**Nicht** Vererbung oder SQL – **Ablaufsteuerung**.

**Wichtig:** **Join** wartet, bis **alle** eingehenden Stränge fertig sind (AND-Semantik).`,

  'um-m14': `**Objektdiagramm**: **Snapshot** von **Instanzen** und **Links** zu einem **Zeitpunkt** – **konkrete** Werte, illustriert **Konfiguration**.

**Klassendiagramm** = **Schema**; Objektdiagramm = **Ausprägung**.

**Pakete/Hardware/SQL** – **falsche** Diagrammarten.`,

  'um-m15': `Bei **Komposition** ist der **Teil** typischerweise **stark** an das **Ganzes** gebunden – **Lebensdauer** und **Ownership** enger als bei **Aggregation**.

**„Teil unabhängig immer“** passt **nicht** zur Komposition.

**Modell** kann **stärker** sein als der reale Code – **Absprache** im Team nötig.`,

  'um-m16': `**Abstrakte Methode**: **Signatur ohne Implementierung** in **abstrakter Klasse** – erzwingt **Override** in **nicht-abstrakten** Subklassen.

**static**/**final** widersprechen typischerweise dem **Polymorphismus**-Zweck.

**„Mit Body“** = **konkrete** Methode – **falsch** für abstrakt.`,

  'um-m17': `**Java 8+ Interfaces**: **default-Methoden** mit **Implementierung** erlaubt, **static**-Methoden im Interface – **Evolution** von APIs ohne alle Implementierungen zu brechen.

**Konstanten** (**public static final**) waren schon **vorher** möglich.

**„Nur abstrakte Methoden immer“** ist **überholt**.`,

  'um-m18': `**Enum**: **feste Menge benannter Konstanten** – **typsicher**, oft **Singleton**-pro Wert, **unveränderlich**.

**Java:** **enum** kann **Felder** und **Methoden** haben.

**„Nur float“** – **absurd**; Enums sind **diskrete** Aufzählungen.`,

  'um-m19': `**Kopplung senken**: **Abstraktionen** (**Interfaces**), **Dependency Injection**, **Klare Grenzen** zwischen Schichten – weniger **direkte** Abhängigkeiten von **Konkreta**.

**„Alles in einer Klasse“** und **Copy-Paste** **erhöhen** Kopplung/Wartungslast.

**Ziel:** **Änderungen** propagieren **nicht** explosionsartig.`,

  'um-m20': `**Hohe Kohäsion**: Elemente einer Klasse/eines Moduls **gehören fachlich zusammen** – **ein** Thema, **klare** Verantwortlichkeit.

**Niedrige Kohäsion**: Methoden **ohne** inneren Zusammenhang in **einer** Klasse – **Code-Smell**.

**Viele Abhängigkeiten** beschreiben eher **Kopplung**, nicht Kohäsion.`,

  'um-m21': `**Deploymentdiagramm**: **Software-Artefakte** (Komponenten, ausführbare Dateien) auf **Hardware-/Knoten** (**Server**, **Client**, **Gerät**) mit **Kommunikationspfaden**.

**Nicht** für **Klassenstruktur** oder **SQL**.

**Cloud:** oft **Knoten** als **VM/Container** modelliert.`,

  'um-m22': `**Note** (**Kommentar**) in UML: **eingeknicktes** **Papier-Symbol** mit **Freitext** – **erklärend**, **kein** ausführbarer Teil des Modells.

**Geschweifte Klammer** = oft **Eigenschaftsstring** in manchen Profilen – **Standardfreitext** = **Note**.

**HTML/SQL** – **irrelevant**.`,

  'um-m23': `**«boundary»** (Robustheitsanalyse): **Schnittstelle** zwischen **System** und **Außenwelt** – UI, API-Gateway, **Screens** – **Eingabe/Ausgabe**.

**«entity»** = **Domänendaten** mit Identität; **«control»** = **Orchestrierung**.

**„Nur DB“** – **zu eng**.`,

  'um-m24': `**«control»**: **Steuerung** eines oder mehrerer **Use Cases** – **Koordination** zwischen **boundary** und **entity**, **kein** reiner UI-Code.

**MVC-Controller** ist **verwandt**; **„nur View“** ist **falsch**.

**Router** im Netzwerk-Sinn – **nicht** gemeint.`,

  'um-m25': `**Self-Call** im Sequenzdiagramm: Nachricht **von Lebenslinie zu sich selbst** (**aktivierungsbox** verschachtelt) – **private** Hilfsmethoden oder **interne** Schritte.

**Vererbung** und **Pakete** sind **andere** Konzepte.

**Lesen:** Hilft **feine** Aufteilung innerhalb eines Objekts zu zeigen.`,

  'um-m26': `**Combined Fragment** mit **loop** im Sequenzdiagramm: **Wiederholung** nach **Bedingung** oder **Anzahl** – **Iteration** über Sammlung o. ä.

**opt** = optional, **alt** = Alternativen.

**„Einmalig“** wäre **ohne** loop-Frame.`,

  'um-m27': `Im **Zustandsdiagramm** markiert **entry/** eine **Eintrittsaktion**, die **jedes Mal** beim **Betreten** des Zustands läuft – analog **exit/** beim Verlassen, **do/** während des Zustands.

**init/** ist **kein** Standard-Schlüsselwort in UML wie die drei.

**Reihenfolge:** **exit** alter Zustand → **Transition** → **entry** neuer Zustand.`,

  'um-m28': `**History-Pseudozustand** (**H**): **merkt** den **letzten** **Unterzustand** einer **Komposition**, damit bei **Wiedereintritt** nicht immer der **Default** genommen wird.

**Shallow** vs. **Deep** History je nach Notation.

**„Vergisst Zustand“** wäre **Gegenteil** – **falsche** Antwort.`,

  'um-m29': `**Assoziationsklasse**: **Klasse**, die **an eine Assoziation** „**angeheftet**“ ist – Attribute, die **zur Beziehung** gehören (**Rolle**, **Zeitraum**, **Bewertung**), **nicht** zu **einer** Seite allein.

**Notation:** gestrichelte Linie zur Assoziation oder **eingeklapptes** Klassensymbol auf der Linie.

**Vererbung/Enum** – **falsch** als Definition.`,

  'um-m30': `**Realisierung** (**implements**): **gestrichelter** Pfeil mit **hohlem Dreieck** (wie Vererbung, aber **gestrichelt**) von **Klasse** zu **Interface** – **Vertragserfüllung**.

**Durchgezogener** Pfeil mit Dreieck = **Vererbung** zwischen Klassen.

**Dependency** ist **schwächer** und **andere** Pfeilspitze – **nicht** Realisierung.`,
}
