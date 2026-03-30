/**
 * Tiefenblick – AP1 · Hardware (Schritt 2 / Roadmap)
 */
export const AP1_HARDWARE_MASTERCLASS = {
  'hw-f01': `Die **CPU** (Central Processing Unit) ist das **Rechenwerk**: Sie **holt** Befehle aus dem Speicher, **dekodiert** sie und **führt** sie aus – **ALU** für **arithmetisch-logische** Operationen, **Steuerwerk** für Ablauf.

In Prüfungen reicht oft **„führt Programme aus“** – besser: **Befehlszyklus** (Fetch–Decode–Execute) und **Register** erwähnen.

**Merke:** GPU ist parallel für Grafik optimiert; CPU ist der **Generalist** für die meiste Programmlogik.`,

  'hw-f02': `**RAM** (Random Access Memory) ist **flüchtig**: ohne Strom sind die Daten **weg** – deshalb **Arbeitsspeicher** für laufende Programme.

**ROM** (Read-Only Memory) bzw. **Firmware**-Speicher ist **nicht flüchtig** (oder nur im Sinne „Behält Daten ohne Strom“) – BIOS/UEFI, manche Boot-Loader-Ideen.

**Abgrenzung:** RAM = **schnell & beschreibbar** während des Betriebs; ROM/Firmware = **dauerhafte** Basissoftware/Konstanten.`,

  'hw-f03': `**Cache** ist ein **kleiner, extrem schneller** Speicher **zwischen CPU und RAM** – er hält **Kopien** von RAM-Inhalten, auf die **wahrscheinlich** bald wieder zugegriffen wird (Lokalität).

**Ebenen:** L1/L2/L3 – je näher an der CPU, desto **schneller** und **teurer** pro Bit.

**Prüfung:** Cache **reduziert** Wartezeit auf RAM; **Miss** bedeutet teurer Zugriff auf langsamere Ebene.`,

  'hw-f04': `**SSD** nutzt **Flash**-Speicherzellen – **keine** beweglichen Teile, sehr **kurze Zugriffszeiten**, geringe **Latenz**, ideal für OS und Apps.

**HDD** hat **rotierende** Platten und **Leseköpfe** – höhere **Kapazität** pro Euro möglich, aber **langsamer** bei vielen kleinen Zugriffen und **empfindlicher** gegen Erschütterung.

**Hybrid:** SSHD, NVMe über PCIe – für AP1 die **Kontrastierung mechanisch vs. Flash** beherrschen.`,

  'hw-f05': `**RAID 1** = **Spiegelung**: Mindestens **zwei** Laufwerke, **identische** Daten. Fällt **eine** Platte aus, bleibt die andere lesbar – **Ausfalltoleranz**, nicht automatisch mehr Platz.

**Nachteil:** Nutzbarer Speicher ≈ **Größe eines** Laufwerks (bei zwei gleichen Platten).

**IHK:** RAID 1 = **Redundanz**; nicht mit **Striping ohne Parität** verwechseln.`,

  'hw-f06': `**RAID 5** verteilt **Daten und Parität** über **mindestens drei** Platten (**Striping mit Parität**). Fällt **eine** Platte aus, kann das Array die Daten oft **rekonstruieren**.

**Kosten:** Schreiben ist aufwändiger (Parität berechnen); beim Rebuild **Belastung** auf die restlichen Platten.

**Abgrenzung:** RAID 0 = **keine** Redundanz; RAID 6 = **zwei** Paritätsblöcke (höhere Ausfallsicherheit).`,

  'hw-f07': `Das **Netzteil (PSU)** wandelt **Wechselspannung** aus der Steckdose in **gleichspannungen** (**12 V, 5 V, 3,3 V** …) um, die **Mainboard**, **Laufwerke** und **GPU** brauchen.

**Leistung** in **Watt** muss zu **Summe** der Verbraucher passen; **Effizienz** (z. B. 80 Plus) reduziert Abwärme und Stromkosten.

**Sicherheit:** Nie Gehäuse öffnen am **primären** HV-Teil – Gefahr **Lebensgefahr**.`,

  'hw-f08': `Das **Mainboard** ist die **Plattform**: **Sockel** für CPU, **Slots** für RAM, **PCIe** für GPU/NVMe-Adapter, **Chipset** für USB/SATA/Netzwerk, **BIOS/UEFI**-Flash.

Alle Komponenten **kommunizieren** über Busse und den Chipsatz – **kein** Mainboard = kein zusammenhängender PC.

**Prüfung:** Formfaktor (**ATX, µATX**), Kompatibilität **Sockel/RAM-Generation** nennen.`,

  'hw-f09': `**BIOS** (älter) bzw. **UEFI** (modern) ist **Firmware** beim **Kaltstart**: **POST** (Hardware-Check), Erkennung von RAM/CPU, **Boot-Reihenfolge**, Start des **Bootloaders** von Disk/USB.

UEFI bringt **GPT**, **Secure Boot**, oft **GUI** und größere Festplatten ohne Tricks.

**Merke:** Ohne funktionierendes BIOS/UEFI bootet das System **nicht** – auch wenn die SSD gesund ist.`,

  'hw-f10': `**TPM** (Trusted Platform Module) ist ein **kryptografischer Baustein** (Chip oder Firmware-TPM) für **Schlüssel**, **Messungen** (Messwerte der Plattform) und z. B. **BitLocker**, **Windows Hello**, **Secure Boot**-Ergänzungen.

Er soll **Schlüssel** schwer auslesbar machen und **Integrität** der Boot-Kette unterstützen.

**AP1:** TPM ≠ „nur Passwort“ – es geht um **Hardware-verankerte** Krypto.`,

  'hw-f11': `**Hotplug** = Gerät **während** des Betriebs **anschließen oder entfernen**, **ohne** Neustart – **wenn** Norm und OS das **erlauben** (USB, manche SATA mit Hot-Swap-Backplane, Thunderbolt mit Vorsicht).

**Gegenstück:** Manche interne SATA ohne Hot-Swap oder alte PS/2 – **nicht** einfach ziehen.

**Risiko:** Datenverlust ohne **„Hardware sicher entfernen“** bei USB-Stick mit Schreibcache.`,

  'hw-f12': `**USB-C** ist der **Steckerformfaktor** – **nicht** automatisch dieselbe **Geschwindigkeit** oder dieselben **Protokolle**. Über denselben Port können je nach Implementierung **USB 3.x**, **Thunderbolt**, **DisplayPort Alt Mode**, **Power Delivery** laufen.

**Merke:** „USB-C dran“ ≠ „schnellste SSD der Welt“ – es kommt auf **Controller** und **Kabel** an.

**Prüfung:** Einheit **Stecker** vs. **Protokoll** sauber trennen.`,

  'hw-f13': `**DisplayPort** und **HDMI** sind **digitale** Bildschnittstellen – **HDMI** dominiert **TV/AV**, **DisplayPort** oft **Büro-PC und Monitore** (hohe Refresh, MST teils).

Beide können **Audio** mitführen (HDMI typisch, DP je nach Gerät).

**Merke:** Versionen (**HDMI 2.x**, **DP 1.4/2.x**) bestimmen **Auflösung** und **Refresh** – nicht nur der Stecker.`,

  'hw-f14': `Eine **Docking Station** erweitert einen **Laptop** um **viele Ports** (Monitor, Netzwerk, USB, manchmal Strom) – oft **ein Kabel** (Thunderbolt/USB-C) statt sechs Einzelkabel.

**Nutzen:** Arbeitsplatz-**Wechsel** zwischen mobil und Schreibtisch.

**Achtung:** Dock und Laptop müssen **kompatibel** sein (Thunderbolt-Generation, Stromleistung).`,

  'hw-f15': `**KVM-Switch** (**K**eyboard, **V**ideo, **M**ouse) schaltet **eine** Tastatur, **einen** Monitor und **eine** Maus zwischen **mehreren Rechnern** um – typisch im **Serverraum** oder für **Zwei-PC-Arbeitsplätze**.

**Variante:** KVM **über IP** für **Fernwartung** wie „vor Ort“.

**Nicht verwechseln** mit einfachem **USB-Switch** ohne Video.`,

  'hw-f16': `**UPS** (Uninterruptible Power Supply) ist ein **Strompuffer**: Bei **Netzausfall** übernehmen **Akkus** kurzzeitig – Zeit für **sauberes Herunterfahren** oder bis zum **Generator**.

**Varianten:** **Offline/Line-Interactive/Online** – unterschiedliche **Schutzqualität** und **Umschaltzeit**.

**Merke:** UPS **ersetzt** keinen Blitzschutz allein – Kombination mit **Überspannungsschutz** sinnvoll.`,

  'hw-f17': `**Ergonomie** minimiert **Belastung** von Augen, Hals, Rücken, Handgelenk: **Monitoroberkante** etwa **Augenhöhe**, **Armlänge** Abstand, **Beleuchtung** ohne Blendung, **Pausen** und **Bewegung**.

**Arbeitsschutz** und **Produktivität** hängen direkt damit zusammen – auch Prüfungsthema **Gesundheit am Arbeitsplatz**.

**Merke:** Laptop dauerhaft **ohne** Erhöhung + externe Tastatur = häufige Fehlerquelle für **Nacken**.`,

  'hw-f18': `**Pixel** sind die **kleinsten Bildpunkte** auf dem Panel. **Auflösung** = **Breite × Höhe** in Pixel (z. B. **1920×1080**).

Mehr Pixel auf **gleicher** Fläche = **schärferes** Bild (**höhere PPI**), aber **kleinere** UI-Elemente ohne **Skalierung**.

**Merke:** **1080p** bezeichnet **Höhe** ca. 1080 Zeilen – nicht „1080 Megapixel“.`,

  'hw-f19': `**NFC** (Near Field Communication) arbeitet über **sehr kurze** Distanz (Zentimeter) – **Zahlung**, **Zutritt**, **Pairing** von Geräten.

Oft kombiniert mit **Smartphone** und **Terminal** – **passiv**e Tags möglich.

**Sicherheit:** Kurze Reichweite **reduziert** Abhören aus der Ferne, ersetzt aber **keine** App-Sicherheit.`,

  'hw-f20': `**Bluetooth** ist ein **Funkstandard** für **kurze Reichweite** und **geringen** Energiebedarf (**BLE** für IoT/Sensoren).

Typisch: **Headset**, **Maus**, **Tastatur**, **Wearables** – **Pairing** und **Profile** (Audio, HID).

**Störungen:** 2,4-GHz-Band geteilt mit **WLAN** – kann **Interferenz** geben.`,

  'hw-f21': `Ein **WLAN-Access-Point** ist die **Funk-Basisstation**: Clients **assoziieren** sich mit ihm; er **brückt** drahtlos ins **LAN** (oft über **Switch**/**Router**).

**Router** zu Hause = oft **AP + NAT + Firewall** in einem Gerät.

**Merke:** **Repeater/Mesh** erweitern Abdeckung – nicht mit **Client** verwechseln.`,

  'hw-f22': `Ein **Thin Client** hat **wenig** lokale Rechenleistung und **wenig** lokale Software – **Arbeitsumgebung** läuft auf **Server** oder **VDI** (**virtueller Desktop**).

**Vorteil:** zentrale **Wartung**, **Datenhaltung** im Rechenzentrum, **geringer** Strom am Schreibtisch.

**Nachteil:** **Netz** und **Server** sind **Single Point of Failure**.`,

  'hw-f23': `Ein **Barcode-Scanner** liest **Strichcodes** optisch und liefert die **Zeichenfolge** wie Tastatureingabe oder seriell an **Kasse**, **Lagerverwaltung**, **Produktion**.

**1D** (EAN) vs. **2D** (QR) – unterschiedliche **Scanner-Typen**.

**Merke:** Qualität von **Kontrast**, **Entfernung** und **Bewegungsunschärfe** abhängig.`,

  'hw-f24': `**Laserdrucker** nutzen **Toner** (Pulver) und **Elektrofotografie** – sehr **schnell** und **günstig** pro Seite bei **Text**, oft im **Büro**.

**Tintenstrahl** spritzt **Tintentröpfchen** – gut für **Fotos** und **Farbe**, Patronen können **teurer** pro Seite sein.

**Merke:** Toner ist **nicht** „nur schwarze Tinte“ – andere Technologie.`,

  'hw-f25': `Ein **Plotter** führt **Stifte** oder **Schneidemesser** über **große** Flächen – **CAD-Pläne**, **Poster**, **Folien**.

Unterschied zu **A4-Drucker**: **Breite** des Papier-/Materialvorschubs in **Meter** oder **Rollen**.

**3D-Druck** ist wieder eine **eigene** Gerätekategorie (additiv).`,

  'hw-m01': `**RAM** braucht **dauerhaft** Strom zum Halten der Zellen – **flüchtig**. **SSD**, **HDD** und **USB-Stick** behalten Daten **ohne** Betrieb (nicht-flüchtig im üblichen Sinne).

**Prüfung:** „Flüchtig“ fast immer = **RAM**.

**Merke:** Cache in CPU ist ebenfalls **flüchtig**.`,

  'hw-m02': `**PCIe** (**PCI Express**) ist der **Steckplatz-Bus** für **Grafikkarten**, **NVMe-Adapter**, **Netzwerkkarten**, viele **Erweiterungen** – **hohe Bandbreite**, **Lanes** (×1, ×4, ×16).

**RAM** steckt in **DIMM-Slots**, nicht in PCIe.

**Merke:** M.2 kann **PCIe** oder (älter) **SATA** nutzen – vom Mainboard abhängig.`,

  'hw-m03': `CPU erzeugt **Abwärme** – ohne Kühlung **Drosselung** oder **Schaden**. Üblich: **Kühlkörper** + **Lüfter** oder **All-in-One-Wasserkühlung**.

„Kühlschrank“ und „Korken“ sind **Scherz-Distraktoren**.

**Merke:** **Wärmeleitpaste** zwischen CPU und Kühler – Montage sauber ausführen.`,

  'hw-m04': `**M.2** ist ein **Formfaktor** (lange, flache **Modul-Bauform**) und oft Anschluss für **NVMe-SSDs** (über **PCIe**) – nicht Monitorgröße, kein RAM-Typ.

**Längen:** 2242, 2280 … **Millimeter**-Angabe.

**Achtung:** M.2-Steckplatz kann **nur SATA** sprechen – dann keine volle NVMe-Geschwindigkeit.`,

  'hw-m05': `**GHz** (Gigahertz) bei CPU = **Taktfrequenz** – **Schwingungen pro Sekunde** der **Taktquelle**; **höher** kann **schneller** bedeuten, aber **IPC**, **Kerne**, **Thermik** entscheiden mit.

**NICHT** RAM-Größe, HDD-RPM oder Monitor-Helligkeit.

**Merke:** **Boost**-Takte sind **kurzzeitig** möglich unter Kühlgrenze.`,

  'hw-m06': `**ECC-RAM** (**Error-Correcting Code**) kann **einfache** Bitfehler **erkennen** und **korrigieren** – wichtig für **Server** und **Zuverlässigkeit**.

Es ist **nicht** automatisch „schneller als DDR5“ – oft **gleiche** Generation, anderer **Zusatz**.

**Consumer-PCs** oft **ohne** ECC – günstiger, für Gaming ausreichend.`,

  'hw-m07': `**Hot-Swap** = Festplatte im **laufenden Betrieb** tauschen, wenn **Gehäuse** und **Controller** (**RAID**, **Backplane**) das unterstützen – typisch **Server**.

**Nicht** dasselbe wie beliebiges USB ohne Eject.

**Merke:** Immer **RAID-/Hersteller-Regeln** beachten, sonst **Array-Beschädigung**.`,

  'hw-m08': `**Touchpad** = **flächige** Eingabe, **Gesten**. **Trackpoint** = kleiner **Joystick** in der **Tastaturmitte** (ThinkPad-Stil), Daumen bleibt auf **Tasten**.

Beides **Eingabegeräte** für Mobilgeräte – kein Server-exklusiv.

**Merke:** Barrierefreiheit: manche nutzen **Trackpoint** präziser bei engen Räumen.`,

  'hw-m09': `**1080p** = **Full HD** ≈ **1920×1080** Pixel (**Breite × Höhe**). **1080×1920** wäre **Hochformat** mit vertauschten Zahlen.

**10 Mio Pixel** wäre eher **10-MP-Kamera**-Größenordnung.

**Merke:** **p** = **progressive** (alle Zeilen pro Bild) vs. **i** interlaced.`,

  'hw-m10': `**ANC** = **Active Noise Cancellation** – **Mikrofon** misst Umgebungsgeräusch, Gegensignal **reduziert** Lärm (**kopfhörerseitig** oder hybrid).

Headsets haben **trotzdem** oft ein **Mikrofon** – ANC bezieht sich auf **Hören**, nicht auf „ohne Mikrofon“.

**Merke:** ANC ist **nicht** gleich **gute Sprachqualität** – andere Mikrofon-Elektronik.`,

  'hw-m11': `**Thunderbolt** (über USB-C) kann **PCIe**, **DisplayPort** und **Strom** (**USB PD**) **bündeln** – ein Kabel zum **Dock** mit Monitor und Peripherie.

**Nicht** „nur Strom“ und ersetzt **kein** RAID allein.

**Merke:** **Zertifizierte** Kabel für hohe Geschwindigkeit nötig.`,

  'hw-m12': `**Throw Ratio** beim **Beamer** = Verhältnis **Abstand zur Leinwand** zu **Bildbreite** (vereinfacht). Kleineres Ratio = **kürzerer** Abstand für gleiche Breite (**Ultra-Short-Throw**).

**Nicht** RAM, CPU oder Lautstärke.

**Merke:** **Lux** und **ANSI-Lumen** beschreiben **Helligkeit** – andere Größe.`,

  'hw-m13': `**SoC** (**System on a Chip**) integriert **CPU**, **GPU**, oft **Modem**, **Speichercontroller**, **ISP** für Kamera – **alles auf einem Chip** für **Platz** und **Stromsparung** im **Smartphone**.

**Nicht** „nur Akku“ oder nur Kamera.

**Merke:** Desktop-CPU + separate GPU ist **kein** SoC im engen Sinn.`,

  'hw-m14': `**eSIM** = **eingebettete SIM** – **programmierbar** über **Carrier-Profile**, **kein** Steckplatz nötig (oder dual mit nano-SIM).

**Nicht** Papier-SIM und keine „E-Mail-SIM“.

**Merke:** **Reisen**: Profil **remote** umschalten – komfortabel, aber **Anbieter**-abhängig.`,

  'hw-m15': `**Extend** (erweitern) = **zweiter Monitor** vergrößert die **virtuelle Arbeitsfläche** – Fenster können **seitlich** verschoben werden.

**Duplizieren** = gleiches Bild auf beiden (**Präsentation**).

**Merke:** **Windows+P** / OS-Shortcuts zum schnellen Umschalten.`,

  'hw-m16': `**KVM over IP** erlaubt **Fernzugriff** auf **BIOS-Ebene** und **Video** wie **vor Ort** – wichtig für **Rechenzentren** und **Out-of-Band**-Wartung.

**Nicht** nur Drucken oder Audio im engeren Sinn.

**Merke:** **iDRAC**, **iLO** sind verwandte **Management**-Ideen.`,

  'hw-m17': `**EAN-13** = **13 Ziffern** für **Handelsartikel** in Europa (Strichcode) – **Präfix** Länder/Firma, **Prüfziffer** am Ende.

**Nicht** nur 2 Zeichen und kein QR-Ersatz.

**Merke:** **QR** kann **mehr Daten** und **URLs** – anderer Code-Typ.`,

  'hw-m18': `**FDM** (**Fused Deposition Modeling**) schichtet **geschmolzenes Filament** (Kunststoff) – häufigster **Heim-3D-Druck**.

**Nicht** „nur Metall“ – Metall ist **DMLS** o. Ä., andere Verfahren.

**Merke:** **SLA** nutzt **Harz** und **UV-Licht** – anderes Prinzip.`,

  'hw-m19': `**Stromstärke** wird in **Ampere (A)** gemessen. **Volt** = Spannung, **Ohm** = Widerstand, **Joule** = Energie.

**Formel:** **I** in Ampere in **Ohmschem Gesetz** U = R·I.

**Merke:** Netzteile nennen oft **12 V** und **Ampere** pro Schiene.`,

  'hw-m20': `**Elektrische Leistung** **P = U · I** (**Spannung × Stromstärke**) hat die Einheit **Watt (W)**.

**Volt** und **Ampere** sind **einzelne** Größen; **Farad** ist **Kapazität** (Kondensator).

**Merke:** **Kilowattstunde (kWh)** = Energie (**Leistung × Zeit**).`,

  'hw-m21': `**Erdung** leitet **Fehlerströme** sicher ab und stabilisiert **Bezugspotenzial** – **Schutz** vor **Berührungsspannung** an Gehäusern.

**Nicht** „nur Optik“ oder schnelleres WLAN.

**Merke:** **FI/RCD** und **Sicherungen** ergänzen sich – verschiedene **Schutzaufgaben**.`,

  'hw-m22': `**PoE** = **Power over Ethernet** – **Strom** wird mit **Daten** über dasselbe **Twisted-Pair-Kabel** zu **Access Points**, **Phones**, **Kameras** geleitet (**IEEE 802.3af/at/bt** je nach Leistung).

Die anderen Antworten sind **Wortspiele**.

**Merke:** **PoE-Switch** oder **Injector** nötig – nicht jeder Port liefert automatisch PoE.`,

  'hw-m23': `**RJ-45** ist der **gängige Stecker** für **Ethernet** über **Kupfer-Twisted-Pair** (oft **Cat5e/6/6A**).

**Nicht** Stromstecker, HDMI oder DP.

**Merke:** **RJ-11** ist schmaler – **Telefon**; nicht mit Ethernet verwechseln.`,

  'hw-m24': `**SFP** (Small Form-factor Pluggable) = **austauschbares Modul** für **Glasfaser** oder **Kupfer** an **Switch-/Router-Ports** – verschiedene **Reichweiten** und **Geschwindigkeiten**.

**Nicht** Foto-Speicher oder CPU-Kühler.

**Merke:** **SFP+** für **10 Gbit/s** – Generation beachten.`,

  'hw-m25': `**PDU** (**Power Distribution Unit**) im **Rack** = **Stromverteilung** mit mehreren **Ausgängen**, teils **geschaltet** oder **fernüberwacht**.

**Nicht** „Personal Display Unit“ oder Drucker.

**Merke:** **USV** davor/dahinter – saubere **Energiekette** planen.`,

  'hw-m26': `**KVM** = **Keyboard, Video, Mouse** – **Umschaltung** zwischen Rechnern mit **einem** Satz Peripherie.

Die anderen Akronyme sind **Unsinn**.

**Merke:** KVM **Switch** vs. **Software**-Remote Desktop – unterschiedliche **Ebenen**.`,

  'hw-m27': `**Lüfterkurve** im BIOS/UEFI legt **Drehzahl** (oder **PWM**) abhängig von **Temperatur** – **leise** im Leerlauf, **mehr Luft** unter Last.

**Nicht** WLAN-Kanal oder Musik-Lautstärke.

**Merke:** Aggressive **Silent**-Kurven können **Thermal Throttling** begünstigen.`,

  'hw-m28': `**NVMe** spricht **PCIe** (und Protokoll **NVMe** über PCIe) – **sehr hohe** Bandbreite und niedrige Latenz gegenüber **AHCI/SATA**.

**SATA 1.0**, **COM** und **Parallelport** sind **falsch** für typisches NVMe.

**Merke:** M.2-SSD **kann** SATA sein – dann **kein** NVMe-Protokoll.`,

  'hw-m29': `**Dual-Channel** (Mainboard-abhängig): **Zwei RAM-Module** in den **vorgesehenen** Slots → **paralleler** Speicherzugriff, **mehr Bandbreite** als einzelnes Modul (bei gleicher Gesamtkapazität oft **spürbar**).

**Nicht** zwei Netzteile oder zwei BIOS.

**Merke:** **Symmetrie** (Paare gleicher Größe) oft empfohlen – Handbuch lesen.`,

  'hw-m30': `**POST** = **Power-On Self-Test** – **Selbsttest** der Hardware **beim Einschalten**, bevor das OS lädt (**RAM**, **CPU**, manchmal **Grafik**).

**Nicht** „Power-Off“ (ausgeschaltet macht keinen Sinn).

**Merke:** **Piep-Codes** / **LEDs** bei Fehler – Diagnose **ohne** Bildschirm.`,
}
