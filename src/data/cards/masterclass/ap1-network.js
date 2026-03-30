/**
 * Tiefenblick – AP1 · Netzwerk (Schritt 3 / Roadmap)
 * Subnet-Karten: masterclassForSubnet(ip, prefix, task, expectedAnswer)
 */

const TASK_DE = {
  network: 'die **Netzwerkadresse** (Netz-ID)',
  broadcast: 'die **Broadcast-Adresse**',
  first_host: 'die **erste nutzbare Host-Adresse**',
  last_host: 'die **letzte nutzbare Host-Adresse**',
  num_hosts: 'die **Anzahl nutzbarer Hosts** (klassisch ohne Netz- und Broadcast-Adresse)',
}

/**
 * @param {string} ip
 * @param {number} prefix
 * @param {string} task
 * @param {string} expectedAnswer
 */
export function masterclassForSubnet(ip, prefix, task, expectedAnswer) {
  const p = Number(prefix)
  const h = Math.max(0, 32 - p)
  const td = TASK_DE[task] || `**${task}**`
  const ans = String(expectedAnswer)

  let extra = ''
  if (task === 'num_hosts') {
    extra = `\n\n**Formel-Idee:** Bei „klassischen“ Subnetzen mit Netz- und Broadcast oft **2^${h} − 2** nutzbare Hosts – **Ausnahmen** bei /31-/32-P2P, die in dieser Bank selten abgefragt werden. **Prüfen:** Passt **${ans}** zu deiner Rechnung?`
  } else if (task === 'network') {
    extra = `\n\n**Netz-ID:** Alle Bits im **Host-Teil** auf **0** – die Adresse bezeichnet das **Subnetz selbst**, keinen einzelnen Rechner.`
  } else if (task === 'broadcast') {
    extra = `\n\n**Broadcast:** Host-Bits auf **1** – **alle** Hosts im Subnetz empfangen Ethernet-Broadcasts auf Layer 2 im selben VLAN.`
  } else if (task === 'first_host' || task === 'last_host') {
    extra = `\n\n**Host-Bereich:** Erster nutzbarer Host = meist **Netz-ID + 1**, letzter = **Broadcast − 1** (klassisches IPv4-Modell).`
  }

  const intro = `**Aufgabe:** **${ip}/${p}** – gesucht ist ${td}.

**Einordnung:** **${p}** Netzbits → **${h}** Hostbits. Die **Maske** legt die Grenze zwischen „gehört zum Netz“ und „ist Host-Teil“ fest – im Prüfungsalltag oft **Oktett für Oktett** oder **binär** durchrechnen.

**Tipp vor dem Aufklappen:** Rechne **ohne** auf die Musterlösung zu schauen – erst dann die Details prüfen.`

  const solution = `**Musterlösung dieser Karte:** **${ans}**${extra}

**Prüfungstipp:** Einmal **rückwärts** denken: Würde ein Host mit dieser Adresse noch ins gleiche Subnetz passen? **Stimmen** Netz-ID und Broadcast **konsistent**?`

  const denkweg =
    '**1)** Schreibe die betroffenen Oktette **binär** (oder nutze eine Tabelle), bis du die Grenze zwischen **Netz** und **Host** siehst.\n\n**2)** **Netz-ID:** Host-Bits auf **0** setzen (außer bei /31-/32-Sonderfällen, die in Grundlagenfragen selten sind).\n\n**3)** **Broadcast:** Host-Bits auf **1**.\n\n**4)** **Erster Host** = Netz-ID + 1, **letzter Host** = Broadcast − 1 (klassisch).\n\n**5)** **Anzahl Hosts** = 2^(Hostbits) − 2 bei „klassischem“ Subnetz (oder minus Sonderfälle je nach Aufgabenstellung).'

  /** Strukturiert: Lösungswert nur unter „Spoiler“, damit nichts vor der Eingabe verraten wird. */
  return {
    eyebrow: 'Tiefenblick',
    title: 'Subnetting – Schritt für Schritt',
    blocks: [
      {
        id: 'einordnung',
        title: 'Aufgabe & Einordnung',
        body: intro,
        defaultOpen: true,
      },
      {
        id: 'weg',
        title: 'Denkweg (ohne Zauberei)',
        body: denkweg,
        defaultOpen: false,
      },
      {
        id: 'muster',
        title: 'Musterlösung & Details',
        body: solution,
        spoiler: true,
        defaultOpen: false,
      },
    ],
    footnote: 'Subnetting in der IHK: **Routine** schlägt Geschwindigkeit – saubere Struktur auf dem Papier spart Punkte.',
  }
}

export const AP1_NETWORK_MASTERCLASS = {
  'net-f01': `**HTTP** (Hypertext Transfer Protocol) ist ein **Anwendungsprotokoll** – in der **OSI-Referenz** landet es in **Schicht 7** (**Anwendung**), zusammen mit DNS, SMTP, FTP …

**Merke:** **TLS** (HTTPS) schützt die **Transport**-Ebene (kryptografisch), ändert aber nicht, dass HTTP inhaltlich **Anwendung** bleibt.

**Stolperfalle:** „HTTP sitzt in Schicht 4“ – falsch; **TCP** ist **Transport (4)**.`,

  'net-f02': `**ARP** (**Address Resolution Protocol**) löst **IPv4 → MAC** in **derselben Broadcast-Domäne** (typisch **VLAN**): „Wer hat diese IP? Hier ist meine MAC.“

Ohne ARP kein **Ethernet-Frame** an den nächsten Hop im LAN – **Schicht 2** braucht die **Hardwareadresse**.

**Merke:** **NDP** ist das **IPv6-Pendant** – ARP gilt **primär IPv4**.`,

  'net-f03': `**NAT** (**Network Address Translation**) übersetzt **private** (**RFC1918**) Adressen in **eine oder wenige öffentliche** IPs am **Router** – spart **IPv4-Adressen** und versteckt interne Struktur.

**Nachteile:** bricht **End-to-End**-Modelle (Peer-to-Peer), braucht oft **Port-Forwarding** für Server.

**Prüfung:** NAT ≠ **Firewall**, wird aber häufig **kombiniert**.`,

  'net-f04': `Das **Default-Gateway** ist der **Router**, an den dein Host **alles schickt**, was **nicht** ins **eigene Subnetz** passt – **„Tor zur weiten Welt“**.

**Routing-Tabelle:** Zeile **0.0.0.0/0** oder „default“ zeigt darauf.

**Ohne Gateway:** nur **lokales** Subnetz erreichbar (plus evtl. direkte Routen).`,

  'net-f05': `**DHCP** vergibt **dynamisch** **IPv4/IPv6**, **Subnetzmaske**, **Default-Gateway**, **DNS-Server**, Lease-Zeit – **Plug & Play** im LAN.

**DORA** (Discover, Offer, Request, Ack) beschreibt den **IPv4-Ablauf** grob.

**Merke:** **Reservationen** und **Scopes** gehören zum **Admin-Alltag** – Prüfung: DHCP **reduziert** Konfigurationsfehler.`,

  'net-f06': `**DNS** wandelt **Namen** (**www…**) in **IP-Adressen** – **verteiltes**, hierarchisches System (**Root → TLD → autoritativ**).

**Resolver** fragt rekursiv; **Caching** beschleunigt.

**Records:** **A** (IPv4), **AAAA** (IPv6), **MX**, **CNAME**, **TXT** … – für AP1 **A/AAAA** sicher beherrschen.`,

  'net-f07': `**TCP** = **verbindungsorientiert**, **zuverlässig**, **geordnet**, **Flusskontrolle** – ideal für **Web**, **E-Mail**, **Dateitransfer**.

**UDP** = **verbindungslos**, **minimaler Overhead**, **keine** Garantie – ideal für **Echtzeit** (VoIP, Spiele, DNS oft).

**Merke:** „Schneller“ bei UDP bedeutet **nicht** „besser“ – nur **anderes** Einsatzprofil.`,

  'net-f08': `Ein **Switch (L2)** entscheidet anhand von **MAC-Adressen** in **Ethernet-Frames**, **welcher Port** bekommt den Frame – **kein** IP-Routing.

**MAC-Tabelle** wird durch **Lernen** der Quell-MACs aufgebaut.

**Hub** dagegen **repeated** alles – **Kollisionen**; heute praktisch **tot**.`,

  'net-f09': `Ein **Router (L3)** verbindet **IP-Subnetze**, schaut auf **Ziel-IP**, **Routing-Tabelle**, **dekrementiert TTL**, oft **NAT** am Internet-Ausgang.

**Default-Gateway** des Hosts = meist **Router-Interface** im LAN.

**Merke:** **L3-Switch** kann **beides** – Routing + schnelles Switching.`,

  'net-f10': `**VLAN** segmentiert **Broadcast-Domänen** **logisch** auf **einem** physischen Switch – bessere **Sicherheit**, **Organisation**, **Skalierung**.

**802.1Q-Tag** im Ethernet-Frame trägt die **VLAN-ID** (**Trunk** zwischen Switches).

**Prüfung:** VLAN ≠ **Subnetz** zwingend 1:1 – aber **üblich** pro VLAN **ein** IP-Subnetz.`,

  'net-f11': `**STP** (**Spanning Tree**) verhindert **Schleifen** bei **redundanten** Switch-Verbindungen – ein Pfad wird **logisch deaktiviert**, bleibt aber als **Backup**.

Ohne STP: **Broadcast-Stürme** und **MAC-Instabilität**.

**Varianten:** RSTP, MST – für AP1: **Zweck** und **Root-Bridge**-Idee reichen oft.`,

  'net-f12': `**CIDR** (**/xx**-Notation) ersetzt **starre Klassen** (A/B/C) – **flexible** Subnetzgrößen, **Aggregation** in der **Routing-Tabelle** (**Supernetting**).

**/24** = 24 Netzbits, **8** Hostbits im „klassischen“ IPv4-Bild bei vollständigem letzten Oktett.

**Merke:** **VLSM** = variable Subnetzmasken innerhalb eines zugewiesenen Blocks.`,

  'net-f13': `**MTU** (**Maximum Transmission Unit**) = größte **Nutzlast** pro **Frame/Paket** auf dem **Link**, **ohne** dass **fragmentiert** werden muss (je nach Schicht genauer definiert).

Typisch **1500 Byte** Ethernet **Payload** – **Jumbo Frames** in DCs größer.

**Path MTU Discovery** findet den **engsten** Engpass auf dem Weg.`,

  'net-f14': `**ICMP** begleitet **IP** (**Schicht 3**-Hilfsprotokoll): **ping** (Echo), **unreachable**, **Time Exceeded** für **Traceroute**, **Redirect** …

**Kein** Transport für Anwendungsdaten wie TCP – eher **Steuerung/Diagnose**.

**Merke:** ICMP wird oft durch **Firewalls** gefiltert – dann schlägt ping fehl, obwohl TCP 443 geht.`,

  'net-m01': `**HTTPS** = HTTP über **TLS** – Standardport **443**. Port **80** ist **HTTP** (klartext, außer HSTS-Redirect-Ketten).

**21** = **FTP**, **25** = **SMTP** – klassische Zuordnungen in Grundlagenfragen.

**Merke:** Ports sind **Konvention** – Server kann anders konfiguriert sein.`,

  'net-m02': `**SSH** (**Secure Shell**) nutzt standardmäßig Port **22** für **verschlüsselte** Remote-Shell und oft **SFTP**-Tunnel.

**23** = **Telnet** (unsicher), **3389** = **RDP**, **445** = **SMB**.

**Sicherheit:** Schlüssel statt Passwort, **Fail2ban**, **kein** Root-Login direkt.`,

  'net-m03': `**TCP** baut eine **Verbindung** auf (**Three-Way Handshake**), garantiert **Reihenfolge** und **Wiederholung** verlorener Segmente.

**UDP** ist **verbindungslos**. **ICMP** und **ARP** sind **keine** Transport-Protokolle für typische App-Daten.

**Merke:** „Verbindungsorientiert“ fast immer = **TCP**.`,

  'net-m04': `**RFC1918** private Bereiche: **10.0.0.0/8**, **172.16.0.0/12**, **192.168.0.0/16** – **192.168.1.1** fällt darunter.

**8.8.8.8** und **1.1.1.1** sind **öffentliche** Resolver; **203.0.113.0/24** ist **TEST-NET** (Dokumentation).

**Merke:** Private Adressen sind im **Internet nicht routbar** – ohne **NAT** kein direkter Rückweg.`,

  'net-m05': `**/24** bedeutet **24** feste **Netzbits** → im typischen IPv4-Bild **8 Hostbits** im **letzten Oktett** (32−24=8).

**Nicht** „32 Hostbits“ (das wäre /0) und nicht „kein Subnetz“.

**Merke:** /24 = oft **255.255.255.0** als Maske – **dezimal** auswendig erkennen.`,

  'net-m06': `Ein **A-Record** im DNS mappt einen **Namen** auf eine **IPv4-Adresse**.

**MX** = Mailserver, **CNAME** = Alias, **AAAA** = **IPv6**.

**TTL** steuert **Cache-Dauer** bei Resolvern.`,

  'net-m07': `**AAAA** (quad-A) = **IPv6-Adresse** für einen Hostnamen – Pendant zum **A-Record** (IPv4).

**TXT** für SPF/DKIM, **CNAME** für Aliase.

**Dual Stack:** Viele Domains haben **A** und **AAAA**.`,

  'net-m08': `Ein **Reverse Proxy** (z. B. **nginx**, **Traefik**) steht **vor** den **Backend-Apps**: **TLS-Terminierung**, **Load Balancing**, **Caching**, **WAF**-Anbindung.

Der Client spricht nur mit dem **Proxy** – Backends oft **intern** nicht öffentlich.

**Merke:** **Forward Proxy** = Client-seitig (Ausgang filtern); **Reverse** = Server-seitig (Eingang).`,

  'net-m09': `**mDNS**/**Bonjour** löst Namen **im lokalen Link** (**Multicast**), ohne zentrales DNS – ideal für **Drucker**, **Chromecast**, **IoT** im Heimnetz.

**Nicht** „nur WAN“ – genau **Gegenteil**.

**Merke:** **.local**-Namen sind typisch **mDNS**-Assoziation.`,

  'net-m10': `**Traceroute** erhöht **TTL** schrittweise; Router antworten mit **ICMP Time Exceeded** – so siehst du die **Hop-Kette**.

**ARP** nur **lokal**; **FTP** irrelevant hier.

**Merke:** Manche Systeme nutzen stattdessen **UDP/TCP probes** – Prinzip bleibt **TTL**.`,

  'net-m11': `**APIPA** (**Automatic Private IP Addressing**): **169.254.0.0/16** – wenn **kein DHCP** antwortet, vergibt Windows sich selbst eine Adresse aus diesem Bereich (**Link-Local** IPv4).

**127.0.0.0/8** = **Loopback**, **10/8** = private **RFC1918**, nicht APIPA.

**Merke:** 169.254.x.x ohne DHCP = **schnelles Diagnosezeichen**.`,

  'net-m12': `**127.0.0.1** (**localhost**) ist die **Loopback**-Adresse des **eigenen** Rechners – Traffic bleibt **im Stack**, geht nicht aufs **LAN**.

**0.0.0.0** = „**alle** Interfaces“ / unspezifisch je nach Kontext; **255.255.255.255** = **limited broadcast**.

**IPv6-Loopback:** **::1**.`,
}
