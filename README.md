# RG Labs

Minimalistische, deutschsprachige Website für KI-Schulungen, einfachere Büroabläufe sowie Websites und kleine Tools für kleine Unternehmen. Quellcode der RG-Labs-Website. Die Website wurde noch nicht öffentlich bereitgestellt.

Der unveränderte Einstieg zeigt eine Anfrage-/Ergebnis-Vorschau neben der Hauptbotschaft. Darunter folgen unterschiedlich aufgebaute Leistungsbereiche, ein Website-Konzept als Illustration und eine direkte Gegenüberstellung von Anfrage und Antwortentwurf. Der Workshop erklärt den Einstieg; native aufklappbare Fragen ergänzen die Orientierung vor dem Kontaktbereich. Die Vorschau verlinkt auf die interaktive Demo. Dezente Hover-Effekte beachten die Einstellung für reduzierte Bewegung. Keine zusätzlichen Abhängigkeiten oder externen Assets.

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

- Texte, Abschnitte und vier Demo-Ansichten: `index.html`.
- Farben, Abstände und responsive Darstellung: `styles.css`.
- Die originale weiße SVG-Wortmarke aus dem Starterpaket: `assets/rg-labs-logo.svg`. Sie erscheint auf dunklem Hintergrund. Die mitgelieferte schwarze Variante steht im Footer. Beide SVG-Dateien verwenden Pfade und benötigen keine installierte Schrift.
- Favicon: `assets/rg-labs-favicon.svg`.
- Kontaktadresse: ausschließlich `contactEmail` in `config.js`. Vorläufig ist die am 8. Dezember 2026 bestätigte Outlook-Adresse konfiguriert. `scripts/site-contact.mjs` setzt die Kontaktwege beim lokalen Ausliefern und beim Build in statisches HTML ein. E-Mail und WhatsApp funktionieren dadurch auch ohne JavaScript. Bei einem Adresswechsel genügt dieser eine Wert, anschließend neu bauen. Es gibt kein Kontaktformular.

Die Demo zeigt standardmäßig den Antwortentwurf neben der Originalanfrage. Sie enthält vorbereitete, erfundene Texte. Sie ruft keine KI auf, speichert keine Eingaben und versendet nichts. Ohne JavaScript bleiben sämtliche Beispiele lesbar. Mit JavaScript werden daraus Tabs: Klick, Tab-Taste, Links/Rechts sowie Pos1/Ende. Jede aktive Textansicht ist per Tab fokussierbar.

## Inhaltliche Grundlage

Übernommen wurden die passenden Teile des beigefügten Briefings und Starterpakets sowie die vom Inhaber im Chat bereitgestellten Seraphim-/Dot-Informationen. Kern: KI im Büroalltag, lokale kleine Betriebe und Handwerk, verständliche Schulungen, praktische Vorlagen und Website-Entwicklung. Der Workshop „60 Minuten, 3 Aufgaben“ beschreibt einen Einstieg, keine bereits belegte Kundenleistung. Keine Preise, Referenzen, Erfolgszahlen oder Zertifizierungen wurden erfunden.

Zugängliche Chats zur Umbenennung und bisherigen Website-Arbeit wurden gelesen. Eine vollständige Lektüre sämtlicher privater Chats oder ein separater Zugriff auf Dot fand nicht statt. Persönliche und fremde Projektinhalte wurden nicht in die Website übernommen.

## GitHub und Hosting

Zielrepository für den Quellcode: https://github.com/rg-ru/RG (privat). Der Pages-Workflow ist vorbereitet; die Website wurde noch nicht öffentlich bereitgestellt.

`.github/workflows/pages.yml` baut die Website und veröffentlicht ausschließlich `dist/`. Der Workflow startet manuell über **Actions → GitHub Pages preview → Run workflow**, nicht bei jedem Push. Vorher unter **Settings → Pages → Build and deployment → Source** „GitHub Actions“ auswählen. Die Pfade funktionieren auch unter `/<repository>/`. Keine Domain oder CNAME-Datei ist erforderlich. HTTPS nach Einrichtung aktivieren und die erzeugte HTTPS-Adresse prüfen.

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
