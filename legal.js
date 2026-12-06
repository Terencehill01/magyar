/* Rechtstexte: Datenschutzerklärung und Nutzungsbedingungen (DE / EN / SR).
   Kontaktdaten nur hier ändern. LEGAL_VERSION erhöhen, wenn sich die Nutzungsbedingungen wesentlich ändern
   (dann müssen alle Nutzer beim nächsten Start neu zustimmen). */
"use strict";
const KONTAKT = {
  name: "Andreas Venohr",
  ort: { de: "Serbien", en: "Serbia", sr: "Srbija" },
  email: "[Kontakt-E-Mail]",        // ← hier die neue Kontakt-E-Mail eintragen
};
const LEGAL_VERSION = 1;
const LEGAL_STAND = { de: "1. Dezember 2026", en: "1 December 2026", sr: "1. decembar 2026." };

const RECHT = {
  datenschutz: {
    titel: { de: "Datenschutzerklärung", en: "Privacy Policy", sr: "Politika privatnosti" },
    de: () => `
<p><i>Stand: ${LEGAL_STAND.de}</i></p>
<h3>1. Verantwortlicher</h3>
<p>${KONTAKT.name}, ${KONTAKT.ort.de}<br>E-Mail: ${KONTAKT.email}</p>
<h3>2. Das Wichtigste in Kürze</h3>
<ul><li>Kein Benutzerkonto, keine Registrierung.</li><li>Keine Werbung, kein Tracking, keine Analyse-Tools.</li><li>Dein Lernfortschritt bleibt auf deinem Gerät.</li><li>Ich verkaufe oder teile keine Daten.</li></ul>
<h3>3. Daten auf deinem Gerät</h3>
<p>Die App speichert im lokalen Speicher deines Geräts: Lernfortschritt (Ergebnisse, XP, Tage-Serie), Einstellungen (z. B. männliche/weibliche Sprachformen, Sprechtempo) sowie Datum und Version deiner Zustimmung zu den Nutzungsbedingungen. Diese Daten bleiben auf deinem Gerät; während der Testphase werden nur die in Abschnitt 4a genannten Angaben übertragen. Du kannst sie jederzeit löschen: in der App unter <b>Einstellungen → Fortschritt zurücksetzen</b>, durch Deinstallieren der App oder durch Löschen der Browserdaten (Web-Version).</p>
<h3>4. Verbindungsprüfung beim Start</h3>
<p>Bei jedem Start ruft die App eine kleine Konfigurationsdatei ab, um zu prüfen, ob die App-Version aktuell und freigegeben ist. Diese Datei – und die Web-Version der App – wird über <b>GitHub Pages</b> bereitgestellt (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Dabei werden technisch notwendige Verbindungsdaten übertragen (IP-Adresse, Zeitpunkt, Geräte- bzw. Browserinformationen), die GitHub zur Auslieferung und zur Sicherheit verarbeitet; GitHub kann diese Daten auch in den USA verarbeiten. Ich selbst werte diese Daten nicht aus. Zweck: Funktionsfähigkeit und Schutz vor Missbrauch der App. Rechtsgrundlage: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO bzw. die entsprechende Regelung des serbischen Datenschutzgesetzes ZZPL). Weitere Informationen: Datenschutzerklärung von GitHub (docs.github.com/site-policy/privacy-policies).</p>
<h3>4a. Testphase: Einladungscode und Nutzungsstatistik</h3>
<p>Während der Testphase ist die App nur mit einem persönlichen Einladungscode nutzbar. Damit der Code nicht beliebig weitergegeben werden kann und damit ich die App verbessern kann, sendet die App an einen eigenen Server (Cloudflare Workers, Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA): deinen Einladungscode, eine zufällige Gerätekennung (ohne Bezug zu deinem Namen oder Gerät), den Gerätetyp (z. B. „iPhone“), die App-Version, den Zeitpunkt des App-Starts sowie erledigte Lernschritte und Testergebnisse (z. B. „Modul 3 · Test · 85 %“). Aus der Verbindung wird dabei die ungefähre Region (Land, Stadt, auf ca. 10 km gerundet) ermittelt. <b>Deine IP-Adresse wird nicht gespeichert.</b> Ich weiß, welchem Tester ich welchen Code gegeben habe; die Daten sind dadurch dir zuordenbar. Zweck: Schutz vor unberechtigter Weitergabe, Verbesserung der App. Rechtsgrundlage: berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO bzw. ZZPL). Die Daten werden nach Ende der Testphase gelöscht, spätestens nach 12 Monaten. Du kannst jederzeit verlangen, dass ich deine Daten lösche – dann endet auch dein Testzugang.</p>
<h3>4b. Tägliche Erinnerung (freiwillig)</h3>
<p>Wenn du die tägliche Erinnerung einschaltest, speichert mein Server (Cloudflare, siehe 4a) die Push-Adresse, die dein Browser bzw. Gerät dafür erzeugt, die Zeitzone deines Geräts und die gewünschte Uhrzeit. Zugestellt wird die Nachricht über den Push-Dienst deines Browsers bzw. Geräts (z. B. Apple, Google oder Mozilla); sie ist verschlüsselt, sodass dieser Dienst den Inhalt nicht lesen kann. Ob du an einem Tag schon geübt hast, prüft der Server anhand der in 4a genannten Lernschritte. Auf dem iPhone wird beim Umzug auf den Home-Bildschirm dein Lernfortschritt kurz auf dem Server hinterlegt und bei der Übernahme gelöscht, spätestens nach 2 Stunden. Rechtsgrundlage: deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Du kannst die Erinnerung jederzeit unter Einstellungen ausschalten; die Push-Adresse wird dann gelöscht.</p>
<h3>4c. KI-Übungen (freiwillig)</h3><p>Nur wenn du eine KI-Übung startest (freies Konsul-Gespräch, Handschrift mit KI prüfen) und vorher zustimmst: Deine Antwort bzw. das Foto und dein ungarischer Lebenslauf werden über unseren Server (Cloudflare) an Google Gemini (Google LLC) übermittelt und dort ausgewertet. Bei der kostenlosen Stufe kann Google die Eingaben zur Verbesserung seiner Dienste verwenden. Wir speichern nur die Anzahl der Anfragen pro Zugangscode (Missbrauchsschutz), nicht die Inhalte. Die Übungen sind freiwillig; alle anderen Teile der App funktionieren ohne KI.</p><h3>5. Mikrofon und Spracherkennung</h3>
<p>Das Mikrofon wird nur verwendet, wenn du auf die Mikrofon-Taste tippst und die Berechtigung erteilt hast. Die Sprachaufnahme wird nicht von mir empfangen oder gespeichert, sondern direkt vom Spracherkennungsdienst deines Geräts bzw. Browsers verarbeitet:</p>
<ul><li>Android-App: Spracherkennung des Geräts, in der Regel von <b>Google</b> (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland).</li><li>Web-Version: in Chrome ebenfalls Google, in Safari <b>Apple</b> (Apple Distribution International Ltd., Hollyhill Industrial Estate, Cork, Irland).</li></ul>
<p>Der Dienst gibt den erkannten Text an die App zurück. Dieser Text wird nur kurz für den Vergleich mit dem richtigen Satz verwendet und nicht gespeichert. Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), die du durch das Erteilen der Mikrofon-Berechtigung gibst. Du kannst sie jederzeit in den Einstellungen deines Geräts oder Browsers widerrufen. Ohne Mikrofon funktioniert die App weiterhin – nur ohne Sprechübungen. Für die Verarbeitung durch Google bzw. Apple gelten deren Datenschutzbestimmungen.</p>
<h3>6. Sprachausgabe</h3>
<p>Die App spricht die ungarischen Texte mit der Sprachausgabe deines Geräts vor (später ergänzt durch Sprachaufnahmen, die in der App enthalten sind). Beim Abspielen werden keine Daten an mich übertragen.</p>
<h3>7. Mindestalter</h3>
<p>Die App ist für Nutzer ab 13 Jahren bestimmt. Bist du jünger als 16 Jahre, nutze die Spracherkennung bitte nur mit Zustimmung deiner Eltern.</p>
<h3>8. Deine Rechte</h3>
<p>Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, eine Einwilligung jederzeit zu widerrufen. Da ich keine personenbezogenen Daten über dich speichere, betreffen diese Rechte vor allem die oben genannten Dienste (GitHub, Google, Apple). Wende dich bei Fragen an ${KONTAKT.email}. Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren – in Serbien beim <i>Poverenik za informacije od javnog značaja i zaštitu podataka o ličnosti</i> (poverenik.rs), in der EU bei der Behörde deines Wohnlandes.</p>
<h3>9. Änderungen</h3>
<p>Diese Datenschutzerklärung kann angepasst werden, wenn sich die App ändert. Die aktuelle Fassung findest du immer in der App unter Einstellungen → Rechtliches.</p>`,
    en: () => `
<p><i>Last updated: ${LEGAL_STAND.en}</i></p>
<h3>1. Controller</h3>
<p>${KONTAKT.name}, ${KONTAKT.ort.en}<br>Email: ${KONTAKT.email}</p>
<h3>2. Summary</h3>
<ul><li>No user account, no registration.</li><li>No ads, no tracking, no analytics tools.</li><li>Your learning progress stays on your device.</li><li>I do not sell or share any data.</li></ul>
<h3>3. Data on your device</h3>
<p>The app stores in your device's local storage: learning progress (results, XP, streak), settings (e.g. male/female word forms, speech speed) and the date and version of your acceptance of the Terms of Use. This data stays on your device; during the test phase only the information listed in section 4a is transmitted. You can delete it at any time: in the app under <b>Settings → Reset progress</b>, by uninstalling the app, or by clearing your browser data (web version).</p>
<h3>4. Connection check at start-up</h3>
<p>Each time it starts, the app downloads a small configuration file to check whether the app version is current and enabled. This file – and the web version of the app – is provided via <b>GitHub Pages</b> (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Technically necessary connection data is transmitted (IP address, time, device/browser information), which GitHub processes for delivery and security; GitHub may also process this data in the USA. I do not analyse this data myself. Purpose: proper operation and protection of the app against misuse. Legal basis: legitimate interest (Art. 6(1)(f) GDPR or the corresponding provision of the Serbian Law on Personal Data Protection, ZZPL). More information: GitHub Privacy Statement (docs.github.com/site-policy/privacy-policies).</p>
<h3>4a. Test phase: invitation code and usage statistics</h3>
<p>During the test phase the app can only be used with a personal invitation code. To prevent the code from being passed on and to improve the app, the app sends the following to my own server (Cloudflare Workers, Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA): your invitation code, a random device ID (not linked to your name or device), the device type (e.g. "iPhone"), the app version, the time the app was started, and completed learning steps and test results (e.g. "Module 3 · Test · 85 %"). The approximate region (country, city, rounded to approx. 10 km) is derived from the connection. <b>Your IP address is not stored.</b> I know which tester received which code, so the data can be linked to you. Purpose: preventing unauthorised sharing, improving the app. Legal basis: legitimate interest (Art. 6(1)(f) GDPR or the Serbian ZZPL). The data is deleted when the test phase ends, at the latest after 12 months. You can ask me to delete your data at any time – your test access then ends as well.</p>
<h3>4b. Daily reminder (optional)</h3>
<p>If you turn on the daily reminder, my server (Cloudflare, see 4a) stores the push address your browser or device creates for it, your device's time zone and the chosen time. The message is delivered via your browser's or device's push service (e.g. Apple, Google or Mozilla); it is encrypted, so this service cannot read its content. Whether you have already practised on a given day is checked using the learning steps listed in 4a. On iPhone, when moving the app to the Home Screen, your learning progress is briefly stored on the server and deleted once it has been transferred, at the latest after 2 hours. Legal basis: your consent (Art. 6(1)(a) GDPR). You can turn the reminder off at any time under Settings; the push address is then deleted.</p>
<h3>4c. AI exercises (optional)</h3><p>Only if you start an AI exercise (free consul conversation, AI handwriting check) and agree first: your answer or photo and your Hungarian CV are sent via our server (Cloudflare) to Google Gemini (Google LLC) for evaluation. On the free tier Google may use inputs to improve its services. We only store the number of requests per access code (abuse protection), not the content. These exercises are optional; everything else works without AI.</p><h3>5. Microphone and speech recognition</h3>
<p>The microphone is only used when you tap the microphone button and have granted permission. The recording is not received or stored by me; it is processed directly by the speech recognition service of your device or browser:</p>
<ul><li>Android app: the device's speech recognition, usually provided by <b>Google</b> (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland).</li><li>Web version: Google in Chrome, <b>Apple</b> in Safari (Apple Distribution International Ltd., Hollyhill Industrial Estate, Cork, Ireland).</li></ul>
<p>The service returns the recognised text to the app. This text is only used briefly to compare it with the correct sentence and is not stored. The legal basis is your consent (Art. 6(1)(a) GDPR), given by granting microphone permission. You can withdraw it at any time in your device or browser settings. The app keeps working without the microphone – just without speaking exercises. Processing by Google or Apple is subject to their privacy policies.</p>
<h3>6. Voice output</h3>
<p>The app reads Hungarian texts aloud using your device's text-to-speech (later supplemented by voice recordings included in the app). No data is transmitted to me when audio is played.</p>
<h3>7. Minimum age</h3>
<p>The app is intended for users aged 13 and over. If you are under 16, please only use speech recognition with your parents' consent.</p>
<h3>8. Your rights</h3>
<p>You have the right of access, rectification, erasure, restriction of processing, data portability and objection, and the right to withdraw consent at any time. As I do not store any personal data about you, these rights mainly concern the services named above (GitHub, Google, Apple). For questions, contact ${KONTAKT.email}. You may also lodge a complaint with a data protection authority – in Serbia the <i>Commissioner for Information of Public Importance and Personal Data Protection</i> (poverenik.rs), in the EU the authority of your country of residence.</p>
<h3>9. Changes</h3>
<p>This privacy policy may be updated when the app changes. The current version is always available in the app under Settings → Legal.</p>`,
    sr: () => `
<p><i>Poslednja izmena: ${LEGAL_STAND.sr}</i></p>
<h3>1. Rukovalac podacima</h3>
<p>${KONTAKT.name}, ${KONTAKT.ort.sr}<br>E-pošta: ${KONTAKT.email}</p>
<h3>2. Ukratko</h3>
<ul><li>Bez korisničkog naloga i bez registracije.</li><li>Bez reklama, bez praćenja, bez alata za analitiku.</li><li>Vaš napredak u učenju ostaje na vašem uređaju.</li><li>Ne prodajem i ne delim podatke.</li></ul>
<h3>3. Podaci na vašem uređaju</h3>
<p>Aplikacija u lokalnoj memoriji vašeg uređaja čuva: napredak u učenju (rezultate, XP, niz dana), podešavanja (npr. muški/ženski oblici reči, brzinu govora) kao i datum i verziju vašeg prihvatanja Uslova korišćenja. Ovi podaci ostaju na vašem uređaju; tokom test faze šalju se samo podaci navedeni u odeljku 4a. Možete ih obrisati u bilo kom trenutku: u aplikaciji pod <b>Podešavanja → Resetuj napredak</b>, deinstaliranjem aplikacije ili brisanjem podataka pregledača (veb verzija).</p>
<h3>4. Provera veze pri pokretanju</h3>
<p>Pri svakom pokretanju aplikacija preuzima malu konfiguracionu datoteku kako bi proverila da li je verzija aplikacije aktuelna i odobrena. Ova datoteka – kao i veb verzija aplikacije – dostupna je preko servisa <b>GitHub Pages</b> (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, SAD). Pri tome se prenose tehnički neophodni podaci o vezi (IP adresa, vreme, informacije o uređaju odnosno pregledaču), koje GitHub obrađuje radi isporuke i bezbednosti; GitHub te podatke može obrađivati i u SAD. Ja ove podatke ne analiziram. Svrha: ispravan rad i zaštita aplikacije od zloupotrebe. Pravni osnov: legitimni interes (čl. 6 st. 1 tač. f GDPR odnosno odgovarajuća odredba Zakona o zaštiti podataka o ličnosti – ZZPL). Više informacija: politika privatnosti servisa GitHub (docs.github.com/site-policy/privacy-policies).</p>
<h3>4a. Test faza: pozivni kod i statistika korišćenja</h3>
<p>Tokom test faze aplikacija se može koristiti samo uz lični pozivni kod. Da kod ne bi mogao da se prosleđuje i da bih poboljšao aplikaciju, aplikacija šalje mom serveru (Cloudflare Workers, Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, SAD): vaš pozivni kod, nasumičnu oznaku uređaja (bez veze sa vašim imenom ili uređajem), tip uređaja (npr. „iPhone“), verziju aplikacije, vreme pokretanja i završene korake učenja i rezultate testova (npr. „Modul 3 · Test · 85 %“). Iz veze se određuje približna regija (zemlja, grad, zaokruženo na oko 10 km). <b>Vaša IP adresa se ne čuva.</b> Znam kom testeru sam dao koji kod, pa se podaci mogu povezati sa vama. Svrha: zaštita od neovlašćenog prosleđivanja, poboljšanje aplikacije. Pravni osnov: legitimni interes (čl. 6 st. 1 tač. f GDPR, odnosno ZZPL). Podaci se brišu po završetku test faze, najkasnije posle 12 meseci. U svakom trenutku možete tražiti da obrišem vaše podatke – tada se završava i vaš test pristup.</p>
<h3>4b. Dnevni podsetnik (dobrovoljno)</h3>
<p>Ako uključite dnevni podsetnik, moj server (Cloudflare, vidi 4a) čuva push adresu koju vaš pregledač odnosno uređaj za to napravi, vremensku zonu uređaja i izabrano vreme. Poruka se isporučuje preko push servisa vašeg pregledača odnosno uređaja (npr. Apple, Google ili Mozilla); šifrovana je, tako da taj servis ne može da pročita sadržaj. Da li ste tog dana već vežbali, server proverava na osnovu koraka učenja navedenih u 4a. Na iPhone-u se pri prelasku na početni ekran vaš napredak kratko čuva na serveru i briše čim se preuzme, najkasnije posle 2 sata. Pravni osnov: vaš pristanak (čl. 6 st. 1 tač. a GDPR). Podsetnik možete u svakom trenutku isključiti u Podešavanjima; push adresa se tada briše.</p>
<h3>4c. KI vežbe (dobrovoljno)</h3><p>Samo ako pokreneš KI vežbu (slobodan razgovor s konzulom, provera rukopisa pomoću KI) i prethodno pristaneš: tvoj odgovor odnosno fotografija i tvoja biografija na mađarskom šalju se preko našeg servera (Cloudflare) servisu Google Gemini (Google LLC) na obradu. U besplatnoj verziji Google može koristiti unose za poboljšanje svojih usluga. Čuvamo samo broj upita po pristupnom kodu (zaštita od zloupotrebe), ne i sadržaj. Vežbe su dobrovoljne; sve ostalo radi bez KI.</p><h3>5. Mikrofon i prepoznavanje govora</h3>
<p>Mikrofon se koristi samo kada dodirnete dugme mikrofona i date dozvolu. Snimak govora ja ne primam niti čuvam; njega direktno obrađuje servis za prepoznavanje govora vašeg uređaja odnosno pregledača:</p>
<ul><li>Android aplikacija: prepoznavanje govora uređaja, po pravilu od kompanije <b>Google</b> (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irska).</li><li>Veb verzija: u pregledaču Chrome takođe Google, u pregledaču Safari <b>Apple</b> (Apple Distribution International Ltd., Hollyhill Industrial Estate, Cork, Irska).</li></ul>
<p>Servis vraća prepoznati tekst aplikaciji. Taj tekst se koristi samo kratko radi poređenja sa tačnom rečenicom i ne čuva se. Pravni osnov je vaš pristanak (čl. 6 st. 1 tač. a GDPR), koji dajete odobravanjem pristupa mikrofonu. Pristanak možete povući u bilo kom trenutku u podešavanjima uređaja ili pregledača. Aplikacija radi i bez mikrofona – samo bez vežbi govora. Na obradu od strane kompanija Google i Apple primenjuju se njihove politike privatnosti.</p>
<h3>6. Izgovor (zvuk)</h3>
<p>Srpski zvučni snimci su sastavni deo aplikacije (napravljeni pomoću servisa ElevenLabs). Pri reprodukciji se ne prenose nikakvi podaci. Ako neki snimak nedostaje, aplikacija koristi sintezu govora vašeg uređaja.</p>
<h3>7. Minimalni uzrast</h3>
<p>Aplikacija je namenjena korisnicima od 13 godina naviše. Ako ste mlađi od 16 godina, prepoznavanje govora koristite samo uz saglasnost roditelja.</p>
<h3>8. Vaša prava</h3>
<p>Imate pravo na pristup, ispravku, brisanje, ograničenje obrade, prenosivost podataka i prigovor, kao i pravo da u svakom trenutku povučete pristanak. Pošto ne čuvam lične podatke o vama, ova prava se pre svega odnose na gore navedene servise (GitHub, Google, Apple). Za pitanja se obratite na ${KONTAKT.email}. Takođe možete podneti pritužbu nadzornom organu – u Srbiji <i>Povereniku za informacije od javnog značaja i zaštitu podataka o ličnosti</i> (poverenik.rs), u EU nadležnom organu zemlje u kojoj živite.</p>
<h3>9. Izmene</h3>
<p>Ova politika privatnosti može se menjati kada se aplikacija menja. Aktuelna verzija je uvek dostupna u aplikaciji pod Podešavanja → Pravne informacije.</p>`,
  },

  agb: {
    titel: { de: "Nutzungsbedingungen", en: "Terms of Use", sr: "Uslovi korišćenja" },
    de: () => `
<p><i>Stand: ${LEGAL_STAND.de}</i></p>
<h3>1. Anbieter</h3>
<p>Die App „Beszélj magyarul – Sprich Ungarisch“ wird angeboten von ${KONTAKT.name}, ${KONTAKT.ort.de}, E-Mail: ${KONTAKT.email}.</p>
<h3>2. Leistung</h3>
<p>Beszélj magyarul ist eine kostenlose Lern-App zum Erlernen der ungarischen Sprache bis etwa Niveau B2 für Deutschsprachige, mit Übungen für das Gespräch im ungarischen Konsulat. Sie ist eine Lernhilfe und keine Rechtsberatung; ob und wie eine Einbürgerung gelingt, entscheiden allein die zuständigen ungarischen Behörden. Für Vollständigkeit und Richtigkeit von Übersetzungen, Aussprache-Aufnahmen (mit künstlicher Intelligenz erzeugt) und Spracherkennung wird keine Gewähr übernommen.</p>
<h3>3. Mindestalter</h3>
<p>Die Nutzung ist ab 13 Jahren gestattet. Minderjährige benötigen das Einverständnis ihrer Eltern.</p>
<h3>4. Internetverbindung und Verfügbarkeit</h3>
<p>Für den Start der App ist eine Internetverbindung erforderlich; danach kann offline weitergelernt werden. Der Anbieter kann die App oder einzelne Versionen jederzeit aus der Ferne sperren oder außer Betrieb nehmen, z. B. aus Sicherheitsgründen, bei Weiterentwicklung oder bei Einstellung des Angebots. Ein Anspruch auf dauerhafte Verfügbarkeit besteht nicht.</p>
<h3>5. Nutzungsrechte</h3>
<p>Du erhältst ein einfaches, nicht übertragbares Recht, die App für persönliche, nicht-kommerzielle Zwecke zu nutzen. Nicht erlaubt ist es, die App zu verändern, zurückzuentwickeln (soweit gesetzlich nicht ausdrücklich gestattet), Inhalte wie Texte, Grafiken, Figuren oder Sprachaufnahmen zu kopieren oder zu verbreiten, die App zu verkaufen oder die Installationsdatei ohne Zustimmung des Anbieters weiterzugeben. Alle Rechte an der App liegen bei ${KONTAKT.name}. Stimmen: ElevenLabs.</p>
<h3>6. Kosten</h3>
<p>Die App ist derzeit kostenlos. Künftig können kostenpflichtige Erweiterungen angeboten werden; dafür gelten gesonderte Bedingungen, und der Preis wird vor einem Kauf deutlich angezeigt.</p>
<h3>7. Haftung</h3>
<p>Da die App unentgeltlich überlassen wird, haftet der Anbieter nur für Vorsatz und grobe Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit. Zwingende gesetzliche Haftungsvorschriften bleiben unberührt.</p>
<h3>8. Datenschutz</h3>
<p>Informationen zur Verarbeitung von Daten findest du in der Datenschutzerklärung.</p>
<h3>9. Änderungen</h3>
<p>Der Anbieter kann diese Bedingungen ändern. Bei wesentlichen Änderungen wird in der App erneut um Zustimmung gebeten.</p>
<h3>10. Schlussbestimmungen</h3>
<p>Es gilt das Recht der Republik Serbien. Zwingende Verbraucherschutzvorschriften des Landes, in dem du deinen gewöhnlichen Aufenthalt hast, bleiben unberührt. Sollte eine Bestimmung unwirksam sein, bleiben die übrigen wirksam.</p>`,
    en: () => `
<p><i>Last updated: ${LEGAL_STAND.en}</i></p>
<h3>1. Provider</h3>
<p>The app “Beszélj magyarul – Speak Hungarian” is provided by ${KONTAKT.name}, ${KONTAKT.ort.en}, email: ${KONTAKT.email}.</p>
<h3>2. Service</h3>
<p>Beszélj magyarul is a free app for learning Hungarian up to about level B2 for German speakers, with exercises for the interview at the Hungarian consulate. It is a learning aid and not legal advice; decisions on naturalisation are made solely by the competent Hungarian authorities. No guarantee is given for the completeness or accuracy of translations, pronunciation recordings (generated with artificial intelligence) or speech recognition.</p>
<h3>3. Minimum age</h3>
<p>Use is permitted from the age of 13. Minors need their parents' consent.</p>
<h3>4. Internet connection and availability</h3>
<p>An internet connection is required to start the app; after that you can continue learning offline. The provider may lock the app or individual versions remotely or take them out of service at any time, e.g. for security reasons, further development or discontinuation. There is no entitlement to permanent availability.</p>
<h3>5. Rights of use</h3>
<p>You receive a simple, non-transferable right to use the app for personal, non-commercial purposes. You may not modify or reverse-engineer the app (unless expressly permitted by law), copy or distribute content such as texts, graphics, characters or voice recordings, sell the app, or pass on the installation file without the provider's consent. All rights to the app are held by ${KONTAKT.name}. Voices: ElevenLabs.</p>
<h3>6. Costs</h3>
<p>The app is currently free of charge. Paid extensions may be offered in the future; separate terms will apply, and the price will be clearly shown before any purchase.</p>
<h3>7. Liability</h3>
<p>As the app is provided free of charge, the provider is only liable for intent and gross negligence and for injury to life, body or health. Mandatory statutory liability remains unaffected.</p>
<h3>8. Privacy</h3>
<p>Information on data processing can be found in the Privacy Policy.</p>
<h3>9. Changes</h3>
<p>The provider may change these terms. In the event of material changes, you will be asked to agree again in the app.</p>
<h3>10. Final provisions</h3>
<p>The law of the Republic of Serbia applies. Mandatory consumer protection rules of the country of your habitual residence remain unaffected. If any provision is invalid, the remaining provisions remain in effect.</p>`,
    sr: () => `
<p><i>Poslednja izmena: ${LEGAL_STAND.sr}</i></p>
<h3>1. Pružalac usluge</h3>
<p>Aplikaciju „Pričaj srpski – aplikacija za učenje srpskog jezika“ pruža ${KONTAKT.name}, ${KONTAKT.ort.sr}, e-pošta: ${KONTAKT.email}.</p>
<h3>2. Usluga</h3>
<p>Pričaj srpski je besplatna aplikacija za učenje srpskog jezika (latinica) namenjena govornicima nemačkog jezika. Ona je pomoćno sredstvo za učenje. Ne garantuje se potpunost i tačnost prevoda, snimaka izgovora (napravljenih pomoću veštačke inteligencije) niti prepoznavanja govora.</p>
<h3>3. Minimalni uzrast</h3>
<p>Korišćenje je dozvoljeno od 13 godina. Maloletnicima je potrebna saglasnost roditelja.</p>
<h3>4. Internet veza i dostupnost</h3>
<p>Za pokretanje aplikacije potrebna je internet veza; nakon toga možete nastaviti da učite bez interneta. Pružalac usluge može u bilo kom trenutku daljinski da zaključa aplikaciju ili pojedine verzije ili da ih stavi van upotrebe, npr. iz bezbednosnih razloga, zbog daljeg razvoja ili prestanka pružanja usluge. Ne postoji pravo na trajnu dostupnost.</p>
<h3>5. Prava korišćenja</h3>
<p>Dobijate jednostavno, neprenosivo pravo da aplikaciju koristite u lične, nekomercijalne svrhe. Nije dozvoljeno menjati aplikaciju, vršiti obrnuti inženjering (osim ako je to izričito dozvoljeno zakonom), kopirati ili distribuirati sadržaj kao što su tekstovi, grafike, likovi ili zvučni snimci, prodavati aplikaciju niti prosleđivati instalacionu datoteku bez saglasnosti pružaoca usluge. Sva prava na aplikaciju pripadaju licu ${KONTAKT.name}. Glasovi: ElevenLabs.</p>
<h3>6. Troškovi</h3>
<p>Aplikacija je trenutno besplatna. U budućnosti mogu biti ponuđena dodatna plaćena proširenja; za njih važe posebni uslovi, a cena će biti jasno prikazana pre svake kupovine.</p>
<h3>7. Odgovornost</h3>
<p>Pošto se aplikacija ustupa besplatno, pružalac usluge odgovara samo za namerno postupanje i krupnu nepažnju, kao i za povredu života, tela ili zdravlja. Obavezni zakonski propisi o odgovornosti ostaju nepromenjeni.</p>
<h3>8. Zaštita podataka</h3>
<p>Informacije o obradi podataka nalaze se u Politici privatnosti.</p>
<h3>9. Izmene</h3>
<p>Pružalac usluge može menjati ove uslove. U slučaju bitnih izmena, aplikacija će ponovo zatražiti vašu saglasnost.</p>
<h3>10. Završne odredbe</h3>
<p>Primenjuje se pravo Republike Srbije. Obavezni propisi o zaštiti potrošača zemlje u kojoj imate uobičajeno boravište ostaju nepromenjeni. Ako neka odredba bude nevažeća, ostale odredbe ostaju na snazi.</p>`,
  },
};
