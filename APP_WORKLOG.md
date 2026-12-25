# App-Arbeitsstand

Zentrale Datei, um den bekannten App-Kontext, offene Fragen und unsere Änderungen
festzuhalten. Unbestätigte Angaben bleiben als Fragen markiert und werden nicht als
Anforderungen behandelt.

## Bekannter Stand

- **Produkt:** Öffentliche Website der Praxis für Logopädie Cora-Zoé Grube.
- **Technik:** Angular 21, TypeScript, eigenständige (standalone) Komponenten,
  Angular Router; Tailwind CSS ist eingebunden, das Styling liegt überwiegend in
  CSS-Dateien.
- **Seiten und Routen:**
  - `/` – Über mich
  - `/leistungen` – Therapieangebot
  - `/terminvergabe` – Informationen zu Ersttermin, Absagen, Kosten und Verordnungen
  - `/kontakt` – Kontaktdaten, Praxisadresse, Anfahrt und tierischer Hinweis
  - `/impressum` – Impressumsangaben
  - `/datenschutz` – Datenschutzerklärung (Hosting und E-Mail: IONOS; bei Änderungen
    an Anbietern, Cookies, Tracking oder Formularen anpassen)
- **Bedienung:** Gemeinsame Kopfnavigation; im Footer stehen die Links zu Impressum
  und Datenschutz.
  Terminanfragen werden auf der
  Kontaktseite über Telefon oder E-Mail angestoßen; ein Online-Buchungsablauf ist im
  bisher geprüften Anwendungscode nicht erkennbar.
- **Darstellung:** Deutsche Inhalte, Praxislogo und Praxis-/Personenfoto; globale
  Styles enthalten responsive Anpassungen, sichtbare Tastaturfokusse und Regeln für
  reduzierte Bewegung.
- **Projektbefehle:** `npm start` startet `server.js`; `npm run build` erstellt den
  Produktionsbuild; `npm test` führt die Tests aus.
- **Tests:** Bisher ist ein App-Test sichtbar, der gemeinsame Navigation und
  ausgewählte Inhalte der Routen prüft.
- **Inhaltlicher Hinweis zur Aktualität:** Die Über-mich-Seite nennt eine
  Praxiseröffnung im Jahr 2027. Ob diese Angabe weiterhin aktuell ist, ist offen.

## Was vor bzw. während Änderungen noch zu klären ist

- [ ] Was ist das konkrete Ziel der nächsten Änderung und woran erkennen wir, dass
  sie gelungen ist?
- [ ] Wer sind die wichtigsten Besucherinnen und Besucher, und welche Aufgaben
  sollen sie auf der Website zuerst erledigen können?
- [ ] Welche Angaben zu Eröffnung, Leistungen, Kosten, Absagen, Kontaktdaten und
  Praxisstandort sind verbindlich und wer bestätigt deren Richtigkeit?
- [ ] Soll die Terminvergabe weiterhin telefonisch/per E-Mail erfolgen oder ist
  eine Online-Buchung bzw. ein Formular gewünscht?
- [ ] Gibt es gewünschte Änderungen an Gestaltung, Tonalität, Sprache oder
  Barrierefreiheit, und welche Geräte/Bildschirmgrößen sind besonders wichtig?
- [ ] Wo wird die Website veröffentlicht (Domain/Hosting), und sind Integrationen
  wie Backend, Karten, Analytics oder ein Kontaktformular vorgesehen?
- [ ] Datenschutzerklärung vor Veröffentlichung rechtlich prüfen lassen, den
  Auftragsverarbeitungsvertrag mit IONOS abschließen und die Speicherdauer der
  Server-Protokolle (7 Tage) im IONOS-Vertrag bestätigen.
- [ ] Impressum vor Veröffentlichung rechtlich prüfen lassen: zuständige
  Aufsichtsbehörde und ggf. Kammerzugehörigkeit klären; Beschäftigtenzahl am
  31.12. des Vorjahres sowie Bereitschaft und etwaige Verpflichtung zur
  Verbraucherschlichtung klären.

## Änderungsprotokoll

| Datum | Änderung | Betroffene Bereiche | Status / Hinweise |
| --- | --- | --- | --- |
| 2026-12-01 | Arbeitsdatei mit geprüftem App-Überblick, offenen Fragen und Protokoll angelegt. | `APP_WORKLOG.md` | Erledigt |
| 2026-12-01 | Einstiegsbereich auf „Über mich“ für Desktop verkleinert: Bild, englisches Zitat und Abstände reduziert, damit der Seiteninhalt früher sichtbar wird. | `src/app/pages/about/about.css` | Erledigt; mobile Anordnung beibehalten |
| 2026-12-01 | Nach Rückmeldung den Desktop-Einstieg nochmals deutlich verkleinert; Mindesthöhe entfernt und Bild, Zitat sowie Abstände weiter reduziert. | `src/app/pages/about/about.css` | Erledigt; mobile Anordnung beibehalten |
| 2026-12-01 | Alle Footer-Links außer „Impressum“ entfernt; Praxisname bleibt als nicht verlinkter Text stehen. | `src/app/app.html`, `src/app/app.spec.ts` | Erledigt; Kopfnavigation unverändert |
| 2026-12-01 | Impressum um bestätigte Inhaber-, Kontakt- und Berufsangaben sowie Links zu Berufsregelungen ergänzt. | `src/app/pages/imprint/`, `src/app/app.spec.ts` | Angaben zu Aufsicht/Kammer und Verbraucherschlichtung offen; rechtliche Prüfung vor Veröffentlichung erforderlich |
| 2026-12-12 | Linken Listenabstand in den Blöcken „Was Sie zum ersten Termin mitbringen sollten“ und „Kosten und Zuzahlungen“ entfernt. | `src/app/pages/appointments/appointments.css` | Erledigt |
| 2026-12-12 | Telefonnummer und E-Mail-Adresse auf der Kontaktseite als `tel:`- und `mailto:`-Links umgesetzt. | `src/app/pages/contact/contact.html`, `src/app/app.spec.ts` | Erledigt |
| 2026-12-12 | Artikel „Therapeuten im Umfeld“ mit den beiden genannten Praxen und Adressen am Ende der Kontaktseite ergänzt. | `src/app/pages/contact/contact.html`, `src/app/app.spec.ts` | Erledigt |
| 2026-12-12 | Praxen im Kontakt-Artikel abhängig von der Bildschirmausrichtung angeordnet: im Querformat nebeneinander, im Hochformat untereinander. | `src/app/pages/contact/contact.css` | Erledigt |
| 2026-12-12 | Praxisname im Header größer und fett formatiert, damit er deutlicher hervortritt. | `src/app/app.css` | Erledigt |
| 2026-12-12 | Header-Praxisname nach Rückmeldung auf die Größe der Artikelüberschriften angehoben. | `src/app/app.css` | Erledigt; responsive Darstellung geprüft |
| 2026-12-12 | Überschrift „Über mich“ auf die Größe der Kontakt-Artikelüberschriften angepasst und den Strich darüber entfernt. | `src/app/pages/about/about.html`, `src/app/pages/about/about.css` | Erledigt |
| 2026-12-12 | Überschrift „Über mich“ auf Wunsch vollständig entfernt und den Abstand vor dem Beschreibungstext angepasst. | `src/app/pages/about/about.html`, `src/app/pages/about/about.css` | Erledigt |
| 2026-12-12 | Spruch rechts auf der „Über mich“-Seite kleiner als das englische Zitat formatiert; Größen auch im mobilen Layout angepasst. | `src/app/pages/about/about.css` | Erledigt |
| 2026-12-12 | Linie unter dem rechten Spruch auf der „Über mich“-Seite entfernt. | `src/app/pages/about/about.html`, `src/app/pages/about/about.css` | Erledigt |
| 2026-12-12 | Weiße Ellipse im oberen Hintergrund und den Schatten am Foto auf der „Über mich“-Seite entfernt. | `src/app/pages/about/about.css` | Erledigt |
| 2026-12-12 | Hellblauen Kreis hinter dem rechten Spruch um 10 % vergrößert. | `src/app/pages/about/about.css` | Erledigt |
| 2026-12-12 | 128×128-Favicon aus dem neuen Logo erzeugt und in der HTML-Kopfzeile eingebunden. | `public/images/favicon.png`, `src/index.html` | Erledigt |
| 2026-12-12 | Header-Logo durch die bereitgestellte Grafik ersetzt; optimierte Bilddatei ergänzt und andere Logo-Verwendungen unverändert gelassen. | `src/app/app.html`, `src/app/app.css`, `public/images/logo_original_ohneText.png` | Erledigt |
| 2026-12-12 | Im oberen „Leistungen“-Block ein Sprechblasen-Icon und den kurzen Strich unter der Überschrift ergänzt, passend zum Hausbesuche-Block. | `src/app/pages/services/services.html`, `src/app/app.spec.ts` | Erledigt |
| 2026-12-12 | Erklärungstext und Störbild-Liste in den „Leistungen“-Block verschoben; anschließenden Hinweistext außerhalb belassen und vergrößert. | `src/app/pages/services/services.html`, `src/app/pages/services/services.css`, `src/app/app.spec.ts` | Erledigt |
| 2026-12-12 | Icon im oberen Leistungsblock oben statt vertikal zentriert ausgerichtet. | `src/app/pages/services/services.html`, `src/app/pages/services/services.css` | Erledigt; Hausbesuche-Block unverändert |
| 2026-12-12 | Anfahrtsskizze als anklickbare Vorschau mit nativem Vergrößerungsdialog im Adressblock ergänzt; OSM-/ODbL-Quellenhinweise verlinkt. | `src/app/pages/contact/contact.html`, `src/app/pages/contact/contact.css`, `public/images/anfahrtsskizze.png`, `src/app/app.spec.ts` | Erledigt |
| 2026-12-12 | Adresse und Anfahrtsskizze im Querformat nebeneinander angeordnet; Hochformat bleibt untereinander. | `src/app/pages/contact/contact.html`, `src/app/pages/contact/contact.css` | Erledigt |
| 2026-12-12 | Praxisname im Adressblock nicht mehr fett dargestellt. | `src/app/pages/contact/contact.html` | Erledigt |
| 2026-12-12 | Vorschau der Anfahrtsskizze im Adressblock verkleinert; die vergrößerte Ansicht bleibt unverändert. | `src/app/pages/contact/contact.css` | Erledigt |

### Eintragsvorlage

| Datum | Änderung | Betroffene Bereiche | Status / Hinweise |
| --- | --- | --- | --- |
| YYYY-MM-DD | Kurzbeschreibung | Dateien/Seiten/Funktionen | Geplant / In Arbeit / Erledigt |
