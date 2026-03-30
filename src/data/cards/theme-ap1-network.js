import { flash, mc, subnet } from './cardUtils.js'
import { AP1_NETWORK_SUBNET_ROWS } from './network-subnet-rows.js'
import {
  AP1_NETWORK_MASTERCLASS as MX,
  masterclassForSubnet,
} from './masterclass/ap1-network.js'

const P = 'AP1 · Netzwerk'

const m = (id) => ({ masterclass: MX[id] })

const subnetCards = AP1_NETWORK_SUBNET_ROWS.map(([ip, prefix, task, exp], i) =>
  subnet(
    `net-s${String(i + 1).padStart(2, '0')}`,
    P,
    ip,
    prefix,
    task,
    exp,
    { masterclass: masterclassForSubnet(ip, prefix, task, exp) }
  )
)

export const ap1NetworkCards = [
  ...subnetCards,
  flash('net-f01', P, 'Was ist die OSI-Schicht von HTTP?', 'Schicht 7 (Anwendung).', m('net-f01')),
  flash('net-f02', P, 'Was macht ARP?', 'Auflösung von IPv4-Adressen zu MAC-Adressen im lokalen Netz.', m('net-f02')),
  flash('net-f03', P, 'Was ist NAT?', 'Übersetzung privater IPs in öffentliche beim Router.', m('net-f03')),
  flash('net-f04', P, 'Was ist ein Default-Gateway?', 'Router, an den Pakete ins andere Netz geschickt werden.', m('net-f04')),
  flash('net-f05', P, 'Was ist DHCP?', 'Vergabe von IP, Maske, Gateway, DNS automatisch.', m('net-f05')),
  flash('net-f06', P, 'Was ist DNS?', 'Namensauflösung Hostname → IP.', m('net-f06')),
  flash('net-f07', P, 'TCP vs. UDP?', 'TCP: verbindungsorientiert, zuverlässig. UDP: verbindungslos, schneller, weniger Overhead.', m('net-f07')),
  flash('net-f08', P, 'Was ist ein Switch (L2)?', 'Leitet Frames anhand von MAC-Adressen weiter.', m('net-f08')),
  flash('net-f09', P, 'Was ist ein Router (L3)?', 'Verbindet Netze, arbeitet mit IP-Adressen.', m('net-f09')),
  flash('net-f10', P, 'Was ist VLAN?', 'Logisches LAN auf einem Switch – Broadcast-Domäne segmentieren.', m('net-f10')),
  flash('net-f11', P, 'Was ist STP?', 'Spanning Tree – verhindert Schleifen in geswitchten Netzen.', m('net-f11')),
  flash('net-f12', P, 'Was ist CIDR?', 'Classless Inter-Domain Routing – Präfixnotation /xx.', m('net-f12')),
  flash('net-f13', P, 'Was ist MTU?', 'Maximale Paketgröße auf einer Schicht/Link ohne Fragmentierung.', m('net-f13')),
  flash('net-f14', P, 'Was ist ICMP?', 'Diagnose/Meldungen für IP (z. B. ping, unreachable).', m('net-f14')),
  mc('net-m01', P, 'HTTPS Standard-Port?', ['80', '443', '21', '25'], 1, m('net-m01')),
  mc('net-m02', P, 'SSH Standard-Port (typisch)?', ['23', '22', '3389', '445'], 1, m('net-m02')),
  mc('net-m03', P, 'Welches Protokoll ist verbindungsorientiert?', ['UDP', 'TCP', 'ICMP', 'ARP'], 1, m('net-m03')),
  mc('net-m04', P, 'Welche IPv4 ist privat (RFC1918)?', ['8.8.8.8', '192.168.1.1', '1.1.1.1', '203.0.113.1'], 1, m('net-m04')),
  mc('net-m05', P, 'Was ist ein /24 grob?', ['8 Hostbits', '8 Netzbits im letzten Oktett klassisch', '32 Hostbits', 'kein Subnetz'], 1, m('net-m05')),
  mc('net-m06', P, 'DNS A-Record?', ['IPv6', 'IPv4-Adresse', 'Mailserver', 'Alias'], 1, m('net-m06')),
  mc('net-m07', P, 'DNS AAAA-Record?', ['IPv4', 'IPv6-Adresse', 'Text', 'Zertifikat'], 1, m('net-m07')),
  mc('net-m08', P, 'Was ist ein Reverse Proxy?', ['nur Client', 'Server vor Backend, z. B. TLS-Terminierung', 'nur Switch', 'Drucker'], 1, m('net-m08')),
  mc('net-m09', P, 'Was ist mDNS/Bonjour grob?', ['nur WAN', 'Namensauflösung im lokalen Link', 'nur IPv6', 'RAID'], 1, m('net-m09')),
  mc('net-m10', P, 'Traceroute nutzt oft …', ['nur TCP', 'TTL/ICMP Time Exceeded', 'nur ARP', 'FTP'], 1, m('net-m10')),
  mc('net-m11', P, 'Was ist Link-Local IPv4?', ['nur 10.0.0.0/8', '169.254.0.0/16 APIPA', '127.0.0.0/8', '192.0.0.0/24'], 1, m('net-m11')),
  mc('net-m12', P, 'Loopback IPv4?', ['0.0.0.0', '127.0.0.1', '255.255.255.255', '10.0.0.1'], 1, m('net-m12')),
]
