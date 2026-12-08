# RG Labs

Minimalistische, deutschsprachige Website für KI-Schulungen, einfachere Büroabläufe sowie Websites und kleine Tools für kleine Unternehmen. Quellcode der RG-Labs-Website. Die Website wurde noch nicht öffentlich bereitgestellt.

Die Startseite bietet zwei klare Wege: „Entwickeln lassen“ für Websites und Apps sowie „KI-Workshops“ zum Lernen und Ausprobieren. Weiter unten erklären zwei kurze Abschnitte die Angebote. Schwarz, Weiß, Grau, Wortmarke und Typografie bleiben erhalten. Keine zusätzlichen Abhängigkeiten oder externen Assets.

## Seitenstruktur

- `index.html`: Übersicht mit zwei Einstiegen, Erklärungen und Kontakt.
- `entwicklung.html`: Websites, Apps, digitale Tools und Projektablauf.
- `ki-workshops.html`: kurze Demo, Worktower, Gratisübung und 60-Minuten-Live-Workshop.
- `praxislabor.html`: spielbare Übung „Dreh die Entscheidung zurück“.

Die neue Seitenstruktur wurde ausschließlich lokal umgesetzt. Bestehende veröffentlichte Versionen wurden nicht verändert.

## Animationen

Die vorherige Animationsversion ist wiederhergestellt: seitliche Einflüge für Überschriften und Workshop-Texte, versetztes Hochgleiten der Leistungskarten und ein leichter Zoom der Demo. Die Animationen starten beim Eintritt in den sichtbaren Bereich und spielen nach erneutem Eintritt wieder ab. Der Einstieg erscheint einmal gestaffelt.

Die Hero-Vorschau bewegt sich leicht mit dem Scrollen; eine feine Fortschrittslinie unter der Navigation zeigt die Seitenposition. Die Demo-Tabs wechseln mit einem richtungsabhängigen 480-ms-Slide. Das Design und die Inhalte bleiben unverändert.

Die Umsetzung verwendet Web Animations API und IntersectionObserver ohne zusätzliche Abhängigkeiten. Bei reduzierter Bewegung werden die Animationen unterdrückt und laufende Animationen beendet. Tastaturfokus beendet eine zugehörige Einblendung ebenfalls sofort. Ohne JavaScript bleiben sämtliche Inhalte sichtbar.

## Lokal starten

Node.js ab Version 20. Keine zusätzlichen Abhängigkeiten, kein `npm install` nötig.

```sh
npm run dev
```

Die Website läuft unter http://127.0.0.1:4173. Nach Änderungen den Browser neu laden. Mit `Ctrl+C` den Server beenden. Ein anderer Port ist beispielsweise mit `PORT=4174 npm run dev` möglich.

## Prüfen und bauen

```sh
npm run check
npm run build
npm run preview
```

`check` prüft die JavaScript-Syntax. `build` kopiert ausschließlich Website-Dateien und Assets in `dist/`. `preview` bedient den Build unter derselben lokalen Adresse; vorher einen laufenden Entwicklungsserver beenden oder einen anderen Port wählen. Der Build benötigt keinen Server im späteren Hosting und lässt sich auch in einem Unterverzeichnis verwenden. Kein Linter ist installiert.

## Inhalte ändern

- Übersicht: `index.html`; Entwicklung: `entwicklung.html`; Workshops und vier Demo-Ansichten: `ki-workshops.html`.
- Gestaltung und dezente Einblendungen der Übersicht und Entwicklung: `assets/overview.css` und `assets/overview.js`.
- Farben, Abstände und responsive Darstellung: `styles.css`.
- Die originale weiße SVG-Wortmarke aus dem Starterpaket: `assets/rg-labs-logo.svg`. Sie erscheint auf dunklem Hintergrund. Die mitgelieferte schwarze Variante steht im Footer. Beide SVG-Dateien verwenden Pfade und benötigen keine installierte Schrift.
- Favicon: `assets/rg-labs-favicon.svg`.
- Kontaktadresse: ausschließlich `contactEmail` in `config.js`. Vorläufig ist die am 8. Dezember 2026 bestätigte Outlook-Adresse konfiguriert. `scripts/site-contact.mjs` setzt die Kontaktwege beim lokalen Ausliefern und beim Build in statisches HTML ein. E-Mail und WhatsApp funktionieren dadurch auch ohne JavaScript. Bei einem Adresswechsel genügt dieser eine Wert, anschließend neu bauen. Es gibt kein Kontaktformular.

Die Demo zeigt standardmäßig den Antwortentwurf neben der Originalanfrage. Sie enthält vorbereitete, erfundene Texte. Sie ruft keine KI auf, speichert keine Eingaben und versendet nichts. Ohne JavaScript bleiben sämtliche Beispiele lesbar. Mit JavaScript werden daraus Tabs: Klick, Tab-Taste, Links/Rechts sowie Pos1/Ende. Jede aktive Textansicht ist per Tab fokussierbar.

## Inhaltliche Grundlage

Übernommen wurden die passenden Teile des beigefügten Briefings und Starterpakets sowie die vom Inhaber im Chat bereitgestellten Seraphim-/Dot-Informationen. Kern: KI im Büroalltag, lokale kleine Betriebe und Handwerk, verständliche Schulungen, praktische Vorlagen und Website-Entwicklung. Der Workshop „60 Minuten, 3 Aufgaben“ beschreibt einen Einstieg, keine bereits belegte Kundenleistung. Keine Preise, Referenzen, Erfolgszahlen oder Zertifizierungen wurden erfunden.

Zugängliche Chats zur Umbenennung und bisherigen Website-Arbeit wurden gelesen. Eine vollständige Lektüre sämtlicher privater Chats oder ein separater Zugriff auf Dot fand nicht statt. Persönliche und fremde Projektinhalte wurden nicht in die Website übernommen.

## GitHub und Hosting

Zielrepository für den Quellcode: https://github.com/rg-ru/RG (öffentlich). GitHub Pages stellt die vorläufige Vorschau bereit.

`.github/workflows/pages.yml` baut die Website und veröffentlicht ausschließlich `dist/`. Der Workflow startet bei einem Push auf `main` oder manuell über **Actions → GitHub Pages preview → Run workflow**. Vorher unter **Settings → Pages → Build and deployment → Source** „GitHub Actions“ auswählen. Die Pfade funktionieren auch unter `/<repository>/`. Keine Domain oder CNAME-Datei ist erforderlich. HTTPS nach Einrichtung aktivieren und die erzeugte HTTPS-Adresse prüfen.

GitHub Free unterstützt Pages aus öffentlichen Repositories; für Pages aus privaten Repositories ist ein entsprechender kostenpflichtiger Tarif erforderlich. Auch eine Veröffentlichung aus einem privaten Repository ist nicht automatisch eine private Website. Ein öffentliches Repository macht auch die im Impressum enthaltene Anschrift und die Kontaktdaten öffentlich.

Wichtig: GitHub Pages ist laut Nutzungsgrenzen nicht als kostenloses Hosting zum Betrieb eines Onlinegeschäfts oder für vorrangig auf kommerzielle Transaktionen gerichtete Websites erlaubt. Eine bloße Bezeichnung als Vorschau ändert diese Vorgaben nicht. Vor einem öffentlichen Einsatz der Firmenwebsite ist die Eignung zu klären; für den späteren Betrieb ist ein kommerziell geeigneter Hoster vorzuziehen. GitHub kann unabhängig davon als Code-Repository dienen.

Die Datenschutzerklärung ist auf GitHub Pages zugeschnitten. Bei einem anderen Hoster muss der Hostingabschnitt vor Veröffentlichung angepasst werden. Eine Domainänderung allein verändert den Hoster nicht.

Quellen, geprüft am 8. Dezember 2026:

- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement

## Durchgeführte Prüfungen

- JavaScript-Syntaxprüfung und statischer Build erfolgreich.
- HTML-Verschachtelung, genau eine H1, eindeutige IDs, Sprungziele und Logo-/Favicon-Dateien im Quellverzeichnis und Build geprüft.
- Lokale Seite antwortet mit HTTP 200.
- Im Browser bei 1440 px, 1024 px, 390 px und 320 px Breite geprüft: keine horizontale Überbreite, Logos geladen, Navigation und Beispiel-CTA führen zu den jeweiligen Abschnitten.
- Demo-Wechsel per Klick, Pfeiltaste, Pos1/Ende, ausgewählter Tab und genau ein sichtbares Panel geprüft. Fokusrahmen sichtbar.
- Kontakt-Platzhalter und Footer geprüft. Keine Fehler oder Warnungen in der Browserkonsole während dieser Prüfung.
- Die bisherigen zeitgesteuerten Animationen bleiben erhalten und wurden auf die ergänzten Workshop-Überschriften und Fragen erweitert.
- Kein Screenreader-Test und kein Lighthouse-Audit durchgeführt.


## Prüfung der überarbeiteten unteren Bereiche

- Einstieg und Navigation bis zum Abschnitt Leistungen im HTML bytegenau mit dem vorherigen Stand verglichen. Die neuen CSS-Regeln betreffen die unteren Abschnitte; die Hero-Animationen bleiben erhalten.
- Desktop bei 1440 px, Tablet bei 1024 px sowie Mobilansichten mit 390 px und 320 px im Browser geprüft. Kein horizontaler Überlauf.
- Workshop-Sprungziel, Vergleichsdemo mit Antwort als Startansicht und Wechsel zu Nachfassen per Pfeiltaste geprüft.
- FAQ per Eingabetaste geöffnet und geschlossen. Keine externen Dienste oder zusätzlichen Abhängigkeiten.
- Kontakt-Platzhalter und Footer geprüft; keine Fehler oder Warnungen in der Browserkonsole während dieser Prüfung.

## Rechtliche Seiten – aktueller Stand

Impressum und Datenschutz enthalten die bestätigten Betreiber- und Kontaktdaten. Bestätigt am 8. Dezember 2026: keine Registereintragung, keine USt-IdNr./W-IdNr.; normales WhatsApp; Löschung erledigter Kontaktanfragen spätestens nach sechs Monaten, soweit keine Aufbewahrungspflichten bestehen. Der Anbieter ist Dan Siemens; RG Labs ist die Geschäftsbezeichnung eines Projekts im Aufbau. Keine Rechtsform oder Registernummer wird erfunden.

Die öffentlichen Entwurfsbanner und internen Klärungsfragen wurden entfernt. Die Rechtsseiten behalten `noindex, nofollow`; das verhindert keinen Zugriff und garantiert keinen Ausschluss aus Suchmaschinen.

Der Hostingabschnitt nennt GitHub Pages, Sicherheitsprotokollierung von IP-Adressen, die fehlende veröffentlichte feste Pages-Protokollfrist und internationale Datenverarbeitung. Es wurde keine unbelegte Sieben-Tage-Frist oder EU-only-Verarbeitung zugesichert. Kontaktdaten werden beim Build statisch eingesetzt und funktionieren ohne JavaScript.

Die Website selbst setzt keine Cookies, nutzt keine externen Fonts, kein Tracking und kein Kontaktformular. WhatsApp wird ausschließlich beim Anklicken eines gewöhnlichen externen Links aufgerufen. Es wird keine Nachricht automatisch versendet.

Vor echtem Geschäftsbetrieb bleiben die nötige Anmeldung, die nicht abschließend geklärte Nutzbarkeit des Namens RG Labs sowie geeignete Dienstleisterverträge und die tatsächliche geschäftliche Nutzung des privaten Outlook-/WhatsApp-Kontos zu klären. Der Text allein richtet keine Löschautomatik in Outlook oder WhatsApp ein; die bestätigte Löschregel muss im Betrieb umgesetzt werden. Die Seiten sind keine abschließende rechtliche Freigabe.

Quellen für die rechtlichen Angaben:

- https://www.gesetze-im-internet.de/ddg/__5.html
- https://www.gesetze-im-internet.de/vsbg/__36.html
- https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX%3A32016R0679
- https://www.microsoft.com/de-de/privacy/privacystatement
- https://www.whatsapp.com/legal/privacy-policy-eea

## Worktower – lokaler Workshop 01

Worktower ersetzt die bisherige einfache Prompt-Übung durch ein frei veränderbares Prozessmodell. Die Erweiterung wurde nur lokal umgesetzt; kein Upload oder Deployment wurde ausgelöst.

Unter http://127.0.0.1:4173/ki-workshops.html#ki-workshops entsteht ein Ablauf mit vier Etagen: Eingang, Verstehen, Entscheiden und Ausgang. Jede Etage hat zwei Einstellungen, insgesamt also 16 Konfigurationen. Vier fiktive Kundenfälle prüfen Flächenbedeutung/fehlende Angaben, eingeschleuste Rabatt-Anweisungen, unnötige private Daten und einen vollständigen Auftrag.

Ein Test zeigt den konkreten Eingabetext, die Verarbeitungsschritte, Quellen in einer Belegkarte, den Antwortentwurf und drei Prüfungen pro Fall. Fehler führen direkt zur passenden Etage. Einstellungen ändern das Ergebnis tatsächlich. Nach einer Änderung sind alte Testergebnisse ausdrücklich ungültig; für den vollständigen Abschluss ist ein neuer Stresstest über alle vier Fälle nötig. Der erste Stresstest wird mit dem späteren Ergebnis verglichen. Ein Bauplan kann anschließend angesehen und kopiert werden.

Die Berechnung nutzt feste Rechenregeln. Der fiktive Preis von 12 € pro m² ist ausschließlich Lernmaterial, kein Marktpreis und kein echtes Angebot. Auch der simulierte ungeprüfte Ausgang versendet nichts. Die Fälle und ihre Ergebnisse sind ein deterministisches Lehrmodell, kein Nachweis für das Verhalten oder die Sicherheit eines realen Sprachmodells.

Dateien:

- `workshops/content.js`: Fälle, Quellen und Etagen mit Lernkonzepten.
- `workshops/engine.js`: von der Oberfläche getrennte Simulation und Bauplan-Export.
- `workshops/workshops.js`: Oberfläche, Navigation, Fokus, Testzustand und Kopieren.
- `workshops/workshops.css`: Layout mit drei Spalten am Desktop; am Handy wechseln Tabs zwischen Fall, Aufbau und Ergebnis.
- `tests/worktower.test.mjs`: acht Prüfungen einschließlich aller 16 Konfigurationen, Quellenschutz, Datenfilter, Berechnungen, Zustandsunveränderlichkeit und Export.

Start: `npm run dev`. Prüfen: `npm run check`, `npm test`, `npm run build`.

Keine Framework-Abhängigkeiten, Live-KI, API-Schlüssel, Konten oder zusätzlichen Netzwerkaufrufe der Übung. Manifest und Offline-Service-Worker können später ergänzt werden; gegenwärtig wird kein Offline-Cache registriert. Fälle, Einstellungen und Testergebnisse bleiben im Arbeitsspeicher. Nur abgeschlossene Workshop-IDs werden lokal unter `rg-labs-workshops-completed-v1` gespeichert. Gesperrter Speicher blockiert die Übung nicht.

Geprüft im Browser: Ausgangsentwurf mit Fehltests, Reparatursprünge und Fokus, erneute Prüfung nach Änderungen, alle vier bestandenen Fälle, Belegkarte, herausgefilterte private Angaben, Bauplan und Neustart. Mobilansichten mit 320 und 390 Pixeln ohne horizontalen Überlauf; Desktop mit 1440 Pixeln; Tastaturnavigation der Tabs und Einstellungen; keine Konsolenfehler. Reduzierte Bewegung und blockierter Speicher wurden in einer isolierten QA-Seite simuliert. Der an die Clipboard-API übergebene Text wurde dort exakt mit dem Bauplan verglichen, außerdem die vollständige Textauswahl bei verweigertem Clipboard-Zugriff geprüft. Kein Test auf einem physischen iPhone/Safari und kein Screenreader-Test.

## Praxislabor: „Dreh die Entscheidung zurück“

`praxislabor.html` wurde neu angelegt und im bestehenden Workshop-Bereich der Startseite als Gratisübung verlinkt. Die kurze Terrassen-Demo und der 60-Minuten-Live-Workshop wurden bytegenau mit dem bisherigen Stand verglichen und unverändert gelassen. Worktower bleibt ebenfalls erhalten. Nichts wurde veröffentlicht oder auf GitHub hochgeladen.

Lokale URL: http://127.0.0.1:4173/praxislabor.html. Start mit `npm run dev`. Die Seite ist auch im Produktions-Build enthalten (`npm run build`, danach `npm run preview`; gegebenenfalls einen anderen Port wählen).

Die erste Regel bestätigt Termine ausschließlich per Nachricht. Lea und Sam erhalten so denselben Freitagstermin, während Leas Dienstagstermin im Kalender bleibt. Der erste widersprüchliche Schritt wird im Ereignisverlauf ausdrücklich markiert. „Fehlerstelle zeigen“ führt zu diesem Eintrag.

„Zur Entscheidung zurück“ stellt Chat, Kalender und Ereignisverlauf exakt wieder her. Die folgenden Anfragen und ihre Reihenfolge bleiben identisch. Nur die Regel kann geändert werden. Bei „Erst im Kalender umbuchen, dann bestätigen“ wird Lea atomar auf Freitag verschoben; erst danach darf sie eine Zusage erhalten. Sam bekommt keine zweite Zusage für diesen Platz. Die ursprünglichen und neuen Endstände werden unabhängig gespeichert und nebeneinander verglichen.

Der optionale Fehlertest simuliert einen nicht speicherbaren Kalender. In diesem Test schlagen sowohl Leas Umbuchung als auch Sams anschließender Reservierungsversuch fehl. Der bisherige Kalendereintrag bleibt bestehen. Beide Fälle bleiben intern offen; es entstehen keine ausgehenden Terminzusagen.

Trennung der Umsetzung:

- `workshops/rewind/scenario.js`: Beispielszenario, Nachrichten, Regeln, Ereignisreihenfolgen und kopierbare Vorlage.
- `workshops/rewind/engine.js`: reine Zustandsfunktionen, atomare Kalenderoperationen und Konsistenzprüfung.
- `workshops/rewind/ui.js`: Abspielen, Pause, Einzelschritt, Überspringen, Zurückspulen, Vergleich und Kopieren.
- `workshops/rewind/rewind.css`: responsive Darstellung und Bewegung.
- `tests/rewind.test.mjs`: neun Tests für Ausgangspunkt, Doppelzusage, Bruchpunkt, Reihenfolge, atomare Änderungen, Fehlerfall und identische Eingänge.

Es gibt keine Live-KI, E-Mail-Abfrage, Kalenderintegration oder echten Versand. Die neue Übung nutzt weder Local Storage noch Tracking; alle Laufzustände bleiben im Arbeitsspeicher. Ein Neuladen oder „Neu starten“ setzt sie zurück. Vor einer echten Anwendung müssen insbesondere Speicherbestätigung und konkurrierende Buchungen im tatsächlichen Kalendersystem geprüft werden.

Geprüft:

- Einstieg über den Startseitenlink, erster Konfliktlauf, Pause/Einzelschritt und sofortiger Ergebnis-Sprung.
- Exakte Gleichheit der sichtbaren Kalender-, Chat- und Verlaufsdaten nach dem Zurückspulen mit dem ersten Ausgangspunkt.
- Erneuter Mail-Lauf erzeugt denselben Fehler; Regelwechsel verhindert Doppelzusage und gibt Dienstag frei.
- Erzwungener Speicherfehler erzeugt keine ausgehenden Nachrichten und hält die Fälle offen.
- Gegenüberstellung beider Verläufe, korrekt übergebener Clipboard-Text und vollständig markierter Text bei verweigertem Clipboard-Zugriff. Das exakte Clipboard-Argument wurde in einer isolierten QA-Seite erfasst; es werden keine QA-Overrides ausgeliefert.
- Neustart, Tastaturbedienung sowie 320- und 390-Pixel-Ansichten ohne horizontalen Überlauf. Desktop zeigt Chat und Kalender nebeneinander, mobil stehen die Bereiche untereinander.
- Reduzierte Bewegung in einer isolierten Testseite simuliert: alle Ergebnisse sofort und ohne Animation erreichbar.
- Automatisches Abspielen beider Regeln im tatsächlich ausgelieferten Produktions-Build, keine Browser-Konsolenfehler. Entwicklungs- und Produktionsserver liefern HTML, Module, Stylesheet und Logo mit HTTP 200; lokale Links und Anker sind gültig.
- `npm run check`, alle 17 Tests und `npm run build` erfolgreich. Kein physischer iPhone-/Safari-Test und kein Screenreader-Test.

## Prüfung der neuen Übersicht

- Zwei Einstiege im Browser geöffnet; Entwicklung, Kontakt, Workshop und Gratisübung erreichbar.
- Startseite bei 1440, 390 und 320 Pixeln geprüft: beide Hauptoptionen im ersten Bildschirm und keine horizontale Überbreite. Scrollabschnitt am Handy geprüft.
- Kurze Demo und 60-Minuten-Live-Workshop unverändert übernommen.
- Syntaxprüfung, 17 Simulationstests und Produktions-Build erfolgreich. Lokale Links, Assets und Sprungziele der sechs gebauten HTML-Seiten geprüft.

## Datenschutzabgleich vor Upload

Die aktuelle Übung greift nicht mehr auf Local Storage zu. Abschlussstatus und Entscheidungen bleiben ausschließlich im Arbeitsspeicher des geöffneten Tabs. Datenschutzhinweise wurden daran angepasst; der Ort wird vollständig als Korschenbroich (Glehn) angegeben. Frühere Abschnitte über dauerhaft gespeicherten Abschlussstatus beschreiben den bisherigen Stand.

## Geführter Einstieg in die Übungen

Worktower startet mit einer kurzen Einführung in den fiktiven Malerbetrieb. Drei Szenen erklären Betrieb, Flächenfalle und Aufgabe. Danach führen vier Entscheidungen durch Datenauswahl, Quellenprüfung, Rückfragen und Freigabe. Die Auswirkungen wechseln direkt mit der Auswahl. Ein antippbares Zimmer erklärt Boden- und Wandfläche. Der anschließende Test verwendet die bestehende Regel-Engine für alle vier Fälle. Riskante Entscheidungen können gezielt überarbeitet werden; Vorlage und freies Labor bleiben erreichbar.

Die Fahrradwerkstatt erklärt Kalender, Anfragen und Experiment vor der bisherigen Simulation. Eine Mitdenkfrage bereitet auf den Unterschied zwischen Chat und Kalender vor. Beide Einführungen sind überspringbar, manuell steuerbar und optional automatisch abspielbar. Bei reduzierter Bewegung starten sie ohne automatische Wechsel; Tastaturnavigation stoppt laufende Wechsel. Es gibt keine neue Speicherung oder Netzwerkanfrage.

Inhalte: `workshops/guide-content.js` und `workshops/rewind/intro-content.js`. Oberfläche: `workshops/guide.js`, `workshops/guide.css` und `workshops/rewind/intro.js`. Regel-Logik bleibt in den bestehenden Engines. Diese Überarbeitung wird auf ausdrücklichen Wunsch des Inhabers als vorläufige GitHub-Pages-Version veröffentlicht.

Browserprüfung: Einführung, Pause, Szenenauswahl und Überspringen; Zimmer-Hotspots; beide Datenauswahlen; sichere Entscheidungen mit 4/4 Prüffällen; riskante Entscheidungen mit 0/4 und Rücksprung zur passenden Regel; Kopieren; Übergang ins freie Labor; Fahrradwerkstatt mit Mitdenkfrage und anschließendem Doppelzusage-Lauf. Bei 390 und 320 Pixeln keine horizontale Überbreite. JavaScript-Konsole ohne Fehler.

## Workshop als Einstieg in Arbeitsabläufe

Die Workshop-Seite positioniert das Angebot unter „Mit KI Routinearbeit automatisieren.“ als Einstieg in eine eigene Betriebsroutine. Ein anklickbarer Ablauf zeigt Kundenanfrage → KI-Vorbereitung → Prüfung von Preis und Termin durch das Team. Der Live-Workshop umfasst Routinenwahl, Regeln und Zuständigkeit, Beispieldaten sowie den Vergleich des Aufwands vorher und nachher. Eine kopierbare Vorlage enthält Auslöser, KI-Aufgabe, Freigabe und zuständige Person.

Das Praxislabor bleibt die kostenlose Probe einer geänderten Freigaberegel; anschließend führt „Mit Dan sprechen“ zum Kontakt. Der mögliche Zeit- und Kostennutzen wird als betriebsabhängig erklärt. Einrichtung, Prüfung, Nacharbeit, Toolkosten und Pflege sind Teil der Betrachtung; es gibt keine garantierten Einsparungen. Eine spätere technische Anbindung wird separat besprochen.

Neue Darstellung und Interaktion: `workshops/offer.css` und `workshops/offer.js`. Browserprüfung: Ablauf-Tabs per Klick und Tastatur, Kopieren, Kontakt-Sprungziel sowie 390/320 Pixel ohne horizontale Überbreite. Konsole ohne Fehler. Diese inhaltliche Überarbeitung wird auf ausdrücklichen Wunsch des Inhabers auf GitHub Pages veröffentlicht.
