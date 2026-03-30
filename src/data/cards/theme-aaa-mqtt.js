/**
 * Automatisch: node scripts/build-aaa-mqtt-cards.mjs
 * Anzahl: 7
 */
import { flash } from './cardUtils.js'

const P = "AAA · MQTT"

export const aaaMqttCards = [
  flash("aaa-mqtt-001", P, "MQTT: Broker", "Vermittlungsstelle, die Nachrichten zwischen Publisher und Subscriber weiterleitet.", { masterclass: "Vermittlungsstelle, die Nachrichten zwischen Publisher und Subscriber weiterleitet." }),
  flash("aaa-mqtt-002", P, "MQTT: Publisher", "Gerät/Anwendung, das Nachrichten an den Broker sendet. Was veröffentlicht wird, wohin die Nachricht geschickt wird.", { masterclass: "Gerät/Anwendung, das Nachrichten an den Broker sendet. Was veröffentlicht wird, wohin die Nachricht geschickt wird." }),
  flash("aaa-mqtt-003", P, "MQTT: Subscriber", "Gerät/Anwendung, das Nachrichten zu bestimmten Themen (Topics) vom Broker empfängt.", { masterclass: "Gerät/Anwendung, das Nachrichten zu bestimmten Themen (Topics) vom Broker empfängt." }),
  flash("aaa-mqtt-004", P, "MQTT: Topic", "Hierarchisch strukturierter Kanal oder eine Adresse, über den Nachrichten veröffentlicht werden (z. B. sensor/temp/room1).", { masterclass: "Hierarchisch strukturierter Kanal oder eine Adresse, über den Nachrichten veröffentlicht werden (z. B. sensor/temp/room1)." }),
  flash("aaa-mqtt-005", P, "MQTT: Payload", "Der Inhalt oder die Daten der Nachricht, die zu einem Topic gesendet werden (z. B. Temperaturwert).", { masterclass: "Der Inhalt oder die Daten der Nachricht, die zu einem Topic gesendet werden (z. B. Temperaturwert)." }),
  flash("aaa-mqtt-006", P, "MQTT: QoS", "Quality of Service – legt fest, wie zuverlässig Nachrichten übertragen werden (Stufen 0, 1, 2).", { masterclass: "Quality of Service – legt fest, wie zuverlässig Nachrichten übertragen werden (Stufen 0, 1, 2)." }),
  flash("aaa-mqtt-007", P, "MQTT: Retained Message", "Die letzte Nachricht eines Topics wird auf dem Broker gespeichert, damit neue Abonnenten sofort aktuelle Daten erhalten.", { masterclass: "Die letzte Nachricht eines Topics wird auf dem Broker gespeichert, damit neue Abonnenten sofort aktuelle Daten erhalten." }),
]
