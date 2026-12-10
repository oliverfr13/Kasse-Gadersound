# 🎪 Festival-Kasse – Gadersound Open Air

Eine einfache, offline-fähige Bestell-Kasse für den Essens- und Getränkestand des **Gadersound Open Air Festivals**.

Das Team tippt die bestellten Produkte an (z. B. Pommes, Cola). Danach druckt ein Bondrucker einen kleinen Bon mit Produkten, Bestellnummer und Gesamtpreis. Der Gast bringt den Bon zum Grill, wo die Bestellung zubereitet wird.

- ✅ **Eine einzige Datei** (`festival-kasse.html`): keine Installation, kein Server, keine Datenbank
- ✅ **Läuft ohne Internet**: als lokale Datei oder als installierte Web-App auf dem Tablet
- ✅ Für **Touch-Bedienung** gemacht (Tablet oder Laptop mit Touchscreen)
- ✅ Druckt auf **58-mm- und 80-mm-Bondrucker**

---

## Inhalt

1. [Schnellstart](#schnellstart)
2. [Die drei Bereiche](#die-drei-bereiche)
   - [Kasse](#kasse)
   - [Statistik](#statistik)
   - [Einstellungen](#einstellungen)
3. [Pfand](#pfand)
4. [Mehrere Kassen gleichzeitig](#mehrere-kassen-gleichzeitig)
5. [Drucker einrichten](#drucker-einrichten)
6. [Geräte: Laptop, Android, iPad](#geräte-laptop-android-ipad)
7. [Daten & Datensicherung](#daten--datensicherung)
8. [Ablauf am Festivaltag (Checkliste)](#ablauf-am-festivaltag-checkliste)
9. [Häufige Probleme](#häufige-probleme)
10. [Technische Details](#technische-details)
11. [Rechtlicher Hinweis](#rechtlicher-hinweis)
12. [Lizenz](#lizenz)

---

## Schnellstart

1. `festival-kasse.html` herunterladen.
2. Mit **Google Chrome** oder **Microsoft Edge** öffnen (Doppelklick oder Rechtsklick → „Öffnen mit“).
3. Unter **Einstellungen** Produkte und Preise anpassen.
4. Bondrucker als **Standarddrucker** einrichten und unter Einstellungen → „Testbon drucken“ testen.
5. Fertig. Im Reiter **Kasse** kann verkauft werden.

---

## Die drei Bereiche

Oben in der schwarzen Leiste wechselt man zwischen **Kasse**, **Statistik** und **Einstellungen**. Daneben steht immer die **nächste Bonnummer**.

### Kasse

Links liegen die **Produkt-Buttons**, nach Kategorien sortiert (Essen, Süßspeisen, Alkoholische Getränke, Nichtalkoholische Getränke, Merchandise, Pfand). Kategorien ohne Produkte werden nicht angezeigt. Rechts ist die **Bestellung**.

| Aktion | So geht's |
|---|---|
| Kategorie wählen | In der schmalen **Kategorie-Leiste** oben eine Kategorie antippen, dann sind nur deren Produkte zu sehen. **„Alle“** zeigt wieder alles. Eine kleine Zahl am Reiter zeigt, wie viele Artikel dieser Kategorie in der Bestellung liegen. Die Auswahl merkt sich jedes Gerät |
| Kategorie wechseln durch Wischen | Über den Produkten **nach links wischen** = nächste Kategorie, **nach rechts wischen** = vorherige (Reihenfolge wie in der Leiste) |
| Produkt hinzufügen | Produkt-Button antippen (mehrmals tippen = mehrere Stück). Der Button leuchtet beim Antippen kurz hell auf, so sieht man, dass der Tipp angekommen ist |
| Extras wählen | Bei Produkten mit Extras (z. B. Burger) öffnet sich beim Antippen ein Fenster: Extras wie „+ Käse“ oder „ohne Zwiebeln“ antippen, dann **„Hinzufügen“**. Jede Variante steht als eigene Zeile in der Bestellung und mit ihren Extras auf dem Bon |
| Menge ändern | In der Bestellung mit **−** und **+** |
| Letzten Schritt zurücknehmen | **„↶ Rückgängig“** oben in der Bestellung. Nimmt den letzten Tipp zurück (Produkt, Menge, gegebener Betrag, auch das Leeren) |
| Bestellung leeren | Button **„Leeren“** oben in der Bestellung, danach kurze Rückfrage |
| Produkt ausverkauft melden | Produkt-Button **lange gedrückt halten** und bestätigen. Der Button wird grau mit „AUSVERKAUFT“. Nochmal lange drücken gibt ihn wieder frei |
| Kassieren & drucken | **„Bezahlt & Bon drucken“** |
| Bon nochmal drucken | **„Letzten Bon nochmal drucken“**, z. B. bei Papierstau |

#### Rückgeld-Rechner

Damit man auf dem Tablet keine Beträge eintippen muss, gibt es Buttons für **Scheine und Münzen**:

- Tippe genau die Scheine und Münzen an, die der Gast dir gibt. Bei einem 20-€-Schein und einer 2-€-Münze also **„+ 20 €“** und **„+ 2 €“**.
- **Tastatur-Button** (erster Button, mit Tastatur-Symbol): öffnet einen **schwebenden Ziffernblock**. Damit tippst du den gegebenen Betrag **genau** ein, z. B. `10,20` €, wenn auch 10- oder 20-ct-Münzen dabei sind.
  - Tasten: **0–9**, **Komma**, **⌫** (letzte Ziffer löschen) und **„Bestätigen“**
  - Höchstens zwei Nachkommastellen
  - Schließen mit **✕** oder durch Tippen neben den Ziffernblock
  - Am Laptop geht auch die normale Tastatur: Ziffern, Komma oder Punkt, Rücktaste, **Enter** zum Bestätigen und **Esc** zum Schließen
  - Der eingetippte Betrag **ersetzt** einen vorher angetippten Betrag. Danach kann man mit den Schein- und Münz-Buttons weiter dazuzählen.
- Angezeigt werden:
  - **Gegeben:** der eingesammelte Betrag
  - **Rückgeld:** was du zurückgeben musst, oder **„Fehlt noch“**, wenn noch Geld fehlt
  - **Stückelung:** welche Scheine und Münzen du am besten zurückgibst
- Mit **„Korrigieren“** löschst du den gegebenen Betrag, wenn du dich vertippt hast.

Der Rückgeld-Rechner lässt sich in den Einstellungen ausschalten.

#### Der Bon

Ein Bon enthält:

- oben das **Gadersound-Logo** (oder einen frei wählbaren Text)
- eine große **Bestellnummer** (z. B. `A-12`)
- Datum und Uhrzeit
- alle Produkte mit Menge und (optional) Einzelpreisen, inklusive Pfand
- den **Gesamtbetrag**
- eine **Fußzeile**, z. B. „Bon am Grill abgeben – Danke!“

Wahlweise werden pro Bestellung **zwei Bons** gedruckt, beschriftet mit „Kunde“ und „Grill“.

### Statistik

- **Übersicht:** Anzahl Bestellungen, Umsatz, Durchschnitt pro Bestellung
- **Verkauft pro Produkt:** Stückzahl und Umsatz je Produkt
- **Letzte Bestellungen:** Liste aller Bons mit Uhrzeit und Inhalt
  - 🖨 druckt einen Bon erneut (Aufdruck „KOPIE“)
  - ✕ **storniert** eine Bestellung, z. B. wenn sie aus Versehen gebucht wurde. Sie wird dann aus der Statistik entfernt. Ist eine PIN eingestellt, wird sie dabei abgefragt.
- **Als CSV exportieren (Excel):** speichert alle Daten als Datei (siehe [Datensicherung](#daten--datensicherung))
- **Statistik & Nummern zurücksetzen:** löscht alle Bestellungen. Die Bonnummern beginnen dann wieder bei 1.

### Einstellungen

#### Produkte

| Spalte | Bedeutung |
|---|---|
| **Name** | So steht das Produkt auf dem Button und auf dem Bon |
| **Kategorie** | Dropdown: **Essen**, **Süßspeisen**, **Alkoholische Getränke**, **Nichtalkoholische Getränke**, **Merchandise** oder **Pfand**. Die Kategorien erscheinen in der Kasse und auf dem Bon immer in dieser Reihenfolge |
| **Preis €** | Verkaufspreis. Negative Preise sind erlaubt, z. B. `-1` für „Pfand zurück“ |
| **Pfand €** | Wird pro Stück automatisch dazugerechnet (`0` = kein Pfand) |
| **Bestand** | Verfügbare Menge, z. B. `40`. Wird bei jedem Verkauf heruntergezählt und bei einem Storno wieder hochgezählt. Der Button zeigt „noch X“ (rot ab 5 Stück). Bei 0 ist das Produkt automatisch ausverkauft; mehr als vorhanden lässt sich nicht bestellen. Leer = unbegrenzt |
| **Extras** | Öffnet ein Fenster zum Anlegen von Extras mit Aufpreis, z. B. „+ Käse“ 0,50 € oder „ohne Zwiebeln“ 0 € |
| **Ausverk.** | Haken = ausverkauft, das Produkt ist in der Kasse gesperrt |
| **Farbe** | Farbe des Buttons |
| **↑ ↓** | Reihenfolge ändern |
| **✕** | Produkt löschen |

Neue Produkte kommen über **„+ Produkt hinzufügen“** dazu. Wird ein Produkt auf eine der beiden Getränke-Kategorien gestellt, bekommt es automatisch 1 € Pfand. Den Wert kann man danach ändern.

Produkte aus einer älteren Version mit der Kategorie „Getränke“ werden beim Start automatisch umgestellt: Namen wie Bier, Wein, Radler, Spritz, Cocktail usw. kommen zu **Alkoholische Getränke**, alles andere zu **Nichtalkoholische Getränke**. Bitte danach in den Einstellungen kurz kontrollieren.

#### Darstellung

- **Vollbild:** blendet Adressleiste und Tabs aus. Nach einem Neuladen muss man es neu einschalten.
- **Größe der Produkt-Buttons:** Schieberegler von 60 % bis 180 %, mit Live-Vorschau

#### Bon & Drucker

| Einstellung | Optionen |
|---|---|
| Name auf dem Bon | Freier Text, wird verwendet, wenn kein Logo gedruckt wird |
| Fußzeile | Freier Text unten auf dem Bon |
| Papierbreite | 58 mm oder 80 mm |
| Schriftgröße | Normal, Groß, Sehr groß |
| Anzahl Bons | 1 (Gast) oder 2 (Gast + Grill-Kopie) |
| Kopfzeile | Gadersound-Logo oder Text |
| Preise auf dem Bon | Ja, oder nur der Gesamtpreis |
| Rückgeld-Rechner | Anzeigen ja/nein |

Rechts daneben steht eine **Live-Vorschau** des Bons. **„Testbon drucken“** prüft den Drucker.

#### Kasse & Sicherheit

- **Kassenkennung:** ein Buchstabe pro Gerät (A, B, C …), siehe [Mehrere Kassen](#mehrere-kassen-gleichzeitig)
- **PIN:** Wenn gesetzt, wird sie abgefragt beim
  - Öffnen der Einstellungen
  - Stornieren einer Bestellung
  - Zurücksetzen der Statistik

  So können Helfer verkaufen, aber nichts verstellen oder löschen.

#### Sichern & Übertragen

- **Produkte & Einstellungen exportieren:** speichert eine `.json`-Datei. Die Statistik ist darin nicht enthalten.
- **Importieren…:** lädt eine solche Datei auf einem anderen Gerät.
- **Auf Standard zurücksetzen:** stellt die Werkseinstellungen wieder her.

---

## Pfand

- Jedes Produkt mit einem Wert bei **„Pfand €“** bekommt das Pfand **automatisch** dazugerechnet, z. B. Cola 3,00 € + 1,00 € Pfand.
- Auf dem Button steht „+ 1,00 € Pfand“, damit es für alle sichtbar ist.
- In der Bestellung und auf dem Bon steht das Pfand als eigene Zeile.
- Für zurückgegebene Becher gibt es das Produkt **„Pfand zurück“** mit −1,00 €. Wird es angetippt, verringert sich der Betrag entsprechend.
- **Nur Becher zurückgeben, nichts Neues bestellen:** Liegt in der Bestellung **nur „Pfand zurück“**, heißt der Button **„Pfand auszahlen“** (braun statt grün). Darüber steht, wie viel ausgezahlt wird.
  - Es wird **kein Bon gedruckt**, und es wird **keine Bonnummer** verbraucht.
  - Die Rückgabe wird trotzdem gespeichert, damit Umsatz und Kassenstand stimmen. In der Statistik steht sie als „Pfand“, ohne Nachdruck-Button.
  - Sie zählt nicht als Bestellung und geht nicht in den Durchschnitt pro Bestellung ein. In der CSV-Übersicht steht sie unter „Reine Pfand-Rückgaben (ohne Bon)“.
- Wird zusätzlich etwas Neues bestellt, z. B. Becher zurück + neue Cola, läuft alles wie gewohnt mit Bon.

---

## Mehrere Kassen gleichzeitig

Jedes Gerät speichert seine Daten **für sich**. Die Geräte sind nicht miteinander verbunden.

1. Auf dem ersten Gerät die Produkte einrichten → **„Produkte & Einstellungen exportieren“**.
2. Die `.json`-Datei auf die anderen Geräte kopieren → **„Importieren…“**.
3. **Jedem Gerät eine eigene Kassenkennung geben** (A, B, C …). Die Bons heißen dann `A-1`, `B-1` usw. und sind am Grill eindeutig.
4. Am Ende **von jedem Gerät die CSV exportieren**. Die Umsätze aller Kassen zusammen ergeben den Gesamtumsatz.

---

## Drucker einrichten

Die Kasse druckt über den **normalen Druckdialog des Browsers**. Sie funktioniert damit mit jedem Bondrucker, für den es einen Treiber gibt.

### Windows-Laptop (empfohlen)

1. Druckertreiber des Bondruckers installieren (58 mm oder 80 mm).
2. Den Bondrucker in Windows als **Standarddrucker** festlegen.
3. In Chrome einmal **„Testbon drucken“**:
   - Ränder auf **„Keine“** stellen
   - Kopf- und Fußzeilen **ausschalten**
   - Chrome merkt sich diese Einstellungen.

#### Drucken ohne Druckdialog (Kiosk-Druck)

Damit nicht bei jedem Bon der Druckdialog erscheint, legt man eine Verknüpfung auf dem Desktop an:

1. Rechtsklick auf den Desktop → **Neu → Verknüpfung**
2. Als Ziel eintragen (Pfade anpassen):

   ```
   "C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk --kiosk-printing "C:\Kasse\festival-kasse.html"
   ```

3. Vor dem Start **alle anderen Chrome-Fenster schließen**.

| Schalter | Wirkung |
|---|---|
| `--kiosk-printing` | Druckt sofort auf den Standarddrucker, ohne Dialog |
| `--kiosk` | Startet im Vollbild. Beenden mit **Alt + F4**. Diesen Schalter weglassen, wenn kein Vollbild gewünscht ist |

### Android-Tablet

- App **RawBT** installieren. Sie macht einen ESC/POS-Bondrucker (Bluetooth oder USB) für Android druckbar.
- Beim Drucken erscheint der Android-Druckdialog, dort den RawBT-Drucker wählen und auf „Drucken“ tippen.

### iPad

- Das iPad druckt **nur über AirPrint**.
- Günstige Bluetooth-Bondrucker können meist **kein** AirPrint und funktionieren daher am iPad nicht.
- Nötig ist ein Bondrucker mit **AirPrint im WLAN**. Das im Datenblatt prüfen!
- Bei jedem Bon erscheint der Druckdialog.

---

## Geräte: Laptop, Android, iPad

| Gerät | Eignung | Hinweise |
|---|---|---|
| **Windows-Laptop** | ⭐⭐⭐ sehr gut | Datei lokal öffnen, Kiosk-Druck ohne Dialog möglich |
| **Android-Tablet** | ⭐⭐ gut | Über Chrome. Druck mit RawBT, mit Druckdialog |
| **iPad** | ⭐ eingeschränkt | Nur als Webseite (nicht als lokale Datei), Druck nur mit AirPrint-Drucker |

### Als Webseite bereitstellen (z. B. GitHub Pages)

Auf Tablets ist es am einfachsten, die Kasse als Webseite bereitzustellen. Sie lässt sich dann wie eine App installieren und **startet auch ohne Internet**.

#### Dateien im Repository

```
index.html              ← die Kasse (umbenannte festival-kasse.html)
sw.js                   ← Offline-Speicher (Service Worker)
manifest.webmanifest    ← App-Name, Symbol, Vollbild
icons/icon-180.png      ← App-Symbol (iPad)
icons/icon-192.png      ← App-Symbol
icons/icon-512.png      ← App-Symbol (groß)
README.md               ← diese Anleitung
```

Alle Dateien müssen **im Hauptverzeichnis** des Repositorys liegen. Die Icons gehören in den Unterordner `icons/`.

#### Einrichten

1. Neues **öffentliches** Repository anlegen und die Dateien oben hochladen (**Add file → Upload files**, Ordner `icons` mit hineinziehen).
2. **Settings → Pages** → Source: „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → **Save**.
3. Nach 1–2 Minuten ist die Kasse unter `https://<benutzername>.github.io/<repository>/` erreichbar.

#### Auf dem Tablet installieren (einmalig, mit Internet)

1. Die Adresse öffnen.
2. Als App installieren:
   - **Android/Chrome:** Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“
   - **iPad/Safari:** Teilen → „Zum Home-Bildschirm“
3. Die Kasse **über das neue App-Symbol** starten und unter **Einstellungen → Sichern & Übertragen** prüfen, ob dort **„Offline-Modus: ✓ Bereit“** steht.
4. Erst dann Produkte einrichten oder importieren.
5. Zum Test: WLAN und mobile Daten ausschalten, App schließen und neu starten. Die Kasse muss trotzdem erscheinen.

> ⚠️ **iPad:** Die App auf dem Home-Bildschirm hat **eigene Daten**, getrennt von Safari. Produkte und Einstellungen deshalb erst **in der App** einrichten, nicht im Safari-Tab.
>
> ⚠️ Es werden nur das Programm und die Logos veröffentlicht. **Verkaufsdaten werden nie hochgeladen.** Sie bleiben auf dem jeweiligen Gerät.

#### Updates

Eine neue Version einfach als `index.html` hochladen und die alte damit ersetzen. Sobald ein Tablet mit Internet die Kasse öffnet, holt es automatisch die neue Version. Ohne Internet läuft die zuletzt gespeicherte Version weiter. **Die Verkaufsdaten bleiben bei einem Update erhalten.**

---

## Daten & Datensicherung

- Alle Daten liegen **nur im Browser des Geräts** (`localStorage`). Dazu gehören Produkte, Einstellungen, Bestellungen und Bonnummern.
- Es gibt **keinen Server und keine Cloud**. Es verlässt nichts das Gerät, bis man selbst exportiert.
- Die Daten bleiben beim Schließen des Browsers erhalten.
- **Achtung:** Werden die Browserdaten gelöscht („Verlauf löschen“, „Cookies und Websitedaten“), sind auch die Kassendaten weg!

### CSV-Export

Unter **Statistik → „Als CSV exportieren (Excel)“** entsteht eine Datei, die sich direkt in Excel öffnen lässt. Sie hat drei Teile:

1. **ÜBERSICHT:** Kasse, Zeitraum, Anzahl Bestellungen, Umsatz, Durchschnitt
2. **VERKAUFT PRO PRODUKT:** Stückzahl und Umsatz je Produkt
3. **ALLE BESTELLUNGEN:** jede Bestellung mit Nummer, Uhrzeit, Inhalt und Betrag

### Erinnerung an die Sicherung

Gibt es noch nicht gesicherte Bestellungen und wurde die Kasse seit dem letzten CSV-Export **insgesamt 5 Stunden benutzt**, erscheint oben ein **gelber Warnbalken** mit dem Button **„Jetzt sichern (CSV)“**.

- Gezählt wird nur die Zeit, in der die Kasse **offen und sichtbar** ist. Die Nacht, in der das Tablet aus ist, zählt nicht mit.
- Mit dem **✕** rechts im Balken verschwindet die Meldung für **1 Stunde** und kommt danach wieder, solange nicht gesichert wurde.
- Nach dem Sichern beginnt die Zählung wieder bei 0.

---

## Ablauf am Festivaltag (Checkliste)

**Vor dem Öffnen**
- [ ] Gerät geladen, Netzteil dabei
- [ ] Bondrucker an, genug **Papierrollen** dabei
- [ ] Kasse öffnen → **Testbon drucken**
- [ ] Bei mehreren Kassen: Kassenkennung pro Gerät prüfen
- [ ] Statistik vom Vortag exportiert? Dann ggf. **„Statistik & Nummern zurücksetzen“**
- [ ] Wechselgeld in der Kasse

**Während des Betriebs**
- [ ] Bei Papierstau oder leerer Rolle: **„Letzten Bon nochmal drucken“**
- [ ] Fehlbuchungen unter Statistik **stornieren**

**Nach Feierabend**
- [ ] **CSV exportieren** und die Datei auf einen USB-Stick oder ein zweites Gerät kopieren
- [ ] Bargeld zählen und mit dem Umsatz in der Statistik vergleichen

---

## Häufige Probleme

| Problem | Lösung |
|---|---|
| Bon wird zu klein oder mit Rand gedruckt | Im Druckdialog Ränder „Keine“, Skalierung „Standard“/100 %, Papiergröße des Bondruckers wählen |
| Es druckt auf den falschen Drucker | Bondrucker als Standarddrucker festlegen, im Druckdialog einmal auswählen |
| Druckdialog erscheint jedes Mal | Am Laptop: Chrome mit `--kiosk-printing` starten (siehe oben). Am Tablet nicht abschaltbar |
| `--kiosk-printing` wirkt nicht | Vorher **alle** Chrome-Fenster schließen, auch im Hintergrund (Taskleiste/Infobereich) |
| Logo auf dem Bon fehlt | Einstellungen → Kopfzeile auf „Gadersound-Logo“ stellen |
| Produkte sind auf dem anderen Gerät nicht da | Einstellungen → exportieren → auf dem anderen Gerät importieren |
| Einstellungen lassen sich nicht öffnen | PIN ist gesetzt, PIN eingeben |
| PIN vergessen | Browserdaten der Seite löschen. **Achtung:** Dabei geht auch die Statistik verloren, vorher exportieren! |
| Buttons zu groß oder zu klein | Einstellungen → Darstellung → Schieberegler |
| Vollbild geht nicht | Am Laptop **F11** drücken. Auf dem iPhone wird Vollbild nicht unterstützt |

---

## Technische Details

- **Eine HTML-Datei** mit HTML, CSS und JavaScript, ohne externe Bibliotheken und ohne Build-Schritt
- Bilder (Festival-Logo im Hintergrund, Gadersound-Logo auf dem Bon) sind als **Base64** direkt in der Datei eingebettet. Deshalb ist die Datei rund 600 KB groß.
- **Speicherung:** `localStorage` mit dem Präfix `fk_`

  | Schlüssel | Inhalt |
  |---|---|
  | `fk_products` | Produktliste |
  | `fk_settings` | Einstellungen |
  | `fk_orders` | Bestellungen |
  | `fk_nextNo` | Nächste Bonnummer |
  | `fk_lastExport` | Zeitpunkt des letzten CSV-Exports |

- **Drucken:** `window.print()` mit einem dynamisch gesetzten `@page { size: <Breite>mm <Höhe>mm; margin: 0 }`. Die Höhe wird aus dem Bon gemessen, damit kein leeres Papier nachläuft.
- **Offline-Modus:** `sw.js` (Service Worker) speichert die Kasse beim ersten Öffnen. Strategie: „Netzwerk zuerst“ mit 4 Sekunden Zeitlimit, danach die gespeicherte Version. Er wird nur aktiv, wenn die Kasse über `https://` (oder `localhost`) geöffnet wird, nicht als lokale Datei.
- **App-Installation:** `manifest.webmanifest` mit Name, Symbolen und Vollbild-Anzeige
- Getestet in aktuellen Versionen von **Chrome** und **Edge**

### Anpassen

Die Standardprodukte und -einstellungen stehen am Anfang des `<script>`-Teils in `DEFAULT_PRODUCTS` und `DEFAULT_SETTINGS`. Sie werden nur beim allerersten Start oder nach „Auf Standard zurücksetzen“ verwendet. Danach gelten die Werte aus den Einstellungen.

---

## Rechtlicher Hinweis

Dieses Programm ist eine **Bestell- und Bon-Hilfe**, **keine zertifizierte Registrierkasse**. Es hat keine TSE (Technische Sicherheitseinrichtung) nach der Kassensicherungsverordnung (KassenSichV).

Ob und wie ihr es für euer Festival einsetzen dürft (z. B. mit einer **offenen Ladenkasse** und Kassenbericht), klärt bitte vorab mit eurem Steuerberater oder dem zuständigen Finanzamt. Das gilt besonders, wenn ein Verein oder eine Firma Veranstalter ist.

Die Nutzung erfolgt auf eigene Verantwortung, ohne Gewähr für Fehlerfreiheit oder Vollständigkeit der Daten.

---

## Lizenz

Code: frei verwendbar für das Gadersound Open Air Festival und ähnliche Veranstaltungen.
Die enthaltenen **Logos sind Eigentum des Gadersound Open Air** und dürfen nicht ohne Erlaubnis weiterverwendet werden.

