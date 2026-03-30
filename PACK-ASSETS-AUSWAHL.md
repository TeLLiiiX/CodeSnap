# Auswahl aus großen Asset-Packs (z. B. „Starter Pack …“)

Der Ordner auf deinem Rechner  
`…\Karteilern\assets\Starterd Pack - 250K Waifus (2)\Starterd Pack - 250K Waifus`  
ist **lokal** – Cursor/CI sehen ihn ggf. nicht, bis er ins Projekt kopiert wird.

## Was die App **konkret** braucht

### 1. Bereits angebunden (Hub-Hintergrund)

- Kopiere **ein** Key-Art-Bild nach:  
  `public/assets/game/startscreen-bg.webp` **oder**  
  `public/assets/game/startscreen-bg.png` **oder**  
  `public/assets/game/startscreen-bg.jpg`  
- Quelle: dein **startscreen-bg** (Fantasy-Tor / Landschaft) – passt gut zum „Adventure“-Thema.

### 2. Sinnvoll aus dem Pack auswählen (manuell, wenige Dateien)

| Ziel in der App | Was du suchst | Wohin kopieren (Vorschlag) |
|-----------------|----------------|----------------------------|
| Hub-Kacheln statt Emoji | kleine **item**- oder **skill**-Icons, **256–512 px**, PNG mit Transparenz | `public/assets/game/icons/hub-lernen.png` … (siehe unten) |
| Stärkere Boss-Stimmung | dunkles **Background** oder **arena**-Art | optional zweite Datei, später einbindbar |
| Trophäen-Feeling | **Medal** / **chest** / **star** Icon | `public/assets/game/icons/hub-trophy.png` |

**Empfohlene Icon-Dateinamen** (damit wir sie später verdrahten können):

- `public/assets/game/icons/hub-grid.png` – Lernen  
- `public/assets/game/icons/hub-boss.png` – Prüfung  
- `public/assets/game/icons/hub-forge.png` – Quest Builder  
- `public/assets/game/icons/hub-trophy.png` – Statistik  
- `public/assets/game/icons/hub-settings.png` – Einstellungen  

Du musst **nicht** alle füllen – fehlende Icons bleiben bei Emoji.

### 3. Was du **nicht** massenhaft ins Repo packen solltest

- Den **gesamten** Pack (zig GB / hunderttausend Dateien) – zu groß für Git & Deploy.  
- Nur **einzelne** kuratierte Dateien nach `public/assets/game/` legen.

## Hinweis Ausbildung / IHK-Kontext

Pack-Inhalte sind oft stark auf **Charakter-Illustrationen** zugeschnitten. Für **Berufsschule, Betrieb, öffentliche Demo** sind **Landschaften, Items, abstrakte UI** meist unproblematischer als große Portraits. Entscheidet ihr **pro Nutzungsort**.

## Nächster Schritt

1. `startscreen-bg` nach `public/assets/game/` legen (siehe README dort).  
2. Optional 5 Icons nach `public/assets/game/icons/` wie oben.  
3. Schreib kurz im Chat **„Icons liegen“** – dann können wir die Hub-Kacheln auf `<img>` umstellen.
