# ModellLab – Informatik UE 1 (eigenständige Neufassung vom 04.12.2026)

**Thema:** Informatische Modelle, Modellbegriff, vier Modellarten, drei Modelleigenschaften, vier Modellgrenzen und die begründete Auswahl von Modellen. Zielgruppe: Klasse 11, Berufliches Gymnasium.

## Wichtig: Diese Version ist eigenständig

Die Quell-ZIP des zuvor eingesetzten UE1-Kurses lag bei der Überarbeitung nicht vor. Deshalb ist dies ein **vollständiges neues Projekt**, kein Patch der früheren ZIP. Frühere Benutzerkonten und Lernstände können **nicht automatisch übernommen** werden. Bestehende Netlify-Sites sollten vor dem Deployment gesichert werden. Für eine getrennte Erprobung ist ein eigenes GitHub-Repository und eine separate Netlify-Site empfehlenswert.

## Neue Inhalte

- **97 einzeln verfasste Aufgaben** in **9 Kapiteln**. Anspruchsvolle Kapitel enthalten mehr Aufgaben als Einführungen; 8 Aufgabenformate einschließlich Drag-and-drop, Zuordnung, Kategorisierung, Zahlenaufgaben und Freitext.
- **12 Modellbeispiele**, davon **6 veröffentlichte echte Wikimedia-Commons-Abbildungen**. Die Originalquellen stehen in jedem Kartenblock sowie im Quellenbereich.
- **3 interaktive mathematische/planerische Modelle**: Angebot und Nachfrage (Nachfrageverschiebung), Kosten/Erlös (Fixkosten), Gantt (Materialbeschaffungsdauer). Die verwendeten Zahlen sind didaktische Parameter, keine real erhobenen Unternehmensdaten.
- **Eigene grafische Unterrichtsmodelle**: Organigramm, BPMN, vereinfachter Liniennetzplan, Datenmodell. Diese sind ausdrücklich als fiktive oder didaktische Darstellung gekennzeichnet.
- **Hochwertige Aufgaben statt identischer Wiederholungen**: Modellanalysen, Modellvergleiche, Beurteilung von Modellgrenzen, fachrichtungsbezogene Praxisfälle und Rechenaufgaben mit vollständigen Lösungswegen.
- Gamification: XP, Coins, Avatar-Outfits und Haustiere. Bonusaufgaben ab AFB 2.
- Abschlussprüfung und **8 Punkte umfassende Kompetenzcheckliste** (Skala 1–5, Abschlussmarkierung rückgängig machbar).
- Musterlösungen nach einer Bestätigungsfrage. Freitext wird **nicht automatisch bewertet**, sondern selbst geprüft.
- Ausdruck aller bearbeiteten Aufgaben einschließlich der gespeicherten eigenen Antworten über **„Antworten als PDF“ → Browser-Druckdialog → „Als PDF speichern“**.

## Netlify-Bereitstellung

1. ZIP **entpacken** und die enthaltenen Projektdateien direkt in ein GitHub-Repository hochladen – **nicht** das ZIP selbst als einzige Datei hochladen.
2. In Netlify eine neue Site mit dem GitHub-Repository verbinden.
3. Build-Befehl: `npm run build`; Veröffentlichungsverzeichnis: `dist`; Functions: `netlify/functions`.
4. Node 22 nutzen (in `netlify.toml` konfiguriert). Netlify installiert automatisch `@netlify/blobs`.
5. Unter **Site configuration → Environment variables** eine Variable `TEACHER_ACCESS_CODE` anlegen. Der Wert muss **mindestens 12 Zeichen** besitzen. Es wird keine globale `AUTH`-Variable oder Supabase benötigt.
6. Site veröffentlichen. Lehrkraft und Lernende können bei der Registrierung jeweils **Klasse**, **Nickname** und **Passwort** angeben. Lehrkräfte zusätzlich den Lehrercode.

Beispiel für einen lokal selbst gewählten Code: mindestens 12 Zeichen. **Verwenden Sie nicht dieses README als Geheimnisquelle und veröffentlichen Sie den Code nie in GitHub.**

### Lokale Inhaltskontrolle

```bash
npm run check
npm test
npm run build
```

Das reine Frontend kann nach dem Build lokal bereitgestellt werden. **Registrierung und Cloudspeicherung** benötigen Netlify Functions und eine Netlify-Blobs-Umgebung; ein statischer Browseraufruf unterstützt nur den Gastmodus.

## Schüler- und Lehrerbereich

- Gastmodus: Bearbeitungsfortschritt im Browser gespeichert.
- Registrierung / Login: eindeutiger Nickname **pro Klasse** und Passwort mit mindestens 8 Zeichen, Passwort-Hash auf dem Server, Sitzungstoken im Browser.
- Cloud-Fortschritt über Netlify Functions/Blobs; im Browser vorgenommene Änderungen werden verzögert synchronisiert. Die Lernenden können sich von anderen Geräten erneut anmelden.
- Lehrkräfte sehen **nur Konten ihrer eigenen Klasse** und können Fortschritt zurücksetzen, Schülerkonten löschen oder Passwörter neu erzeugen. Das neu erzeugte Passwort wird **einmalig** angezeigt und sollte den betroffenen Lernenden vertraulich mitgeteilt werden.
- Ein Fortschrittsstand ist keine geschützte Leistungsbewertung; XP und selbst bewertete Freitextaufgaben sollten nicht als amtliche Note verwendet werden.

### Datenschutz / Sicherheit vor produktivem Einsatz

Die Site speichert Klasse, Nickname, Passwort-Hash, Unterrichtsantworten und Lernstände. Deshalb müssen schulischer Datenschutz, Einwilligungs-/Rechtsgrundlage, Informationspflichten und Netlify-Auftragsverarbeitung vor Einsatz geprüft werden. Keine Klarnamen oder sensiblen personenbezogenen Daten in Nicknamen/Freitext empfehlen. Token werden im Browser gespeichert; auf gemeinsam genutzten Geräten abmelden. Die Site benutzt keine Schüler-E-Mail-Adressen. Ein echter Penetrations- oder Lasttest wurde nicht durchgeführt.

## Bilder und Lizenzen

Sechs **externe** Abbildungen von Wikimedia Commons werden beim Öffnen des Kurses über das Netz geladen. Sie liegen aus Gründen von Rechten und Dateigröße **nicht in dieser ZIP**. Bei einem Ladefehler erscheint eine **eigene Ersatzillustration**, und ein Link öffnet die Originalabbildung.

| Originalabbildung | Lizenz / Urheber | Quellseite |
|---|---|---|
| London Underground full map | Ed g2s u.a., CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:London_Underground_full_map.svg |
| London Underground with Greater London map | Edgepedia u.a., CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:London_Underground_with_Greater_London_map.svg |
| Architekturmodell Yale School of Architecture | RukshanV, CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Student_model_in_process_at_the_Yale_School_of_Architecture,_2018.jpg |
| Organization-chart (KENPRO) | Anthony M. Wanjohi, CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Organization-chart.png |
| Gantt diagramm | Frank Murmann, gemeinfrei | https://commons.wikimedia.org/wiki/File:Gantt_diagramm.svg |
| BPMN2 | Piotr Biernacki, CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:BPMN2.jpg |

**Achtung:** Die Londoner historischen Kartengrafiken eignen sich zur Untersuchung des Modellzwecks, nicht für aktuelle Reiseauskünfte. Quellen und Lizenztexte sind im Kurs unmittelbar verlinkt. Bei Namens- und Bildnutzung müssen die jeweiligen CC-Bedingungen erfüllt werden. Das separat verlinkte **offizielle TfL-Material** wird nicht als Bild in diesem Kurs weiterverbreitet.

## Abnahme / bekannte Grenzen

- Der Frontend-Build ist bestanden, Daten/Antwort-Validatoren überprüfen die automatische Prüflogik und richtige Lösungen, auch bei Mathematik.
- Die Formular- und Klassenfunktionen wurden mit einem **lokalen simulierten Blobs-Store** durchgespielt, nicht auf Netlify produktiv getestet.
- Desktop und Handy wurden automatisiert in Chromium anhand der Original-HTML/CSS und des Client-JavaScripts geprüft; ein Test auf physischen Android- und iOS-Geräten steht noch aus.
- Die externen Wikimedia-Bilder benötigen Internetzugang. Ihr tatsächliches Laden aus einem live deployten Netlify-Kurs kann erst auf der Ziel-Site abschließend geprüft werden.
- Browser-Druckdialog / PDF-Speicherung ist browserabhängig. Druckausgabe in Safari und iOS kann abweichen.

## Fachliche Grundlage

Die Inhalte folgen der bereitgestellten Präsentation **„Grundlagen Modelle_2026_Skript.pptx“**: Modellbegriff und Original, fünf Zwecke, vier Modellarten, drei Merkmale, vier Grenzen und der Praxisfall verspäteter Kundenbestellungen. Zusätzlich werden die fachrichtungsbezogenen Bezüge des Informatik-Lehrplans 2026 in der Klassenstufe 11 berücksichtigt. Die Aufgaben verwenden bewusst neue Beispiele statt nur Folienfragen zu wiederholen.

## KI-Nachweis

Die Konzeption, Gestaltung und technische Überarbeitung dieses Kurses erfolgten am **04.12.2026** unter Nutzung von **ChatGPT (GPT-6, OpenAI)**. Das KI-Werkzeug wurde insbesondere zur Strukturierung von Kursinhalten sowie zur Erstellung und Überarbeitung von HTML, CSS und JavaScript eingesetzt. Eigene Diagramme wurden programmgestützt erstellt. Die fachliche und redaktionelle Prüfung sowie die abschließende Auswahl und Anpassung der Inhalte erfolgen durch die kurserstellende Lehrkraft. Die Kennzeichnung orientiert sich an den Empfehlungen der Universität Hamburg zum Umgang mit generativer KI.
