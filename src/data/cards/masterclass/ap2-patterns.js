/**
 * Tiefenblick – AP2 · Entwurfsmuster (Roadmap Schritt 8)
 * GoF + gängige Architektur-/Enterprise-Patterns
 */

export const AP2_PATTERNS_MASTERCLASS = {
  'pt-f01': `**Singleton**: stellt sicher, dass von einer Klasse **höchstens eine Instanz** existiert und bietet einen **globalen** Zugriffspunkt (**getInstance**).

**Einsatz:** Logger, Konfiguration – sparsam; in **multithreaded** Umgebungen **Synchronisation** nötig.

**Kritik:** **Testbarkeit** leidet, **versteckte** Abhängigkeiten, **globale** Zustände – oft **DI** bevorzugt.`,

  'pt-f02': `**Factory Method**: Basisklasse definiert **Erzeugungs-Hook** (**factoryMethod**), **Subklassen** **entscheiden**, welche **konkrete Produktklasse** instanziiert wird – **Entkopplung** Client ↔ konkrete Produkttypen.

**Vorteil:** **Open/Closed** – neue Produktfamilien über neue Subklassen.

**Abgrenzung:** **Simple Factory** (eine Methode mit if/switch) ist **kein** GoF-Muster, aber Alltag.`,

  'pt-f03': `**Abstract Factory**: erzeugt **Familien zusammengehöriger** Objekte (**Button** + **Scrollbar** für **Windows** vs **Mac**) **ohne** konkrete Klassen zu nennen.

**Nutzen:** **konsistente** UI-Themes oder **DB**-Dialect-Objekte.

**Kosten:** viele **Interfaces** und Fabrikklassen – **Overkill** für kleine Projekte.`,

  'pt-f04': `**Builder**: konstruiert ein **komplexes Objekt Schritt für Schritt** (**fluent API**), **optional** mit **Director**, der die Reihenfolge vorgibt.

**Klassiker:** **StringBuilder**, HTTP-Client-Builder, Testdaten-Builder.

**Vorteil:** **Lesbarkeit**, **Defaultwerte**, **Unveränderlichkeit** des Endprodukts (**immutable**).`,

  'pt-f05': `**Prototype**: **Klonen** (**clone**/Copy-Konstruktor) statt **teurer** Neuerzeugung – nützlich wenn Initialisierung **schwer** oder **konfigurationslastig** ist.

**Java:** **clone()** vorsichtig (**deep vs shallow copy**).

**Abgrenzung:** **Factory** erzeugt **neu**; Prototype **kopiert** Vorlage.`,

  'pt-f06': `**Adapter**: macht **inkompatible Schnittstellen** zusammenarbeiten (**Wrapper**) – **bestehende** Klasse nutzen, ohne sie zu ändern (**Legacy**, **Third-Party**).

**Klassenadapter** (Vererbung) vs **Objektadapter** (Delegation) je nach Sprache.

**Nicht** dasselbe wie **Facade** (Vereinfachung) oder **Decorator** (Erweiterung).`,

  'pt-f07': `**Bridge**: **trennt Abstraktion** (was der Client sieht) von **Implementierung** (Plattform/Detail), beide **unabhängig erweiterbar** – **zwei Hierarchien** statt **Explosion** kombinierter Unterklassen.

**Beispiel:** UI-API **getrennt** von **Rendering-Backend**.

**Planung:** **Entwurfszeit**-Entkopplung – im Gegensatz zum **nachträglichen** Adapter.`,

  'pt-f08': `**Composite**: **Baumstrukturen** (Menüs, Grafiken, Organisation) – **Leaf** und **Composite** implementieren **gemeinsames** Interface (**Component**), Client behandelt **Einzel** und **Gruppe** **einheitlich**.

**Operationen:** **add/remove** oft nur sinnvoll am Composite.

**Transparenz vs. Sicherheit** im API-Design abwägen.`,

  'pt-f09': `**Decorator**: **hüllt** ein Objekt **dynamisch** ein und **fügt** Verhalten **vor/nach** Delegation hinzu – **Alternative** zu **tiefer** Vererbungshierarchie (**Zwiebel** aus Decorators).

**Java:** **InputStream**-Wrapper, **javax.servlet.Filter**.

**Interfaces** müssen **dekorationstransparent** sein (**Stack** von Decorators).`,

  'pt-f10': `**Facade**: **eine** **einfache** Klasse vor **komplexem** Subsystem – **weniger** Methoden, **typische** Use Cases **orchestriert**.

**Ziel:** **Kopplung** des Clients **reduzieren**, nicht jedes Subsystem-Detail exponieren.

**Unterschied Adapter:** Facade **designet** Vereinfachung; Adapter **gleicht** Schnittstellen an.`,

  'pt-f11': `**Flyweight**: **teilt** **feingranulare** **immutable** Zustände (**intrinsic**) zwischen vielen Objekten; **extrinsic** Kontext extern – **Speicher** bei **vielen** ähnlichen Objekten (Text-Glyphen, Spieltiles).

**Factory** verwaltet **Pool** der Flyweights.

**Voraussetzung:** **Hashing**/Lookup – **Komplexität** gegen **RAM** tauschen.`,

  'pt-f12': `**Proxy**: **Stellvertreter** mit **gleicher** Schnittstelle – **kontrolliert** Zugriff: **lazy loading**, **Rechte**, **Logging**, **Remote** (RPC-Stub).

**Virtual Proxy** lädt teure Ressource **erst bei Bedarf**.

**Unterschied Decorator:** Proxy **kontrolliert** Zugriff; Decorator **erweitert** Verhalten – in der Praxis **Grenzen** fließend.`,

  'pt-f13': `**Chain of Responsibility**: Anfrage läuft eine **Kette** von **Handlern**, bis **einer** verarbeitet oder **weiterreicht** – **Entkopplung** Absender ↔ Empfänger.

**Beispiele:** **Servlet Filter**, **Middleware** in Web-Frameworks, **Exception**-Handler-Ketten.

**Reihenfolge** und **Fallback** klar definieren.`,

  'pt-f14': `**Command**: kapselt **Anfrage** als **Objekt** (**execute**) – **Undo/Redo**, **Makros**, **Queue**, **Logging** von Aktionen (**Transactional**).

**Invoker** triggert, **Receiver** führt aus.

**GUI:** Menüpunkt und Shortcuts **teilen** dasselbe Command-Objekt.`,

  'pt-f15': `**Iterator**: **sequenzieller** Zugriff auf Elemente einer **Aggregation** **ohne** deren **innere Struktur** zu exponieren (**hasNext**, **next**).

**Java:** **Iterable**/**Iterator**, **for-each** syntaktischer Zucker.

**Fail-fast** vs **fail-safe** Iteratoren bei **Concurrent Modification** beachten.`,

  'pt-f16': `**Mediator**: Objekte kommunizieren **nicht** **direkt** **N×N**, sondern über **Mediator** (**Chatroom**, **DialogController**) – **lose Kopplung**, zentrale **Koordinationslogik**.

**Gefahr:** Mediator wird **God Object** – **fachlich** begrenzen.

**MVC-Controller** hat **Mediator**-Züge.`,

  'pt-f17': `**Memento**: **Snapshot** des **internen Zustands** ohne **Kapselung** zu brechen (**Caretaker** speichert opaque Memento, **Originator** stellt wieder her).

**Undo** in Editoren, **Rollback** in Spielen.

**Speicher**-Kosten bei **großen** Zuständen managen.`,

  'pt-f18': `**Observer** (**Publish/Subscribe**): **Subject** hält Liste **Observer**, bei **Änderung** **notify**/**update** – **lose** Kopplung **Model → View**.

**Java:** **PropertyChangeListener**, **Reactive** Streams verwandt.

**Leaks** vermeiden: Observer **abmelden**; **Reihenfolge** der Benachrichtigung dokumentieren.`,

  'pt-f19': `**State**: Objekt **delegiert** Verhalten an **State**-Objekt; bei **Übergängen** wechselt es den **konkreten** State – **vermeidet** **große** switch/if über **Enum**-Zustände.

**Zustandsdiagramm** mappt oft 1:1 auf State-Klassen.

**Unterschied Strategy:** State **wechselt** intern oft; Strategy wird **von außen** „eingesteckt“.`,

  'pt-f20': `**Strategy**: **Familie austauschbarer Algorithmen** (**kapseln**), **Context** delegiert – **Laufzeit**-Wahl (Sortierung, Rabatt, Versand).

**ersetzt** Vererbung mit **Komposition**.

**Mit Lambda/Functional Interfaces** in modernen Sprachen oft **kompakter**.`,

  'pt-f21': `**Template Method**: **Basisklasse** definiert **Algorithmus-Gerüst** (**final** Template), **Unterklassen** **überschreiben** **Primitivoperationen** (**Hooks**).

**Hollywood Principle**: „**Don’t call us, we’ll call you**“.

**Frameworks** nutzen das massiv (**JUnit** **setUp**/**tearDown** historisch).`,

  'pt-f22': `**Visitor**: **Operationen** auf **Elementstruktur** **auslagern** – neues **Verhalten** ohne **Elementklassen** zu ändern (**visit**/ **accept**-Doppeldispatch).

**Nachteil:** neue **Elementtyp**-Klasse → **alle** Visitor **anfassen**.

**Compiler**/AST-Traversals klassischer Einsatz.`,

  'pt-f23': `**Dependency Injection**: Abhängigkeiten werden **von außen** **übergeben** (**Constructor**, **Setter**, **Interface**) statt **new** im Inneren – **testbar**, **flexibel**, **explizite** Graphen.

**Frameworks:** **Spring**, **Guice**, **CDI**.

**Gegenspieler:** **Service Locator** (versteckte **Hol**-Abhängigkeit).`,

  'pt-f24': `**Repository**: **kapselt** **Datenzugriff** hinter **domänennaher** API (**findById**, **save**) – **Domain** bleibt **von** SQL/ORM-Details **frei**.

**Oft** über **Interfaces** + **Implementierung** mit **JPA**/JDBC.

**Unterschied DAO:** Repository betont **Sammlungs**-Mentalität und **Aggregate**.`,

  'pt-f25': `**Unit of Work**: **trackt** alle **Änderungen** an Entities in einer **Arbeitseinheit** und **schreibt** sie **koordiniert** (**ein** Commit) – **Konsistenz**, **weniger** Roundtrips.

**ORMs** (**EntityManager**, **DbContext**) implementieren das **implizit**.

**Transaktionsgrenzen** klar **ziehen**.`,

  'pt-m01': `**Gang of Four** (**Gamma, Helm, Johnson, Vissides**): **23** klassische Muster in **Erzeugungs**-, **Struktur**- und **Verhaltens**-Muster unterteilt.

**Kein** starres Gesetz – **Katalog** zum **Vokabular**.

**Moderne** Sprachen/FP **ersetzen** manche Muster durch **einfachere** Mittel.`,

  'pt-m02': `**Singleton-Nachteile**: **globaler** Zustand, **versteckte** Abhängigkeiten, **schwer** zu **mocken** in Tests, **Multithreading**-Fallstricke.

**Dependency Injection** mit **einziger** registrierter Instanz ist oft **besser**.

**„Immer gut testbar“** – **falsch** für klassisches Singleton.`,

  'pt-m03': `**Factory Method** (GoF) nutzt **Vererbung**: Subklasse **überschreibt** Erzeugung; **Abstract Factory** erzeugt **Familien**.

**Einfache statische Factory** ist **idiom**, **kein** eigenes GoF-Muster.

**„Nur C++/DB“** – **Unsinn**.`,

  'pt-m04': `**Adapter** **wandelt** eine **fremde** Schnittstelle in die **erwartete** (**nach außen** anders); **Decorator** **behält** Schnittstelle und **fügt** **Verhalten** **transparent** hinzu.

**Intent** unterscheidet – **Struktur** kann ähnlich aussehen.

**Nur Namen** – **falsch**; Bedeutung **entscheidend**.`,

  'pt-m05': `**Proxy** **kontrolliert** Zugriff (**Lazy**, **Security**, **Remote**); **Decorator** **erweitert** Funktionalität **in Schichten**.

Beide **wrappen**, **Motivation** differiert.

**„Immer gleich“** – **zu kurz** gegriffen für Prüfungsniveau.`,

  'pt-m06': `**Facade** **vereinfacht** und **bündelt** ein **Subsystem** für **einen** typischen Client; **Adapter** **übersetzt** zwischen **zwei** vorhandenen Schnittstellen.

**Facade** kann **mehrere** Klassen **orchestrieren**.

**REST/SQL** als Distraktoren.`,

  'pt-m07': `**Observer**: bei **Zustandsänderung** ruft **Subject** **notify** und iteriert **alle** registrierten **Observer** (**push**) oder Observer **pullt** (**pull**).

**Ohne Observer** kein **Broadcast**.

**static** ist **kein** Musterbestandteil.`,

  'pt-m08': `**Strategy**: Client/Context **wählt** **Algorithmus-Objekt** – Fokus **Austauschbarkeit**. **State**: Objekt **wechselt** selbst **Zustandsklasse** bei **Ereignissen** – Fokus **Transitions**.

**Gleich** sind sie **nicht**; UML kann **ähnlich** wirken.`,

  'pt-m09': `**Command** speichert **alle Daten** für **execute** und oft **undo** (**inverse Operation** oder **Memento**) – **Makro-Recording**, **Undo-Stack**.

**unmöglich** – **falsch**; genau dafür ist Command da.

**Singleton**/**Adapter** – **falscher** Kontext.`,

  'pt-m10': `**Template Method**: **Hooks** sind **optionale** überschreibbare **Schritte** (**doHook**), **Primitive Operations** **müssen** Subklassen **spezifizieren** – **Framework** ruft **in definierter** Reihenfolge.

**private** Hooks sind in manchen Sprachen **sinnlos** – oft **protected**.

**final** auf **Template** verhindert **Überschreiben** des Gerüsts.`,

  'pt-m11': `**God Object** (**Anti-Pattern**): **eine** Klasse **weiß und tut zu viel** – **UI**, **DB**, **Business** vermischt, **untestbar**, **unmaintainbar**.

**Refactoring:** **SRP**, **Aufteilen** in **Services**/**Module**.

**„Kleine Klasse“** – **Gegenteil**.`,

  'pt-m12': `**Spaghetti Code**: **verworrene** Kontrollflüsse und **Abhängigkeiten** ohne **Struktur** – **goto**-artige Sprünge, **keine** klaren **Schichten**.

**Gegenmittel:** **Modularisierung**, **Patterns** **sparsam** **richtig** einsetzen.

**„Design Pattern“** als Antwort – **falsch**; Spaghetti ist **Negativbegriff**.`,

  'pt-m13': `**Null Object**: **Dummy-Implementierung** mit **„tu nichts“**-Semantik statt **null**-Checks überall – **NoOpLogger**, **NullIterator**.

**Vorteil:** **weniger** **NPE**/defensive if.

**Optional** ist **anderes** Mittel – **funktional** ähnliche Idee.`,

  'pt-m14': `**Object Pool**: **wiederverwendet** **teuer erzeugte** Objekte (**Threads**, **DB-Connections**, **Grafik-Objekte**) statt jedes Mal **neu** zu **allokieren**.

**Größe** begrenzen, **Aufwärmen**, **Health**-Checks.

**String/int** – **falsch** als typische Pool-Objekte in der Frage.`,

  'pt-m15': `**Lazy Initialization**: Ressource wird **erst bei erstem Zugriff** erzeugt – **schnellerer Start**, **spar** Ressourcen wenn **nie** gebraucht.

**Nachteil:** **erster** Zugriff **langsamer**; **Thread-Safety** bei Singleton/Lazy.

**„Sofort alles“** – **eager** initialization.`,

  'pt-m16': `**Double-Checked Locking**: **Optimierung** für **lazy** **thread-safe** Singleton – **volatile** (Java) nötig, sonst **halbinitialisierte** Sichtbarkeit (**JMM**).

**Heute** oft **Initialization-on-demand holder** oder **DI** statt DCL.

**„Nur SQL/GUI“** – **falsch**; es geht um **Concurrency**.`,

  'pt-m17': `**Service Locator**: **globaler** **Registry**-Aufruf (**locate(IService)**) – **versteckte** Abhängigkeit, **schlechter** für **Tests** als **Constructor Injection**.

**Explizite** Parameterliste bei **DI** macht Abhängigkeiten **sichtbar**.

**„Gleich“** – **falsch**; unterschiedliche **Kontrolle** über Abhängigkeiten.`,

  'pt-m18': `**CQRS** (**Command Query Responsibility Segregation**): **trennt** **schreibende** Modelle/Stores von **lesenden** (**Queries**) – **skalierbar**, **unterschiedliche** Schemas möglich.

**Nicht** jedes CRUD braucht CQRS – **Komplexität**.

**Event Sourcing** oft **Kombination**, **nicht** Pflicht.`,

  'pt-m19': `**Event Sourcing**: **Wahrheit** ist der **Strom von Events**, **aktueller Zustand** durch **Replay**/**Projektion** – **Audit**, **Zeitreise**, **Debugging**.

**Snapshots** gegen **lange** Replay-Ketten.

**„Nur aktueller Zustand“** – **klassisches** CRUD, **nicht** Event Sourcing.`,

  'pt-m20': `**MVVM** (**Model – View – ViewModel**): **View** **databindet** an **ViewModel** (**Commands**, **observable** Properties), **Model** ist **Fachlogik/Daten** – stark in **WPF**, **Android** (**Jetpack**).

**ViewModel** **enthält keine** View-Widgets.

**„Nur DB“** – **falsch**; UI-Architektur.`,

  'pt-m21': `**MVC**: **Model** (Daten/Logik), **View** (Darstellung), **Controller** (Eingaben, Koordination) – **klassische** **UI**- und **Web**-Trennung (**Front Controller** + Templates).

**Varianten:** **MVP**, **MVVM** – **Feinheiten** bei **Wer** wie **bindet**.

**Index 0** in der Karte = **Model View Controller Trennung**.`,

  'pt-m22': `**Front Controller**: **ein** zentraler **Einstieg** (**DispatcherServlet**, **index.php** Router) **routet** zu **Commands**/Controllers – **gemeinsame** **Cross-Cutting** (Auth, Logging).

**Gegenteil:** **jede** Seite **eigene** **physische** Datei ohne Router.

**„Nur API/DB“** – zu **eng**.`,

  'pt-m23': `**DAO** (**Data Access Object**): **Schicht** für **CRUD** auf **Persistenz** (**JDBC**, Datei) – **SQL** isoliert von **Business**.

**Repository** ist **verwandt**, **DDD**-Repository **höher** im **Domänendenken**.

**„Nur UI“** – **falsch**; Persistenz-Fokus.`,

  'pt-m24': `**DTO** (**Data Transfer Object**): **schlanke** **Datencontainer** für **Grenzen** (API-Schicht, **Remote** Calls) – **keine** **Fachlogik**, oft **serialisierbar**.

**Nicht** jede **Entity** 1:1 nach außen geben (**Kapselung**, **Overfetching** vermeiden).

**„Domain Entity immer“** – **falsch** für DTO-Zweck.`,

  'pt-m25': `**Anti-Corruption Layer** (**DDD**): **Übersetzung**/**Adapter** zwischen **Bounded Contexts** oder **Legacy** – **verhindert**, dass **fremdes** Modell **dein** Domänenmodell **„infiziert“**.

**Explizite** Mapper, **klare** **Grenzen**.

**„Legacy direkt mischen“** – **Gegenteil** des Patterns.`,

  'pt-m26': `**Specification**: **Geschäftsregel** als **kombinierbares** **Prädikat** (**AND/OR/NOT**) – **wiederverwendbar** in **Repository**-Queries und **Domänenlogik**.

**Verhindert** **duplizierte** if-Ketten.

**„Nur SQL“** – **falsch**; **Domänen**-Konzept.`,

  'pt-m27': `**Decorator** ist **stapelbar** (**mehrfach** hüllen) – jeder Layer **fügt** etwas hinzu (**Zwiebel**).

**Reihenfolge** kann **relevant** sein.

**„Unmöglich“** – **falsch**; genau **Stärke** des Decorators.`,

  'pt-m28': `**Bridge** wird **geplant**, um **Abstraktion** und **Implementierung** **unabhängig** zu variieren; **Adapter** wird oft **nachträglich** gebraucht, um **Bestand** anzupassen.

**Zeitpunkt** und **Intent** unterscheiden die Muster.

**„Nur Name“** – **zu dünn**; **Planung vs. Integration** ist der Punkt.`,

  'pt-m29': `**Java Collections** implementieren **Iterable** – **for-each** und **iterator()** sind **Alltag** (**Iterator-Pattern**).

**Map** **entrySet**/**keySet** iterierbar; **Set** ebenso.

**„Unüblich“** – **falsch**; **häufig**.`,

  'pt-m30': `**Visitor-Nachteil**: **Open/Closed** für **neue Operationen** gut (**neuer Visitor**), aber **neuer Elementtyp** → **alle** **Visitor**-Interfaces/Klassen **anpassen** (**instabil** gegen Typ-Erweiterung).

**Trade-off** bewusst wählen.

**„Keine Nachteile“** – **falsch**.`,
}
