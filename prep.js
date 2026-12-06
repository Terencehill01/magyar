/* Konsulats-Training: Lebenslauf (önéletrajz), Konsul-Fragen, Diktat & Schreiben, Lesen, Grammatik, Handschrift, Unterlagen.
   Läuft neben dem Lernweg (nicht gesperrt). Persönliche Daten bleiben nur im Speicher des Geräts (S.cv), nie im Code.
   Alle Oberflächentexte stehen in PT – so lässt sich das Modul leicht in die Schwester-Apps übertragen. */
"use strict";

const PT = {
  hub: "Konsulats-Training", hubSub: "Lebenslauf, Konsul-Fragen, Schreiben, Lesen, Grammatik",
  hubIntro: "Beim Konsulat musst du sprechen, lesen und schreiben können. Der Konsul liest deinen handgeschriebenen Lebenslauf und fragt dazu. Hier übst du genau das.",
  hubTutor: "Ehrlich: Die App ersetzt keinen Lehrer. Ideal ist zusätzlich ein Online-Tutor, der Leute auf das Einbürgerungsgespräch vorbereitet – die App ist für das tägliche Üben dazwischen.",
  strict: "Prüfungsmodus (streng)", strictInfo: "Keine Lösungen vorab, Akzente zählen immer, Aussprache muss genauer sein. So wie beim Konsul.",
  cv: "Mein Lebenslauf", cvSub: "Deine Daten eintragen – die App schreibt den ungarischen Lebenslauf",
  interview: "Konsul-Gespräch", interviewSub: "Fragen zu deinem Lebenslauf und zu Ungarn – auf Ungarisch antworten",
  dict: "Diktat", dictSub: "Hören und richtig schreiben – Akzente zählen",
  write: "Lebenslauf auswendig schreiben", writeSub: "Satz für Satz aus dem Gedächtnis",
  read: "Lesen", readSub: "Texte lesen und Fragen beantworten",
  gram: "Grammatik", gramSub: "Endungen, Konjugation, Vergangenheit, Besitz",
  hand: "Handschrift prüfen", handSub: "Auf Papier schreiben, Foto machen, prüfen lassen",
  docs: "Meine Unterlagen", docsSub: "Urkunden und Übersetzungen abhaken",
  needCv: "Trag zuerst deinen Lebenslauf ein – dann kann der Konsul dich dazu fragen.",
  best: "Bestes Ergebnis: ",
};

// ---------- Ungarische Bausteine ----------
const HU_MONTHS = ["január", "február", "március", "április", "május", "június", "július", "augusztus", "szeptember", "október", "november", "december"];
// Tagesendung im Datum: 1-jén, 2-án, 3-án, 4-én … 11-én, 20-án, 21-jén, 30-án, 31-jén
function huDaySuf(d) {
  if (d === 11) return "-én";
  const u = d % 10;
  if (!u) return d === 10 ? "-én" : "-án";
  return { 1: "-jén", 2: "-án", 3: "-án", 4: "-én", 5: "-én", 6: "-án", 7: "-én", 8: "-án", 9: "-én" }[u];
}
function huDate(iso, withSuf) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); if (!m) return "";
  const d = +m[3];
  return m[1] + ". " + HU_MONTHS[+m[2] - 1] + " " + d + (withSuf ? huDaySuf(d) : ".");
}
// Jahr + „in“: 1985-ben, 1990-ben, 1980-ban, 1900-ban, 2000-ben (richtet sich nach dem letzten gesprochenen Zahlwort)
function huYearIn(y) {
  y = parseInt(y, 10); if (!y) return "";
  const u = y % 10, t = Math.floor(y / 10) % 10, hd = Math.floor(y / 100) % 10;
  const U = { 1: "ben", 2: "ben", 3: "ban", 4: "ben", 5: "ben", 6: "ban", 7: "ben", 8: "ban", 9: "ben" };
  const TT = { 1: "ben", 2: "ban", 3: "ban", 4: "ben", 5: "ben", 6: "ban", 7: "ben", 8: "ban", 9: "ben" };
  return y + "-" + (u ? U[u] : t ? TT[t] : hd ? "ban" : "ben");
}
// Ort + „in“ nach Vokalharmonie: Berlinben, Hamburgban, Szabadka → Szabadkában. Ungarische Orte haben oft -on/-en (Budapesten) → Feld bleibt änderbar.
function huIn(place) {
  const p = String(place || "").trim(); if (!p) return "";
  const low = p.toLowerCase();
  if (/a$/.test(low)) return p.slice(0, -1) + "ában";
  if (/e$/.test(low)) return p.slice(0, -1) + "ében";
  const vs = low.match(/[aáoóuúeéöőüűiíä]/g) || [];
  for (let i = vs.length - 1; i >= 0; i--) {
    if (/[aáoóuú]/.test(vs[i])) return p + "ban";
    if (/[eéöőüűä]/.test(vs[i])) return p + "ben";
  }
  return p + "ben";
}
const HU_NUMW = ["", "Egy", "Két", "Három", "Négy", "Öt", "Hat", "Hét", "Nyolc", "Kilenc"];
const cap1 = s => s ? s[0].toUpperCase() + s.slice(1) : s;
function huList(arr) { return arr.length <= 1 ? (arr[0] || "") : arr.slice(0, -1).join(", ") + " és " + arr[arr.length - 1]; }

const CV_COUNTRIES = [["Németország", "Németországban", "Deutschland"], ["Szerbia", "Szerbiában", "Serbien"], ["Magyarország", "Magyarországon", "Ungarn"], ["Ausztria", "Ausztriában", "Österreich"],
  ["Svájc", "Svájcban", "Schweiz"], ["Horvátország", "Horvátországban", "Kroatien"], ["Románia", "Romániában", "Rumänien"], ["Szlovákia", "Szlovákiában", "Slowakei"], ["Ukrajna", "Ukrajnában", "Ukraine"], ["Jugoszlávia", "Jugoszláviában", "Jugoslawien"]];
const CV_JOBS = [["", "– auswählen –"], ["értékesítési vezető", "Vertriebsleiter/in"], ["ügyvezető igazgató", "Geschäftsführer/in"], ["mérnök", "Ingenieur/in"], ["kereskedő", "Kaufmann/-frau"],
  ["informatikus", "Informatiker/in"], ["könyvelő", "Buchhalter/in"], ["tanár", "Lehrer/in"], ["orvos", "Arzt/Ärztin"], ["ápoló", "Pfleger/in"], ["szakács", "Koch/Köchin"],
  ["sofőr", "Fahrer/in"], ["villanyszerelő", "Elektriker/in"], ["építőmunkás", "Bauarbeiter/in"], ["vállalkozó", "Selbständig"], ["nyugdíjas", "Rentner/in"], ["diák", "Schüler/in, Student/in"], ["*", "anderer Beruf (ungarisch eintippen)"]];
const CV_DEGREES = [["", "– auswählen –"], ["érettségi", "Abitur / Matura"], ["szakmunkás-bizonyítvány", "Berufsausbildung"], ["főiskolai diploma", "Fachhochschule"], ["egyetemi diploma", "Universität"], ["általános iskola", "Hauptschule / Grundschule"]];
const CV_STATUS = { m: [["", "– auswählen –"], ["Nős vagyok.", "verheiratet"], ["Nőtlen vagyok.", "ledig"], ["Elvált vagyok.", "geschieden"], ["Özvegy vagyok.", "verwitwet"]],
  f: [["", "– auswählen –"], ["Férjnél vagyok.", "verheiratet"], ["Hajadon vagyok.", "ledig"], ["Elvált vagyok.", "geschieden"], ["Özvegy vagyok.", "verwitwet"]] };
const CV_LANGS = [["angolul", "Englisch"], ["szerbül", "Serbisch"], ["horvátul", "Kroatisch"], ["oroszul", "Russisch"], ["franciául", "Französisch"], ["olaszul", "Italienisch"], ["spanyolul", "Spanisch"], ["németül", "Deutsch"]];
const CV_NATIVE = [["német", "Deutsch"], ["szerb", "Serbisch"], ["horvát", "Kroatisch"], ["magyar", "Ungarisch"]];
const CV_HOBBIES = [["olvasni", "lesen"], ["utazni", "reisen"], ["főzni", "kochen"], ["sportolni", "Sport treiben"], ["futni", "laufen"], ["kerékpározni", "Rad fahren"], ["úszni", "schwimmen"],
  ["túrázni", "wandern"], ["zenét hallgatni", "Musik hören"], ["a családommal lenni", "Zeit mit der Familie"], ["focizni", "Fußball spielen"], ["kertészkedni", "im Garten arbeiten"]];

function cv() { return S.cv || (S.cv = { country: "Németország", native: "német", langs: [], hobbies: [] }); }
function cvPlaceIn(k) { const c = cv(); return c[k + "In"] || huIn(c[k]); }
function cvJob() { const c = cv(); return c.job === "*" ? (c.jobOwn || "").trim() : c.job || ""; }
function cvCountryIn() { const r = CV_COUNTRIES.find(x => x[0] === cv().country); return r ? r[1] : ""; }

// Lebenslauf als Satzliste {hu, de, key}; key verknüpft die Sätze mit den Konsul-Fragen
function cvSentences() {
  const c = cv(), out = [], add = (key, hu, de) => { if (hu) out.push({ key, hu, de }); };
  const name = [c.fam, c.given].filter(Boolean).join(" ");
  if (name) add("name", name + " vagyok.", "Ich bin " + [c.given, c.fam].filter(Boolean).join(" ") + ".");
  if (c.bday && c.bplace) add("born", huDate(c.bday, true) + " születtem " + cvPlaceIn("bplace") + (cvCountryIn() ? ", " + cvCountryIn() : "") + ".", "Ich wurde am " + c.bday.split("-").reverse().join(".") + " in " + c.bplace + " geboren.");
  if (c.mother || c.father) add("parents", [c.mother ? "Édesanyám neve " + c.mother : "", c.father ? "édesapám neve " + c.father : ""].filter(Boolean).join(", ").replace(/^é/, "É") + ".", cap1([c.mother ? "meine Mutter heißt " + c.mother : "", c.father ? "mein Vater heißt " + c.father : ""].filter(Boolean).join(", ")) + ".");
  if (c.motherYear && c.motherPlace) add("motherBorn", "Édesanyám " + huYearIn(c.motherYear) + " született " + cvPlaceIn("motherPlace") + ".", "Meine Mutter wurde " + c.motherYear + " in " + c.motherPlace + " geboren.");
  if (c.gf) add("gf", !c.gfYear && !c.gfPlace ? "Nagyapám neve " + c.gf + "." : "Nagyapám, " + c.gf + ", " + (c.gfYear ? huYearIn(c.gfYear) + " " : "") + "született" + (c.gfPlace ? " " + cvPlaceIn("gfPlace") : "") + ".", "Mein Großvater " + c.gf + " wurde " + (c.gfYear || "") + (c.gfPlace ? " in " + c.gfPlace : "") + " geboren.");
  if (c.ggf) add("ggf", !c.ggfYear && !c.ggfPlace ? "Dédapám neve " + c.ggf + "." : "Dédapám, " + c.ggf + ", " + (c.ggfYear ? huYearIn(c.ggfYear) + " " : "") + "született" + (c.ggfPlace ? " " + cvPlaceIn("ggfPlace") : "") + ".", "Mein Urgroßvater " + c.ggf + " wurde " + (c.ggfYear || "") + (c.ggfPlace ? " in " + c.ggfPlace : "") + " geboren.");
  if (c.ggf || c.gf) add("roots", (c.citizen ? (c.ggf ? "Dédapám" : "Nagyapám") + " magyar állampolgár volt" : (c.ggf ? "Dédapám" : "Nagyapám") + " magyar származású volt") + ", ezért a családom magyar gyökerekkel rendelkezik.",
    "Mein " + (c.ggf ? "Urgroßvater" : "Großvater") + (c.citizen ? " war ungarischer Staatsbürger" : " war ungarischer Herkunft") + ", deshalb hat meine Familie ungarische Wurzeln.");
  if (c.degree) add("school", "Iskolai végzettségem: " + c.degree + ".", "Mein Schulabschluss: " + (CV_DEGREES.find(x => x[0] === c.degree) || ["", ""])[1] + ".");
  const job = cvJob();
  if (job) add("job", job === "nyugdíjas" ? "Nyugdíjas vagyok." : job === "diák" ? "Diák vagyok." : cap1(job) + "ként dolgozom" + (c.company ? " egy " + c.company + " cégnél" : "") + ".",
    "Ich arbeite als " + ((CV_JOBS.find(x => x[0] === c.job) || ["", job])[1]) + (c.company ? " bei einer Firma (" + c.company + ")" : "") + ".");
  if (c.live) add("live", (c.liveSince ? c.liveSince + " óta " : "Jelenleg ") + cvPlaceIn("live") + " élek.", "Ich lebe zurzeit in " + c.live + (c.liveSince ? ", seit " + c.liveSince : "") + ".");
  if (c.status) add("status", c.status + (c.partner ? " " + (S.gender === "f" ? "A férjem" : "A feleségem") + " neve " + c.partner + "." : ""), "Familienstand: " + ((CV_STATUS[S.gender === "f" ? "f" : "m"].find(x => x[0] === c.status) || ["", ""])[1]) + (c.partner ? ", Partner/in: " + c.partner : "") + ".");
  if (c.kids !== undefined && c.kids !== "") add("kids", +c.kids ? (HU_NUMW[+c.kids] || c.kids) + " gyermekem van." : "Nincs gyermekem.", +c.kids ? "Ich habe " + c.kids + " Kind(er)." : "Ich habe keine Kinder.");
  if (c.native) add("langs", "Az anyanyelvem a " + c.native + "." + (c.langs && c.langs.length ? " Beszélek " + huList(c.langs) + " is." : "") + " Most magyarul tanulok.",
    "Meine Muttersprache ist " + ((CV_NATIVE.find(x => x[0] === c.native) || ["", ""])[1]) + "." + (c.langs && c.langs.length ? " Ich spreche auch " + c.langs.map(l => (CV_LANGS.find(x => x[0] === l) || ["", l])[1]).join(", ") + "." : "") + " Jetzt lerne ich Ungarisch.");
  if (c.hobbies && c.hobbies.length) add("hobby", "Szabadidőmben szeretek " + huList(c.hobbies) + ".", "In meiner Freizeit " + c.hobbies.map(x => (CV_HOBBIES.find(y => y[0] === x) || ["", x])[1]).join(", ") + ".");
  if (out.length >= 3) add("why", "Szeretném megkapni a magyar állampolgárságot, mert fontos számomra a családom magyar öröksége, a magyar nyelv és a kultúra.",
    "Ich möchte die ungarische Staatsbürgerschaft, weil mir das ungarische Erbe meiner Familie, die Sprache und die Kultur wichtig sind.");
  return out;
}
function cvText() {
  const c = cv(), s = cvSentences(); if (!s.length) return "";
  const today = new Date(), iso = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
  return "Önéletrajz\n\n" + s.map(x => x.hu).join(" ") + "\n\n" + (c.live ? c.live + ", " : "") + huDate(iso) + "\n" + [c.fam, c.given].filter(Boolean).join(" ");
}

// ---------- Konsul-Fragen ----------
const CV_QUESTIONS = { name: ["Hogy hívják?", "Wie heißen Sie?"], born: ["Mikor és hol született?", "Wann und wo sind Sie geboren?"], parents: ["Hogy hívják a szüleit?", "Wie heißen Ihre Eltern?"],
  motherBorn: ["Hol született az édesanyja?", "Wo wurde Ihre Mutter geboren?"], gf: ["Mikor született a nagyapja?", "Wann wurde Ihr Großvater geboren?"], ggf: ["Ki volt a dédapja?", "Wer war Ihr Urgroßvater?"],
  roots: ["Miért kéri a magyar állampolgárságot? Ki volt magyar a családjában?", "Warum beantragen Sie die Staatsbürgerschaft? Wer war ungarisch in Ihrer Familie?"],
  school: ["Mi az iskolai végzettsége?", "Was ist Ihr Schulabschluss?"], job: ["Mi a foglalkozása?", "Was ist Ihr Beruf?"], live: ["Hol él jelenleg?", "Wo leben Sie zurzeit?"],
  status: ["Házas?", "Sind Sie verheiratet?"], kids: ["Van gyermeke?", "Haben Sie Kinder?"], langs: ["Milyen nyelveken beszél?", "Welche Sprachen sprechen Sie?"],
  hobby: ["Mit csinál a szabadidejében?", "Was machen Sie in Ihrer Freizeit?"], why: ["Miért szeretne magyar állampolgár lenni?", "Warum möchten Sie ungarische/r Staatsbürger/in werden?"] };
const GENERAL_QA = [
  ["Mi Magyarország fővárosa?", "Was ist die Hauptstadt Ungarns?", "Magyarország fővárosa Budapest."],
  ["Ki volt az első magyar király?", "Wer war der erste ungarische König?", "Az első magyar király Szent István volt."],
  ["Mit ünneplünk augusztus huszadikán?", "Was feiern wir am 20. August?", "Az államalapítást és Szent István királyt ünnepeljük."],
  ["Mit ünneplünk március tizenötödikén?", "Was feiern wir am 15. März?", "Az ezernyolcszáznegyvennyolcas forradalmat és szabadságharcot."],
  ["Mire emlékezünk október huszonharmadikán?", "Woran erinnern wir am 23. Oktober?", "Az ezerkilencszázötvenhatos forradalomra."],
  ["Ki írta a magyar Himnuszt?", "Wer schrieb die ungarische Hymne?", "A Himnuszt Kölcsey Ferenc írta."],
  ["Milyen színű a magyar zászló?", "Welche Farben hat die ungarische Flagge?", "A magyar zászló piros, fehér és zöld."],
  ["Melyik a legnagyobb tó Magyarországon?", "Welcher ist der größte See Ungarns?", "A legnagyobb tó a Balaton."],
  ["Melyik folyó folyik át Budapesten?", "Welcher Fluss fließt durch Budapest?", "Budapesten a Duna folyik át."],
  ["Mi a magyar pénz neve?", "Wie heißt das ungarische Geld?", "A magyar pénz neve forint."],
  ["Hány éve tanul magyarul?", "Seit wie vielen Jahren lernen Sie Ungarisch?", "Körülbelül egy éve tanulok magyarul."],
  ["Járt már Magyarországon?", "Waren Sie schon in Ungarn?", "Igen, már többször jártam Magyarországon."],
];
function interviewPool() {
  const own = cvSentences().filter(x => CV_QUESTIONS[x.key]).map(x => ({ q: CV_QUESTIONS[x.key][0], qde: CV_QUESTIONS[x.key][1], a: x.hu, ade: x.de }));
  const gen = GENERAL_QA.map(g => ({ q: g[0], qde: g[1], a: g[2], ade: "" }));
  // eigene Fragen zuerst (wie beim echten Gespräch), allgemeine gemischt dazwischen
  return own.length ? shuffle(own).slice(0, 7).concat(shuffle(gen).slice(0, 3)) : shuffle(gen).slice(0, 8);
}

// ---------- Lesetexte ----------
const READINGS = [
  { lvl: "A2", title: "Budapest", de: "Budapest ist die Hauptstadt Ungarns. Die Stadt besteht aus Buda und Pest, getrennt durch die Donau. Die bekannteste Brücke ist die Kettenbrücke. In Buda liegen die Burg und die Fischerbastei, in Pest das Parlamentsgebäude. In Budapest leben etwa 1,7 Millionen Menschen.",
    text: "Budapest Magyarország fővárosa. A város két részből áll: Budából és Pestből. A kettőt a Duna választja el. A legismertebb híd a Lánchíd. Budán van a Budai Vár és a Halászbástya, Pesten pedig az Országház, ahol a parlament ülésezik. Budapesten körülbelül 1,7 millió ember él.",
    qs: [["Melyik folyó folyik át Budapesten?", "Welcher Fluss fließt durch Budapest?", ["A Duna", "A Tisza", "A Balaton", "A Dráva"]],
      ["Hol ülésezik a parlament?", "Wo tagt das Parlament?", ["Az Országházban", "A Halászbástyán", "A Lánchídon", "A Budai Várban"]],
      ["Hány ember él Budapesten?", "Wie viele Menschen leben in Budapest?", ["Körülbelül 1,7 millió", "Körülbelül 17 millió", "Körülbelül 170 ezer", "Körülbelül 10 millió"]]] },
  { lvl: "B1", title: "Levél a konzulátustól", de: "Ein Brief vom Konsulat: Einladung zur persönlichen Anhörung wegen des Antrags auf vereinfachte Einbürgerung. Mitbringen: Reisepass, Geburtsurkunde und den eigenhändig auf Ungarisch geschriebenen Lebenslauf. Urkunden in beglaubigter ungarischer Übersetzung.",
    text: "Tisztelt Ügyfelünk! Értesítjük, hogy egyszerűsített honosítási kérelmével kapcsolatban személyes meghallgatásra hívjuk. Kérjük, hozza magával az útlevelét, a születési anyakönyvi kivonatát és a saját kezűleg, magyar nyelven írt önéletrajzát. Az idegen nyelvű iratokat hiteles magyar fordításban kell benyújtani. Tisztelettel: a Konzulátus",
    qs: [["Mire hívják az ügyfelet?", "Wozu wird der Antragsteller eingeladen?", ["Személyes meghallgatásra", "Nyelvvizsgára", "Orvosi vizsgálatra", "Állásinterjúra"]],
      ["Hogyan kell megírni az önéletrajzot?", "Wie muss der Lebenslauf geschrieben sein?", ["Saját kézzel, magyarul", "Számítógépen, németül", "Angolul", "Nem kell önéletrajz"]],
      ["Hogyan kell benyújtani az idegen nyelvű iratokat?", "Wie reicht man fremdsprachige Urkunden ein?", ["Hiteles magyar fordításban", "Saját fordításban", "Angol fordításban", "Fordítás nélkül"]]] },
  { lvl: "B1", title: "Nemzeti ünnepek", de: "Ungarn hat drei Nationalfeiertage: 15. März (Revolution 1848/49), 20. August (Staatsgründung, König Stephan, abends Feuerwerk in Budapest), 23. Oktober (Revolution 1956). An diesen Tagen hängt man die rot-weiß-grüne Fahne auf.",
    text: "Magyarországon három nemzeti ünnep van. Március 15-én az 1848–49-es forradalomra és szabadságharcra emlékezünk. Augusztus 20-án Szent István királyt és az államalapítást ünnepeljük; este Budapesten nagy tűzijáték van. Október 23-án az 1956-os forradalomra emlékezünk. Ezeken a napokon sok helyen kitűzik a piros-fehér-zöld zászlót.",
    qs: [["Mit ünneplünk augusztus 20-án?", "Was feiern wir am 20. August?", ["Az államalapítást és Szent Istvánt", "Az 1956-os forradalmat", "Az 1848-as forradalmat", "Az újévet"]],
      ["Mikor emlékezünk az 1956-os forradalomra?", "Wann erinnern wir an die Revolution 1956?", ["Október 23-án", "Március 15-én", "Augusztus 20-án", "December 24-én"]],
      ["Mi van augusztus 20-án este Budapesten?", "Was gibt es am 20. August abends in Budapest?", ["Tűzijáték", "Futóverseny", "Karácsonyi vásár", "Választás"]]] },
  { lvl: "B1", title: "A magyar nyelv", de: "Ungarisch ist nicht mit den Sprachen der Nachbarländer verwandt. Es gehört zur finno-ugrischen Sprachfamilie; die nächsten Verwandten sind Chantisch und Mansisch. Es gibt kein grammatisches Geschlecht: „ő“ heißt er und sie. An Wörter hängt man viele Endungen. Etwa 13 Millionen Menschen sprechen Ungarisch.",
    text: "A magyar nyelv nem rokona a szomszédos országok nyelveinek. A finnugor nyelvcsaládhoz tartozik, legközelebbi rokonai a hanti és a manysi nyelv. A magyarban nincs nyelvtani nem: az „ő” szó jelenthet férfit és nőt is. A szavak végéhez sok toldalékot illesztünk, például: ház, házban, házból, házunkban. Világszerte körülbelül 13 millió ember beszél magyarul.",
    qs: [["Melyik nyelvcsaládhoz tartozik a magyar?", "Zu welcher Sprachfamilie gehört Ungarisch?", ["A finnugorhoz", "A szlávhoz", "A germánhoz", "Az újlatinhoz"]],
      ["Mit jelenthet az „ő” szó?", "Was kann das Wort „ő“ bedeuten?", ["Férfit és nőt is", "Csak férfit", "Csak nőt", "Csak gyereket"]],
      ["Hány ember beszél magyarul a világon?", "Wie viele Menschen sprechen weltweit Ungarisch?", ["Körülbelül 13 millió", "Körülbelül 3 millió", "Körülbelül 130 millió", "Körülbelül 1 millió"]]] },
  { lvl: "B2", title: "A Himnusz", de: "Den Text der ungarischen Hymne schrieb Ferenc Kölcsey 1823, die Musik komponierte Ferenc Erkel 1844. Die erste Zeile lautet „Isten, áldd meg a magyart“ (Gott, segne den Ungarn). Sie wird bei offiziellen Feiern gesungen, auch nach dem Staatsbürgerschaftseid.",
    text: "A magyar Himnusz szövegét Kölcsey Ferenc írta 1823-ban, zenéjét Erkel Ferenc szerezte 1844-ben. A vers teljes címe: „Hymnus, a magyar nép zivataros századaiból”. A Himnusz első sora így hangzik: „Isten, áldd meg a magyart”. Hivatalos ünnepségeken, például az állampolgársági eskü után is, elénekelik.",
    qs: [["Ki írta a Himnusz szövegét?", "Wer schrieb den Text der Hymne?", ["Kölcsey Ferenc", "Erkel Ferenc", "Petőfi Sándor", "Szent István"]],
      ["Ki szerezte a Himnusz zenéjét?", "Wer komponierte die Musik?", ["Erkel Ferenc", "Kölcsey Ferenc", "Liszt Ferenc", "Bartók Béla"]],
      ["Hogyan kezdődik a Himnusz?", "Wie beginnt die Hymne?", ["„Isten, áldd meg a magyart”", "„Talpra magyar, hí a haza”", "„Hazádnak rendületlenül”", "„Szép vagy, gyönyörű vagy, Magyarország”"]]] },
  { lvl: "B2", title: "Az eskü", de: "Der letzte Schritt der vereinfachten Einbürgerung ist der Eid oder das Gelöbnis. Bei der Feier spricht der neue Staatsbürger den Text laut und unterschreibt die Urkunde. Danach erhält er die Einbürgerungsurkunde, ist ungarischer Staatsbürger und kann einen ungarischen Pass beantragen.",
    text: "Az egyszerűsített honosítás utolsó lépése az állampolgársági eskü vagy fogadalom. Az ünnepségen az új állampolgár hangosan elmondja az eskü szövegét, majd aláírja az okiratot. Ezután megkapja a honosítási okiratot. Ezzel magyar állampolgár lesz, és kérheti a magyar útlevelet.",
    qs: [["Mi az egyszerűsített honosítás utolsó lépése?", "Was ist der letzte Schritt?", ["Az eskü vagy fogadalom", "A nyelvvizsga", "Az orvosi vizsgálat", "A költözés Magyarországra"]],
      ["Mit kap az új állampolgár az eskü után?", "Was bekommt der neue Staatsbürger nach dem Eid?", ["A honosítási okiratot", "Egy lakást", "Egy autót", "Egy diplomát"]],
      ["Mit kérhet ezután?", "Was kann er danach beantragen?", ["Magyar útlevelet", "Nyugdíjat", "Ösztöndíjat", "Munkanélküli segélyt"]]] },
];

// ---------- Grammatik (Auswahlaufgaben, erste Option = richtig) ----------
const GRAMMAR = [
  { id: "hol", title: "Wo? -ban / -ben", rule: "„In“ auf die Frage <b>Wo? (Hol?)</b>: <b>-ban</b> nach dunklen Vokalen (a, o, u), <b>-ben</b> nach hellen (e, i, ö, ü). Endet ein Wort auf -a/-e, wird es lang: iskola → isko<b>lá</b>ban. Ausnahme: Ungarn und die meisten ungarischen Städte nehmen <b>-on / -en / -ön</b>: Magyarország<b>on</b>, Budapest<b>en</b>.",
    items: [["im Haus (ház)", "házban", "házben", "házba"], ["im Garten (kert)", "kertben", "kertban", "kertbe"], ["in der Schule (iskola)", "iskolában", "iskolaban", "iskolába"],
      ["im Zimmer (szoba)", "szobában", "szobaben", "szobába"], ["im Auto (autó)", "autóban", "autóben", "autón"], ["im Restaurant (étterem)", "étteremben", "étteremban", "étterembe"],
      ["in der Stadt (város)", "városban", "városben", "városba"], ["in Deutschland (Németország)", "Németországban", "Németországben", "Németországon"],
      ["in Ungarn (Magyarország)", "Magyarországon", "Magyarországban", "Magyarországben", "Ungarn ist die Ausnahme: Magyarországon."], ["in Budapest", "Budapesten", "Budapestben", "Budapestban", "Ungarische Städte meist mit -on/-en/-ön."],
      ["in Berlin", "Berlinben", "Berlinban", "Berlinen"], ["in Wien (Bécs)", "Bécsben", "Bécsban", "Bécsen"], ["im Amt (hivatal)", "hivatalban", "hivatalben", "hivatalon"]] },
  { id: "hova", title: "Wohin? Woher? -ba/-be, -ból/-ből", rule: "<b>Wohin? (Hová?)</b> → <b>-ba / -be</b> (iskolába). <b>Woher? (Honnan?)</b> → <b>-ból / -ből</b> (Németországból). Bei Ungarn und ungarischen Städten: wohin <b>-ra/-re</b> (Budapestre), woher <b>-ról/-ről</b>.",
    items: [["Ich gehe in die Schule: Megyek az ___.", "iskolába", "iskolában", "iskolából"], ["Ich komme von der Arbeit: Jövök a ___.", "munkából", "munkába", "munkában"],
      ["Ich komme aus Deutschland: ___ jöttem.", "Németországból", "Németországba", "Németországban"], ["Morgen fahre ich nach Budapest: Holnap ___ utazom.", "Budapestre", "Budapestbe", "Budapestben", "Ungarische Städte: wohin = -ra/-re."],
      ["Ich lege es in die Tasche: Beteszem a ___.", "táskába", "táskában", "táskából"], ["Ich komme aus dem Haus: Kijövök a ___.", "házból", "házba", "házban"],
      ["Ich fahre nach Wien: ___ utazom.", "Bécsbe", "Bécsben", "Bécsre"], ["Ich ziehe nach Ungarn: ___ költözöm.", "Magyarországra", "Magyarországba", "Magyarországon"],
      ["Wir gehen ins Restaurant: Az ___ megyünk.", "étterembe", "étteremben", "étteremből"], ["Ich komme aus Köln: ___ jöttem.", "Kölnből", "Kölnben", "Kölnbe"]] },
  { id: "jelen", title: "Gegenwart: ich, du, er …", rule: "Unbestimmte Konjugation: én beszél<b>ek</b>, te beszél<b>sz</b>, ő beszél, mi beszél<b>ünk</b>, ti beszél<b>tek</b>, ők beszél<b>nek</b>. Dunkle Vokale: tanul<b>ok</b>, tanul<b>sz</b>, tanul, tanul<b>unk</b>, tanul<b>tok</b>, tanul<b>nak</b>. -ik-Verben: én dolgoz<b>om</b>, ő dolgoz<b>ik</b>.",
    items: [["(én) beszél – ___ magyarul.", "Beszélek", "Beszélsz", "Beszél"], ["(te) tanul – Te is ___ magyarul?", "tanulsz", "tanulok", "tanultok"], ["(ő) lakik – Ő Berlinben ___.", "lakik", "laksz", "laknak"],
      ["(mi) dolgozik – Mi egy cégnél ___.", "dolgozunk", "dolgozom", "dolgoznak"], ["(ti) ír – Ti levelet ___.", "írtok", "írunk", "írsz"], ["(ők) él – A szüleim Németországban ___.", "élnek", "élünk", "éltek"],
      ["(én) olvas – Esténként ___.", "olvasok", "olvasol", "olvasunk"], ["(én) dolgozik – Hamburgban ___.", "dolgozom", "dolgozik", "dolgozol", "-ik-Verb: én → -om/-em/-öm."],
      ["(ők) tanul – A gyerekek ___.", "tanulnak", "tanulunk", "tanultok"], ["(mi) ért – Mi ezt nem ___.", "értjük", "értek", "értetek", "Bestimmtes Objekt „ezt“ → értjük."],
      ["(én) megy – Holnap Budapestre ___.", "megyek", "megy", "mész"], ["(te) van – Hogy ___?", "vagy", "van", "vagyok"]] },
  { id: "def", n: 2, title: "Bestimmt oder unbestimmt?", rule: "Unbestimmtes Objekt (ein Haus, etwas, kein Objekt) → <b>unbestimmte</b> Form: lát<b>ok</b> egy házat. Bestimmtes Objekt (das Haus, Namen, „Ihren Pass“, ezt/azt) → <b>bestimmte</b> Form: lát<b>om</b> a házat.",
    items: [["Ich sehe ein Haus: ___ egy házat.", "Látok", "Látom"], ["Ich sehe das Haus: ___ a házat.", "Látom", "Látok"], ["Ich lese ein Buch: ___ egy könyvet.", "Olvasok", "Olvasom"],
      ["Ich lese das Buch: ___ a könyvet.", "Olvasom", "Olvasok"], ["Ich kenne Péter: ___ Pétert.", "Ismerem", "Ismerek", "Namen sind immer bestimmt."], ["Ich mag die ungarische Musik: ___ a magyar zenét.", "Szeretem", "Szeretek"],
      ["Ich bitte um einen Kaffee: ___ egy kávét.", "Kérek", "Kérem"], ["Ich bitte um Ihren Pass: ___ az útlevelét.", "Kérem", "Kérek", "Besitz (Ihr Pass) → bestimmt."], ["Ich verstehe die Frage nicht: Nem ___ a kérdést.", "értem", "értek"],
      ["Ich schreibe einen Brief: ___ egy levelet.", "Írok", "Írom"], ["Ich lerne die ungarische Sprache: ___ a magyar nyelvet.", "Tanulom", "Tanulok"], ["Ich spreche Ungarisch: ___ magyarul.", "Beszélek", "Beszélem", "„magyarul“ ist kein Objekt → unbestimmt."]] },
  { id: "mult", title: "Vergangenheit", rule: "Vergangenheit mit <b>-t / -tt</b>: születtem (ich wurde geboren), éltem (ich lebte), tanultam (ich lernte), dolgoztam (ich arbeitete). Er/sie: született, élt, tanult, dolgozott. Für den Lebenslauf brauchst du vor allem die ich-Form.",
    items: [["(én) születik – 1975-ben ___.", "születtem", "születek", "született"], ["(én) él – Tíz évig Berlinben ___.", "éltem", "élek", "élt"], ["(én) tanul – Egy évig ___ magyarul.", "tanultam", "tanulok", "tanult"],
      ["(ő) születik – Nagyapám 1930-ban ___.", "született", "születtem", "születik"], ["(én) dolgozik – Öt évig egy német cégnél ___.", "dolgoztam", "dolgozom", "dolgozott"],
      ["(mi) lakik – Régen Hamburgban ___.", "laktunk", "lakunk", "lakott"], ["(ők) költözik – A szüleim 1990-ben Németországba ___.", "költöztek", "költöznek", "költözött"],
      ["(én) jár – Kölnben ___ iskolába.", "jártam", "járok", "járt"], ["(ő) meghal – Dédapám 1960-ban halt ___.", "meg", "el", "ki", "meghal → betont: 1960-ban halt meg."],
      ["(én) elvégez – Az egyetemet 2000-ben ___ el.", "végeztem", "végzek", "végzett"]] },
  { id: "targy", title: "Akkusativ -t", rule: "Das Objekt bekommt <b>-t</b>: könyv<b>et</b>, ház<b>at</b>, autó<b>t</b>. Endet das Wort auf -a/-e, wird es lang: alma → almá<b>t</b>, kávé → kávét. Nach l, n, r, s, sz, z, j, ly, ny oft direkt -t: asztal<b>t</b>, lány<b>t</b>. Manche Wörter kürzen den Vokal: levél → level<b>et</b>, víz → viz<b>et</b>.",
    items: [["Ich lese ein Buch (könyv): Olvasok egy ___.", "könyvet", "könyvot", "könyvt"], ["Ich esse einen Apfel (alma): Eszem egy ___.", "almát", "almat", "almaet"],
      ["Ich kaufe ein Haus (ház): Veszek egy ___.", "házat", "házt", "házet"], ["Ich trinke einen Kaffee (kávé): Iszom egy ___.", "kávét", "kávet", "kávéat"],
      ["Ich schreibe einen Brief (levél): Írok egy ___.", "levelet", "levélt", "levélet"], ["Ich kaufe Brot (kenyér): Veszek ___.", "kenyeret", "kenyért", "kenyérat"],
      ["Ich zeige den Pass (útlevél): Megmutatom az ___.", "útlevelet", "útlevélt", "útlevélet"], ["Ich trinke Wasser (víz): Iszom ___.", "vizet", "vízt", "vízet"],
      ["Ich habe ein Auto (autó): Van egy autóm. Vezetem az ___.", "autót", "autóot", "autóat"], ["Ich putze den Tisch (asztal): Letörlöm az ___.", "asztalt", "asztalat", "asztalet"],
      ["Ich sehe ein Mädchen (lány): Látok egy ___.", "lányt", "lányat", "lányet"]] },
  { id: "birt", title: "Besitz: mein, Ihr", rule: "„Mein“ = Endung <b>-m / -om / -em / -öm</b>: név → nev<b>em</b>, ház → ház<b>am</b>, család → család<b>om</b>. Auf -a/-e wird lang: anya → any<b>ám</b>. „Ihr“ (Sie, höflich) = <b>-a / -e / -ja / -je</b>: neve, útlevele.",
    items: [["mein Name (név): a ___", "nevem", "névem", "nevam"], ["meine Mutter (anya): az ___", "anyám", "anyam", "anyaem"], ["mein Vater (apa): az ___", "apám", "apam", "apém"],
      ["mein Haus (ház): a ___", "házam", "házem", "házom"], ["meine Familie (család): a ___", "családom", "családam", "családem"], ["meine Ehefrau (feleség): a ___", "feleségem", "feleségam", "feleségom"],
      ["mein Großvater (nagyapa): a ___", "nagyapám", "nagyapam", "nagyapém"], ["mein Kind (gyerek): a ___", "gyerekem", "gyerekam", "gyerekom"],
      ["meine Muttersprache (anyanyelv): az ___", "anyanyelvem", "anyanyelvam", "anyanyelvom"], ["Ihr Name (név, höflich): a ___", "neve", "néve", "nevem"],
      ["Ihr Pass (útlevél, höflich): az ___", "útlevele", "útlevéle", "útlevelem"]] },
];

// ---------- Unterlagen ----------
const DOCS = [
  { k: "ggfDeath", t: "Sterbeurkunde des Urgroßvaters", who: "ggf", tr: true, hint: "Wurde ein Original bei einem früheren Antrag einbehalten, beim zuständigen Standesamt eine neue Urkunde beantragen." },
  { k: "gfDeath", t: "Sterbeurkunde des Großvaters", who: "gf", tr: true },
  { k: "motherBirth", t: "Geburtsurkunde der Mutter", who: "mother", tr: true },
  { k: "ownBirth", t: "Eigene Geburtsurkunde", tr: true },
  { k: "marriage", t: "Heiratsurkunden bei Namensänderung (z. B. der Mutter)", tr: true, hint: "Damit die Namen in der Kette lückenlos zusammenpassen – beim Konsulat nachfragen, was genau nötig ist." },
  { k: "passport", t: "Reisepass oder Personalausweis" },
  { k: "cvHand", t: "Lebenslauf, handschriftlich auf Ungarisch", link: "#/prep/cv" },
  { k: "form", t: "Antragsformular (egyszerűsített honosítás) vom Konsulat" },
  { k: "termin", t: "Termin beim ungarischen Konsulat im Wohnsitzland" },
];

// ---------- Hilfen ----------
const strictOn = () => !!S.strict;
const passMark = () => strictOn() ? 0.85 : PASS;
function prepState() { return S.prep || (S.prep = {}); }
function prepTop(title, back = "#/prep") {
  return h("header", { class: "top" }, h("button", { class: "back", "aria-label": "Zurück", onclick: () => go(back) }, ico("back", 24)), h("h1", null, title));
}
const wclean = w => w.toLowerCase().replace(/[.,!?;:„“”"()–—-]/g, "");
// Wort-Vergleich (LCS): markiert falsche/fehlende Wörter; accents=true → é≠e
function wordCheck(target, input, accents) {
  const T = target.split(/\s+/).filter(Boolean), I = input.split(/\s+/).filter(Boolean);
  const eq = (a, b) => accents ? wclean(a) === wclean(b) : strip(wclean(a)) === strip(wclean(b));
  const n = T.length, m = I.length, D = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = eq(T[i], I[j]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const tOk = new Array(n).fill(false), iOk = new Array(m).fill(false);
  for (let i = 0, j = 0; i < n && j < m;) { if (eq(T[i], I[j])) { tOk[i] = iOk[j] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; }
  const accentOnly = !accents ? false : T.every((w, k) => tOk[k] || I.some(x => strip(wclean(x)) === strip(wclean(w))));
  return { T, I, tOk, iOk, ok: tOk.every(Boolean) && iOk.every(Boolean), score: n ? tOk.filter(Boolean).length / n : 0, accentOnly };
}
function wordCheckView(r) {
  return h("div", { class: "wcheck" },
    h("div", { class: "small" }, "Du hast geschrieben:"),
    h("div", { class: "wc-line" }, r.I.length ? r.I.map((w, k) => h("span", { class: r.iOk[k] ? "dw-ok" : "dw-bad" }, w + " ")) : "–"),
    h("div", { class: "small" }, "Richtig:"),
    h("div", { class: "wc-line" }, r.T.map((w, k) => h("span", { class: r.tOk[k] ? "dw-ok" : "dw-miss" }, w + " "))));
}
function huKeys(inp, onType) {
  return h("div", { class: "keys" }, ["á", "é", "í", "ó", "ö", "ő", "ú", "ü", "ű"].map(c => h("button", { class: "key", type: "button", onclick: () => {
    const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? inp.value.length;
    inp.value = inp.value.slice(0, s) + c + inp.value.slice(e); inp.focus(); try { inp.setSelectionRange(s + 1, s + 1); } catch (er) {}
    onType && onType();
  } }, c)));
}
function prepFinish(L, title, pct, key, lines) {
  const st = prepState(); if (key) st[key] = Math.max(st[key] || 0, pct); addXP(Math.round(pct / 10)); save();
  L.prog(1); L.combo(0); L.body.innerHTML = "";
  L.body.append(h("div", { class: "finish" }, h("div", { class: "kilim-band finish-band", "aria-hidden": "true" }), svg(mascot(130, pct >= 70 ? "cheer" : "happy")), h("h2", null, title),
    pct != null ? h("div", { class: "fin-tiles" }, h("div", { class: "fin-tile y" }, h("small", null, "Ergebnis"), h("b", null, pct + " %")), h("div", { class: "fin-tile b" }, h("small", null, "Sterne"), h("b", null, stars(pct)))) : null,
    (lines || []).map(l => h("p", null, l))));
  L.button("Nochmal", () => route());
  L.foot.append(h("button", { class: "link foot-link", onclick: () => go("#/prep") }, "Zum Konsulats-Training"));
}

// ---------- Übersicht ----------
function viewPrep(sub, arg) {
  if (sub === "cv") return viewCv();
  if (sub === "cvspeak") return viewCvSpeak();
  if (sub === "interview") return viewInterview();
  if (sub === "talk") return viewTalk();
  if (sub === "dict") return viewDictation("dict");
  if (sub === "write") return viewDictation("cv");
  if (sub === "read") return arg != null && READINGS[+arg] ? viewReading(+arg) : viewReadList();
  if (sub === "gram") return arg && GRAMMAR.find(g => g.id === arg) ? viewGrammar(GRAMMAR.find(g => g.id === arg)) : viewGramList();
  if (sub === "hand") return viewHand();
  if (sub === "docs") return viewDocs();
  const st = prepState(), hasCv = cvSentences().length >= 3;
  const docsDone = DOCS.reduce((n, d) => n + (((S.docs || {})[d.k] || {}).done ? 1 : 0), 0);
  const row = (hash, icon, title, desc, stat) => h("button", { class: "step-row", onclick: () => go(hash) },
    h("span", { class: "sr-ico" }, ico(icon, 20)), h("span", { class: "sr-txt" }, h("b", null, title), h("small", null, desc)), stat ? h("span", { class: "sr-stat" }, stat) : null);
  const wrap = h("div", null, topbar(PT.hub));
  wrap.append(h("div", { class: "page" },
    h("div", { class: "tip-row" }, svg(mascot(56, "happy")), h("div", { class: "tip" }, PT.hubIntro)),
    h("div", { class: "card" }, h("label", { class: "radio" }, h("input", { type: "checkbox", checked: S.strict ? "" : null, onchange: e => { S.strict = e.target.checked; save(); } }), h("b", null, PT.strict)), h("p", { class: "small" }, PT.strictInfo)),
    h("h2", { class: "sec" }, "Sprechen"),
    h("div", { class: "step-list" },
      row("#/prep/cv", "doc", PT.cv, PT.cvSub, hasCv ? "ausgefüllt" : ""),
      row("#/prep/cvspeak", "mic", "Lebenslauf sprechen", "Jeden Satz deines Lebenslaufs laut sagen"),
      row("#/prep/interview", "chat", PT.interview, PT.interviewSub, st.interview ? st.interview + " %" : ""),
      row("#/prep/talk", "star", PA.talk, PA.talkSub, st.talk ? st.talk + " %" : "")),
    h("h2", { class: "sec" }, "Schreiben & Lesen"),
    h("div", { class: "step-list" },
      row("#/prep/dict", "ear", PT.dict, PT.dictSub, st.dict ? st.dict + " %" : ""),
      row("#/prep/write", "doc", PT.write, PT.writeSub, st.write ? st.write + " %" : ""),
      row("#/prep/hand", "check", PT.hand, PT.handSub),
      row("#/prep/read", "book", PT.read, PT.readSub)),
    h("h2", { class: "sec" }, "Grammatik"),
    h("div", { class: "step-list" }, row("#/prep/gram", "bulb", PT.gram, PT.gramSub)),
    h("h2", { class: "sec" }, "Antrag"),
    h("div", { class: "step-list" }, row("#/prep/docs", "shield", PT.docs, PT.docsSub, docsDone + "/" + DOCS.length)),
    h("p", { class: "small" }, PT.hubTutor)));
  return wrap;
}

// ---------- Lebenslauf eintragen ----------
function viewCv() {
  const c = cv();
  const wrap = h("div", null, prepTop(PT.cv));
  const preview = h("div", { class: "cv-text" });
  const refresh = () => {
    save(); preview.innerHTML = "";
    const s = cvSentences();
    if (!s.length) { preview.append(h("p", { class: "small" }, "Sobald du Felder ausfüllst, erscheint hier dein ungarischer Lebenslauf.")); return; }
    preview.append(h("div", { class: "cv-title" }, "Önéletrajz"), h("p", { class: "cv-hu" }, s.map(x => x.hu).join(" ")),
      h("details", null, h("summary", null, "Deutsche Übersetzung"), h("p", { class: "small" }, s.map(x => x.de).join(" "))));
  };
  const field = (k, label, opts = {}) => {
    const inp = h("input", { class: "inp sm", type: opts.type || "text", value: c[k] || "", placeholder: opts.ph || "", inputmode: opts.num ? "numeric" : null, autocomplete: "off" });
    let inEl = null;
    if (opts.place) {
      inEl = h("input", { class: "inp sm in", value: c[k + "In"] || huIn(c[k]), placeholder: "ungarisch „in …“" });
      inEl.addEventListener("input", () => { c[k + "In"] = inEl.value.trim(); refresh(); });
    }
    inp.addEventListener("input", () => { c[k] = inp.value.trim(); if (inEl && !c[k + "InManual"]) { inEl.value = huIn(c[k]); c[k + "In"] = ""; } refresh(); });
    if (inEl) inEl.addEventListener("input", () => { c[k + "InManual"] = !!inEl.value.trim(); });
    return h("label", { class: "fld" }, h("span", null, label), inp, inEl ? h("span", { class: "fld-in" }, h("small", null, "auf Ungarisch „in …“ (bei ungarischen Orten oft -on/-en, z. B. Budapesten, Szabadkán):"), inEl) : null);
  };
  const select = (k, label, list, onCh) => {
    const sel = h("select", { class: "inp sm", onchange: e => { c[k] = e.target.value; onCh && onCh(); refresh(); } }, list.map(o => h("option", { value: o[0], selected: (c[k] || "") === o[0] ? "" : null }, o[1] + (o[0] && o[0] !== "*" && o[0] !== o[1] ? " – " + o[0] : ""))));
    return h("label", { class: "fld" }, h("span", null, label), sel);
  };
  const multi = (k, label, list) => h("div", { class: "fld" }, h("span", null, label), h("div", { class: "chips" }, list.map(o => {
    const on = (c[k] || []).includes(o[0]);
    const b = h("button", { class: "chip" + (on ? " on" : ""), type: "button", onclick: () => { const a = c[k] || (c[k] = []); const i = a.indexOf(o[0]); if (i >= 0) a.splice(i, 1); else a.push(o[0]); b.classList.toggle("on"); refresh(); } }, o[1]);
    return b;
  })));
  const jobOwn = field("jobOwn", "Beruf auf Ungarisch", { ph: "z. B. területi képviselő" });
  jobOwn.hidden = c.job !== "*";
  const status = select("status", "Familienstand", CV_STATUS[S.gender === "f" ? "f" : "m"]);
  wrap.append(h("div", { class: "page" },
    h("div", { class: "tip-row" }, svg(mascot(52, "happy")), h("div", { class: "tip" }, "Trag deine echten Daten ein. Sie bleiben nur auf diesem Handy. Daraus entsteht dein Lebenslauf auf Ungarisch – den lernst du, sprichst ihn und schreibst ihn von Hand ab.")),
    h("div", { class: "card" }, h("b", null, "Ich"),
      field("fam", "Nachname", { ph: "z. B. Kovács" }), field("given", "Vorname (ungarisch, wenn es eine Form gibt)", { ph: "z. B. András" }),
      field("bday", "Geburtsdatum", { type: "date" }), field("bplace", "Geburtsort", { place: true, ph: "z. B. Berlin" }),
      select("country", "Geburtsland", CV_COUNTRIES.map(x => [x[0], x[2]])),
      field("live", "Wohnort heute", { place: true, ph: "z. B. Hamburg" }), field("liveSince", "dort seit (Jahr, optional)", { num: true, ph: "z. B. 2010" })),
    h("div", { class: "card" }, h("b", null, "Beruf & Schule"),
      select("job", "Beruf", CV_JOBS, () => { jobOwn.hidden = c.job !== "*"; }), jobOwn,
      field("company", "Firma – Art auf Ungarisch (optional)", { ph: "z. B. német (= deutschen)" }),
      select("degree", "Abschluss", CV_DEGREES)),
    h("div", { class: "card" }, h("b", null, "Familie"),
      status, field("partner", "Name Ehepartner/in (optional)"), field("kids", "Anzahl Kinder (0 = keine)", { num: true }),
      field("mother", "Name der Mutter"), field("motherYear", "Geburtsjahr der Mutter", { num: true }), field("motherPlace", "Geburtsort der Mutter", { place: true }),
      field("father", "Name des Vaters (optional)")),
    h("div", { class: "card" }, h("b", null, "Ungarische Vorfahren"),
      field("gf", "Großvater – Name"), field("gfYear", "Großvater – Geburtsjahr", { num: true }), field("gfPlace", "Großvater – Geburtsort", { place: true }),
      field("ggf", "Urgroßvater – Name"), field("ggfYear", "Urgroßvater – Geburtsjahr", { num: true }), field("ggfPlace", "Urgroßvater – Geburtsort", { place: true }),
      h("label", { class: "radio" }, h("input", { type: "checkbox", checked: c.citizen ? "" : null, onchange: e => { c.citizen = e.target.checked; refresh(); } }), "Der Vorfahr war ungarischer Staatsbürger (sonst: „ungarischer Herkunft“)")),
    h("div", { class: "card" }, h("b", null, "Sprachen & Freizeit"),
      select("native", "Muttersprache", CV_NATIVE), multi("langs", "Ich spreche auch", CV_LANGS), multi("hobbies", "In meiner Freizeit", CV_HOBBIES)),
    h("h2", { class: "sec" }, "Dein Lebenslauf auf Ungarisch"),
    h("div", { class: "card" }, preview,
      h("div", { class: "row" },
        h("button", { class: "pill", onclick: () => { const s = cvSentences(); if (s.length) say(s.map(x => x.hu).join(" "), "sr", true); } }, ico("volume", 18), "Vorlesen"),
        h("button", { class: "pill", onclick: async () => { try { await navigator.clipboard.writeText(cvText()); toast("Kopiert"); } catch (e) { toast("Kopieren nicht möglich"); } } }, ico("doc", 18), "Kopieren"),
        h("button", { class: "pill", onclick: () => go("#/prep/cvspeak") }, ico("mic", 18), "Sprechen"),
        h("button", { class: "pill", onclick: () => go("#/prep/write") }, ico("doc", 18), "Auswendig schreiben"),
        h("button", { class: "pill", onclick: () => go("#/prep/hand") }, ico("check", 18), "Handschrift prüfen")),
      h("p", { class: "small" }, "Die Sätze sind nach festen Regeln gebaut (Endungen, Datum, Jahr). Lass den fertigen Text trotzdem einmal von deinem Tutor oder einem Muttersprachler prüfen, bevor du ihn abgibst."))));
  refresh();
  return wrap;
}

// ---------- Lebenslauf sprechen ----------
function viewCvSpeak() {
  const items = cvSentences();
  if (items.length < 3) { toast(PT.needCv); setTimeout(() => go("#/prep/cv"), 0); return h("div"); }
  const L = shell("#/prep"); CUR_VOICE = myVoice();
  let i = 0, right = 0;
  function show() {
    if (i >= items.length) return prepFinish(L, "Lebenslauf gesprochen!", Math.round(right / items.length * 100), "cvspeak", [right + " von " + items.length + " Sätzen richtig"]);
    L.prog(i / items.length); L.body.innerHTML = "";
    const it = items[i], hide = strictOn();
    const txt = h("div", { class: "sr-mid" + (hide ? " hidden-txt" : "") }, it.hu);
    let tries = 0, done = false;
    const next = ok => { if (done) return; done = true; if (ok) right++; L.sheet(ok, ok ? pick(PRAISE) : "Nochmal üben", ok ? null : it.hu, () => { i++; show(); }); };
    L.body.append(h("div", { class: "qarea" }, h("div", { class: "l-title" }, hide ? "Sag es auf Ungarisch" : "Sprich nach"),
      h("div", { class: "de-mid" }, it.de), txt,
      h("div", { class: "row center" }, hide ? h("button", { class: "pill", onclick: e => { txt.classList.remove("hidden-txt"); e.currentTarget.remove(); } }, ico("bulb", 18), "Lösung") : null, speakBtn(it.hu, "", myVoice())),
      micWidget([it.hu], (s, heard, err) => {
        if (s == null) { if (isTechErr(err)) nb.hidden = false; return; }
        tries++; if (s >= passMark()) next(true); else if (tries >= 3) next(false);
      })));
    const nb = L.button("Weiter ohne Sprechen", () => { if (!done) { done = true; i++; show(); } }); nb.classList.add("ghost"); nb.hidden = canListen;
  }
  show();
  return L.root;
}

// ---------- Konsul-Gespräch ----------
function viewInterview() {
  const qs = interviewPool(), L = shell("#/prep");
  CUR_VOICE = voiceOf("konzul");
  let i = 0, right = 0;
  if (cvSentences().length < 3) toast(PT.needCv);
  function show() {
    if (i >= qs.length) return prepFinish(L, "Gespräch beendet", Math.round(right / qs.length * 100), "interview",
      [right + " von " + qs.length + " Antworten gut verstanden", strictOn() ? "Prüfungsmodus: streng bewertet." : "Tipp: Schalte den Prüfungsmodus ein, wenn es gut klappt."]);
    L.prog(i / qs.length); L.body.innerHTML = "";
    const q = qs[i], hide = strictOn();
    const ans = h("div", { class: "sr-mid" + (hide ? " hidden-txt" : "") }, q.a);
    let tries = 0, done = false;
    const next = ok => { if (done) return; done = true; if (ok) right++; L.sheet(ok, ok ? pick(PRAISE) : "Das üben wir noch", ok ? null : "Musterantwort: " + q.a, () => { i++; show(); }); };
    L.body.append(h("div", { class: "qarea" },
      h("div", { class: "l-title" }, "Der Konsul fragt"),
      speaker("konzul", [h("b", { class: "bub-sr" }, q.q), " ", speakBtn(q.q, "sm")]),
      hide ? null : h("div", { class: "small center" }, q.qde),
      h("div", { class: "q-label" }, "Deine Antwort auf Ungarisch:"), ans,
      h("div", { class: "row center" }, hide ? h("button", { class: "pill", onclick: e => { ans.classList.remove("hidden-txt"); e.currentTarget.remove(); } }, ico("bulb", 18), "Musterantwort") : null, speakBtn(q.a, "", myVoice())),
      micWidget([q.a], (s, heard, err) => {
        if (s == null) { if (isTechErr(err)) nb.hidden = false; return; }
        tries++; if (s >= passMark()) next(true); else if (tries >= 3) next(false);
      })));
    setTimeout(() => say(q.q), 150);
    const nb = L.button("Weiter ohne Sprechen", () => { if (!done) { done = true; i++; show(); } }); nb.classList.add("ghost"); nb.hidden = canListen;
  }
  show();
  return L.root;
}

// ---------- Diktat / Lebenslauf schreiben ----------
function dictPool() {
  const open = MODULES.filter(m => unlocked(m));
  const phr = open.flatMap(modItems).filter(it => sr(it).split(" ").length >= 3 && sr(it).length <= 70).map(it => ({ hu: sr(it), de: it.de }));
  const cvs = cvSentences().map(x => ({ hu: x.hu, de: x.de }));
  const gen = GENERAL_QA.map(g => ({ hu: g[2], de: "" }));
  return shuffle(shuffle(phr).slice(0, 5).concat(shuffle(cvs).slice(0, 2), shuffle(gen).slice(0, 1))).slice(0, 8);
}
function viewDictation(mode) {
  const items = mode === "cv" ? cvSentences() : dictPool();
  if (mode === "cv" && items.length < 3) { toast(PT.needCv); setTimeout(() => go("#/prep/cv"), 0); return h("div"); }
  const L = shell("#/prep"); CUR_VOICE = "f";
  let i = 0, right = 0;
  function show() {
    if (i >= items.length) return prepFinish(L, mode === "cv" ? "Lebenslauf geschrieben!" : "Diktat fertig!", Math.round(right / items.length * 100), mode === "cv" ? "write" : "dict",
      [right + " von " + items.length + " Sätzen fehlerfrei", "Akzente zählen – genau wie beim Konsul."]);
    L.prog(i / items.length); L.body.innerHTML = "";
    const it = items[i];
    const inp = h("textarea", { class: "inp area", rows: "3", placeholder: "Auf Ungarisch schreiben …", autocapitalize: "sentences", autocomplete: "off", spellcheck: "false" });
    const area = h("div", { class: "qarea" });
    if (mode === "cv") area.append(h("div", { class: "l-title" }, "Schreib den Satz aus deinem Lebenslauf"), h("div", { class: "de-mid" }, it.de));
    else area.append(h("div", { class: "l-title" }, "Hör zu und schreib"), h("div", { class: "row center" }, speakBtn(it.hu, "lg")), h("p", { class: "small center" }, "Nochmal tippen = langsamer."));
    area.append(inp, huKeys(inp, () => check.disabled = !inp.value.trim()));
    L.body.append(area);
    if (mode !== "cv") setTimeout(() => say(it.hu), 150);
    const check = L.button("Prüfen", () => {
      const r = wordCheck(it.hu, inp.value.trim(), true), loose = wordCheck(it.hu, inp.value.trim(), false);
      const ok = r.ok;
      inp.disabled = true; area.querySelector(".keys").remove(); area.append(wordCheckView(r));
      if (ok) right++;
      const extra = !r.ok && loose.ok ? "Nur Akzente falsch – beim Konsul zählt das als Fehler." : !r.ok ? Math.round(r.score * 100) + " % der Wörter richtig." : null;
      say(it.hu);
      L.sheet(ok, ok ? pick(PRAISE) : "Noch nicht fehlerfrei", extra, () => { i++; show(); });
    }, true);
    inp.addEventListener("input", () => check.disabled = !inp.value.trim());
  }
  show();
  return L.root;
}

// ---------- Lesen ----------
function viewReadList() {
  const st = prepState().read || {};
  const wrap = h("div", null, prepTop(PT.read));
  wrap.append(h("div", { class: "page" },
    h("div", { class: "tip-row" }, svg(mascot(52, "happy")), h("div", { class: "tip" }, "Lies den Text zuerst still, dann laut. Danach beantwortest du Fragen auf Ungarisch.")),
    h("div", { class: "step-list" }, READINGS.map((r, k) => h("button", { class: "step-row", onclick: () => go("#/prep/read/" + k) },
      h("span", { class: "sr-ico" }, ico("book", 20)), h("span", { class: "sr-txt" }, h("b", null, r.title), h("small", null, "Niveau " + r.lvl)), st[k] != null ? h("span", { class: "sr-stat" }, st[k] + " %") : null)))));
  return wrap;
}
function viewReading(k) {
  const r = READINGS[k], L = shell("#/prep/read"); CUR_VOICE = "f";
  let i = -1, right = 0;
  const textCard = open => h("details", { class: "read-card", open: open ? "" : null }, h("summary", null, r.title + " · " + r.lvl),
    h("p", { class: "read-hu" }, r.text), h("div", { class: "row" }, speakBtn(r.text, "", "f")),
    strictOn() ? null : h("details", null, h("summary", { class: "small" }, "Deutsche Zusammenfassung"), h("p", { class: "small" }, r.de)));
  function show() {
    L.body.innerHTML = "";
    if (i < 0) { L.prog(0); L.body.append(h("div", { class: "qarea" }, h("div", { class: "l-title" }, "Lies den Text"), textCard(true))); L.button("Zu den Fragen", () => { i = 0; show(); }); return; }
    if (i >= r.qs.length) {
      const pct = Math.round(right / r.qs.length * 100), st = prepState(); st.read = st.read || {}; st.read[k] = Math.max(st.read[k] || 0, pct);
      return prepFinish(L, "Text verstanden?", pct, null, [right + " von " + r.qs.length + " richtig"]);
    }
    L.prog((i + 1) / (r.qs.length + 1));
    const q = r.qs[i], ans = q[2][0];
    const btns = shuffle(q[2]).map(o => h("button", { class: "opt" }, o));
    L.body.append(h("div", { class: "qarea" }, textCard(false), h("div", { class: "l-title" }, q[0]), strictOn() ? null : h("div", { class: "small" }, q[1]), h("div", { class: "opts" }, btns)));
    let sel = null;
    btns.forEach(b => b.addEventListener("click", () => { btns.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b; chk.disabled = false; }));
    const chk = L.button("Prüfen", () => {
      btns.forEach(x => x.disabled = true); const ok = sel.textContent === ans;
      sel.classList.add(ok ? "right" : "wrong"); btns.forEach(x => { if (x.textContent === ans) x.classList.add("right"); });
      if (ok) right++;
      L.sheet(ok, ok ? pick(PRAISE) : "Leider falsch", ok ? null : "Lösung: " + ans, () => { i++; show(); });
    }, true);
  }
  show();
  return L.root;
}

// ---------- Grammatik ----------
function viewGramList() {
  const st = prepState().gram || {};
  const wrap = h("div", null, prepTop(PT.gram));
  wrap.append(h("div", { class: "page" },
    h("div", { class: "tip-row" }, svg(mascot(52, "happy")), h("div", { class: "tip" }, "Beim Konsul zählt korrektes Ungarisch. Jede Übung erklärt zuerst kurz die Regel, dann 10 Aufgaben.")),
    h("div", { class: "step-list" }, GRAMMAR.map(g => h("button", { class: "step-row", onclick: () => go("#/prep/gram/" + g.id) },
      h("span", { class: "sr-ico" }, ico("bulb", 20)), h("span", { class: "sr-txt" }, h("b", null, g.title), h("small", null, g.items.length + " Aufgaben im Pool")), st[g.id] != null ? h("span", { class: "sr-stat" }, st[g.id] + " %") : null)))));
  return wrap;
}
function viewGrammar(g) {
  const L = shell("#/prep/gram"), qs = shuffle(g.items).slice(0, 10);
  let i = -1, right = 0;
  function show() {
    L.body.innerHTML = "";
    if (i < 0) { L.prog(0); L.body.append(h("div", { class: "qarea" }, h("div", { class: "l-title" }, g.title), h("div", { class: "tip-row" }, svg(mascot(52, "happy")), h("div", { class: "tip", html: g.rule })))); L.button("Los geht's", () => { i = 0; show(); }); return; }
    if (i >= qs.length) {
      const pct = Math.round(right / qs.length * 100), st = prepState(); st.gram = st.gram || {}; st.gram[g.id] = Math.max(st.gram[g.id] || 0, pct);
      return prepFinish(L, g.title, pct, null, [right + " von " + qs.length + " richtig"]);
    }
    L.prog(i / qs.length);
    const n = g.n || 3, q = qs[i], opts = q.slice(1, 1 + n), why = q[1 + n] || null, ans = q[1];
    const btns = shuffle(opts).map(o => h("button", { class: "opt" }, o));
    L.body.append(h("div", { class: "qarea" }, h("div", { class: "l-title" }, "Welche Form passt?"), h("div", { class: "de-mid" }, q[0]), h("div", { class: "opts" }, btns)));
    let sel = null;
    btns.forEach(b => b.addEventListener("click", () => { btns.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); sel = b; chk.disabled = false; }));
    const chk = L.button("Prüfen", () => {
      btns.forEach(x => x.disabled = true); const ok = sel.textContent === ans;
      sel.classList.add(ok ? "right" : "wrong"); btns.forEach(x => { if (x.textContent === ans) x.classList.add("right"); });
      if (ok) right++;
      L.sheet(ok, ok ? pick(PRAISE) : "Leider falsch", [ok ? null : "Richtig: " + ans, why].filter(Boolean).join(" · ") || null, () => { i++; show(); });
    }, true);
  }
  show();
  return L.root;
}

// ---------- Handschrift ----------
function viewHand() {
  const wrap = h("div", null, prepTop(PT.hand));
  const cvs = cvSentences();
  let target = "";
  const tgtBox = h("div", { class: "cv-text" });
  const setTarget = (t, hide) => {
    target = t; tgtBox.innerHTML = "";
    if (!t) return;
    const p = h("p", { class: "cv-hu" + (hide ? " hidden-txt" : "") }, t);
    tgtBox.append(p, h("div", { class: "row" }, speakBtn(t, "", "f"), hide ? h("button", { class: "pill", onclick: e => { p.classList.remove("hidden-txt"); e.currentTarget.remove(); } }, ico("bulb", 18), "Text zeigen") : null));
  };
  const photo = h("div", { class: "hand-photo" });
  let file = null;
  const fileInp = h("input", { type: "file", accept: "image/*", hidden: "", onchange: e => {
    file = e.target.files && e.target.files[0]; photo.innerHTML = "";
    if (file) { aiBtn.hidden = false; photo.append(h("img", { src: URL.createObjectURL(file), alt: "Dein Foto" })); lensBtn.hidden = !(navigator.canShare && navigator.canShare({ files: [file] })); }
  } });
  const lensBtn = h("button", { class: "pill", hidden: "", onclick: async () => {
    try { await navigator.share({ files: [file], title: "Handschrift" }); } catch (e) {}
  } }, ico("next", 18), "Foto an Google Lens teilen");
  const aiOut = h("div");
  const aiBtn = h("button", { class: "cta", hidden: "", onclick: () => { if (!target) return toast(PA.err.bad); const box = h("div"); aiOut.innerHTML = ""; aiOut.append(box); aiGate(box, () => handAiCheck(file, target, aiOut)); } }, PA.handAi);
  const txt = h("textarea", { class: "inp area", rows: "4", placeholder: "Hier den von Google Lens erkannten Text einfügen …", spellcheck: "false" });
  const res = h("div");
  const pasteBtn = h("button", { class: "pill", onclick: async () => { try { txt.value = await navigator.clipboard.readText(); } catch (e) { toast("Bitte lange ins Feld tippen → Einfügen"); } } }, ico("doc", 18), "Einfügen");
  const checkBtn = h("button", { class: "cta", onclick: () => {
    res.innerHTML = "";
    if (!target) return toast("Wähle zuerst oben einen Text.");
    if (!txt.value.trim()) return toast("Erst den erkannten Text einfügen.");
    const r = wordCheck(target, txt.value.replace(/\s+/g, " ").trim(), true), loose = wordCheck(target, txt.value.replace(/\s+/g, " ").trim(), false);
    res.append(h("div", { class: "card" }, h("b", null, r.ok ? "Fehlerfrei – kitűnő!" : Math.round(r.score * 100) + " % der Wörter richtig"),
      !r.ok && loose.ok ? h("p", { class: "small" }, "Nur Akzente fehlen oder sind falsch. Prüf auf dem Foto, ob du sie geschrieben hast – Google Lens übersieht manchmal kleine Striche.") : null,
      wordCheckView(r)));
  } }, "Prüfen");
  const choose = h("div", { class: "row" },
    cvs.length >= 3 ? h("button", { class: "pill", onclick: () => setTarget(cvSentences().map(x => x.hu).join(" ")) }, ico("doc", 18), "Mein Lebenslauf") : null,
    h("button", { class: "pill", onclick: () => { const p = dictPool()[0]; setTarget(p ? p.hu : "", true); if (p) say(p.hu); } }, ico("ear", 18), "Diktat-Satz"),
    h("button", { class: "pill", onclick: () => setTarget(pick(GENERAL_QA)[2]) }, ico("chat", 18), "Konsul-Antwort"));
  wrap.append(h("div", { class: "page" },
    h("div", { class: "tip-row" }, svg(mascot(52, "happy")), h("div", { class: "tip" }, "Beim Konsul schreibst du von Hand. So übst du: Text wählen, auf Papier schreiben, fotografieren. Die App selbst kann Handschrift nicht lesen – das macht Google Lens (auf Android kostenlos dabei). Den erkannten Text fügst du hier ein, die App zeigt jeden Fehler.")),
    h("div", { class: "card" }, h("b", null, "1. Was schreibst du?"), choose, tgtBox),
    h("div", { class: "card" }, h("b", null, "2. Auf Papier schreiben und fotografieren"), h("p", { class: "small" }, "Gut lesbar, dunkler Stift, Blatt gerade halten."),
      h("div", { class: "row" }, h("button", { class: "pill", onclick: () => fileInp.click() }, ico("addhome", 18), "Foto machen"), lensBtn), fileInp, photo),
    h("div", { class: "card" }, h("b", null, PA.handAi), h("p", { class: "small" }, PA.handAiTxt), aiBtn, aiOut),
    h("div", { class: "card" }, h("b", null, "3. Text erkennen lassen"),
      h("p", { class: "small" }, "„Foto an Google Lens teilen“ antippen (oder Google Lens öffnen und das Foto wählen) → „Text“ → „Alles auswählen“ → „Kopieren“. Zurück in die App und einfügen."),
      h("div", { class: "row" }, pasteBtn), txt, checkBtn),
    res,
    h("details", { class: "card" }, h("summary", null, h("b", null, "Ohne Google Lens: selbst vergleichen")),
      h("p", { class: "small" }, "Leg Foto und Text nebeneinander und prüf: Akzente (á é í ó ö ő ú ü ű) – lange Doppelpunkte ő/ű statt ö/ü – Doppelbuchstaben (tt, ll, nn) – Großschreibung am Satzanfang und bei Namen – Punkt am Satzende."))));
  return wrap;
}

// ---------- Unterlagen ----------
function viewDocs() {
  const D = S.docs || (S.docs = {}), c = cv();
  const wrap = h("div", null, prepTop(PT.docs));
  const count = h("b");
  const upd = () => { save(); count.textContent = DOCS.filter(d => (D[d.k] || {}).done).length + " von " + DOCS.length + " erledigt"; };
  const list = DOCS.map(d => {
    const st = D[d.k] || (D[d.k] = {});
    const name = d.who ? c[d.who] : "";
    const box = (key, label) => h("label", { class: "radio" }, h("input", { type: "checkbox", checked: st[key] ? "" : null, onchange: e => {
      st[key] = e.target.checked; st.done = d.tr ? !!(st.got && st.tr) : !!st.got; upd(); } }), label);
    return h("div", { class: "card doc" + (st.done ? " done" : "") },
      h("b", null, d.t + (name ? " (" + name + ")" : "")),
      d.hint ? h("p", { class: "small" }, d.hint) : null,
      box("got", d.tr ? "Original besorgt" : "Erledigt"),
      d.tr ? box("tr", "Vom vereidigten Übersetzer ins Ungarische übersetzt") : null,
      d.link ? h("div", { class: "row" }, h("button", { class: "pill", onclick: () => go(d.link) }, ico("doc", 18), "Zum Lebenslauf")) : null);
  });
  wrap.append(h("div", { class: "page" },
    h("div", { class: "tip-row" }, svg(mascot(52, "happy")), h("div", { class: "tip" }, "Die Urkunden müssen eine lückenlose Kette bilden: vom ungarischen Vorfahren bis zu dir. Alle fremdsprachigen Urkunden brauchen eine beglaubigte ungarische Übersetzung. Die Mappe nimmst du zum Gespräch mit.")),
    h("div", { class: "card" }, count,
      h("p", { class: "small" }, "Wichtig: Stell den Antrag beim ungarischen Konsulat in dem Land, in dem du wohnst. Wer z. B. in Deutschland lebt und in Belgrad antritt, wirkt verdächtig und kann zusätzlich zur Sprachprüfung nach Ungarn geschickt werden."),
      h("p", { class: "small" }, "Welche Unterlagen genau nötig sind, legt das Konsulat fest – frag dort vor dem Termin nach. Diese Liste ist eine Lernhilfe, keine Rechtsberatung.")),
    list));
  upd();
  return wrap;
}

// ---------- KI-Hilfe (über den eigenen Server → Google Gemini) ----------
// Deutsche App: Server magyar-beta, KI-Zugang mit eigenem Code (S.aiCode). Apps mit Einladungscode (BETA_URL) nutzen S.code.
const AI_FALLBACK = "https://magyar-beta.pricaj-srpski.workers.dev";
const PA = {
  lang: "de",
  talk: "Freies Gespräch mit dem KI-Konsul", talkSub: "Der Konsul fragt spontan nach – die KI korrigiert jede Antwort",
  gateTitle: "KI-Zugang", gateText: "Für die KI-Übungen brauchst du einmalig einen Zugangscode. Du erzeugst ihn auf deiner Übersichtsseite (magyar-beta …/admin) unter „Einladung erstellen“ und trägst hier nur den Code ein (z. B. ABCD-1234).",
  gateBtn: "Freischalten", gateBad: "Dieser Code passt nicht. Bitte prüfen.",
  consentTitle: "Hinweis zur KI", consentText: "Für diese Übung schicke ich deine Antworten (und bei der Handschrift das Foto) zusammen mit deinem ungarischen Lebenslauf über unseren Server an Google Gemini zur Auswertung. Google kann die Eingaben bei der kostenlosen Stufe zur Verbesserung nutzen. Gespeichert wird bei uns nichts außer der Anzahl der Anfragen.",
  consentOk: "Einverstanden", consentNo: "Lieber nicht",
  thinking: "Der Konsul überlegt …", checking: "Die KI prüft …",
  you: "Du", consul: "Konsul",
  answer: "Deine Antwort auf Ungarisch", send: "Senden", typeHere: "… oder hier tippen",
  correct: "Richtig!", better: "Besser so:", score: "Bewertung",
  showTr: "Übersetzung", endBtn: "Gespräch beenden", talkDone: "Gespräch beendet",
  talkLines: (n, avg) => [n + " Antworten bewertet · Durchschnitt " + avg + " von 10", "Lies die Korrekturen oben in Ruhe nach – genau diese Fehler übst du als Nächstes."],
  err: { code: "Der KI-Zugang ist nicht (mehr) freigeschaltet.", nokey: "Die KI ist noch nicht eingerichtet (Schlüssel fehlt auf dem Server).", limit: "Für heute sind die KI-Anfragen aufgebraucht – morgen geht es weiter.", ai: "Die KI hat gerade nicht geantwortet. Bitte nochmal versuchen.", net: "Keine Verbindung zum Server. Internet prüfen und nochmal versuchen.", big: "Das Foto ist zu groß.", bad: "Die Anfrage war ungültig." },
  retry: "Nochmal versuchen",
  handAi: "Mit KI prüfen", handAiTxt: "Die KI liest deine Handschrift direkt vom Foto – ohne Google Lens.",
  handRead: "So hat die KI deine Schrift gelesen:", handFix: "Korrigiert:", handLeg: "Lesbarkeit:",
};
const aiUrl = () => BETA_URL || AI_FALLBACK;
const aiCode = () => BETA_URL ? S.code : S.aiCode;
async function aiCall(task, data) {
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 45000);
  try {
    const r = await fetch(aiUrl() + "/ai", { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
      body: JSON.stringify(Object.assign({ code: aiCode(), device: DEVICE, lang: PA.lang, task }, data)) });
    const j = await r.json().catch(() => ({ ok: false, reason: "ai" }));
    return j;
  } catch (e) { return { ok: false, reason: "net" }; } finally { clearTimeout(t); }
}
const aiErr = r => PA.err[(r && r.reason) || "ai"] || PA.err.ai;
// Zugang + Einwilligung prüfen; ruft onReady() auf, sobald alles passt
function aiGate(box, onReady) {
  box.innerHTML = "";
  if (!aiCode()) {
    const inp = h("input", { class: "inp", placeholder: "ABCD-1234", autocapitalize: "characters", autocomplete: "off", spellcheck: "false" });
    const msg = h("p", { class: "small" });
    const btn = h("button", { class: "cta", onclick: async () => {
      const code = inp.value.trim().toUpperCase(); if (!code) return;
      btn.disabled = true; msg.textContent = "…";
      try {
        const r = await fetch(aiUrl() + "/activate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, device: DEVICE, platform: PLATFORM, build: APP_BUILD }) }).then(x => x.json());
        if (r.ok) { S.aiCode = code; save(); return aiGate(box, onReady); }
        msg.textContent = PA.gateBad;
      } catch (e) { msg.textContent = PA.err.net; }
      btn.disabled = false;
    } }, PA.gateBtn);
    box.append(h("div", { class: "card" }, h("b", null, PA.gateTitle), h("p", { class: "small" }, PA.gateText), inp, btn, msg));
    return;
  }
  if (!S.aiOk) {
    box.append(h("div", { class: "card" }, h("b", null, PA.consentTitle), h("p", { class: "small" }, PA.consentText),
      h("button", { class: "cta", onclick: () => { S.aiOk = true; save(); aiGate(box, onReady); } }, PA.consentOk),
      h("button", { class: "link", onclick: () => go("#/prep") }, PA.consentNo)));
    return;
  }
  onReady();
}
function aiErrors(res) {
  const list = (res && Array.isArray(res.errors) ? res.errors : []).filter(e => e && (e.wrong || e.right));
  return list.length ? h("ul", { class: "ai-errs" }, list.slice(0, 6).map(e => h("li", null, h("s", null, e.wrong || ""), " → ", h("b", null, e.right || ""), e.why ? h("small", null, " · " + e.why) : null))) : null;
}

// ---------- Freies Gespräch mit dem KI-Konsul ----------
function viewTalk() {
  const L = shell("#/prep"); CUR_VOICE = voiceOf("konzul");
  const gate = h("div", { class: "qarea" }); L.body.append(gate); L.foot.innerHTML = "";
  aiGate(gate, () => { gate.remove(); start(); });
  const cvTxt = cvSentences().map(x => x.hu).join(" ");
  const hist = [], scores = [];
  const chat = h("div", { class: "chat" });
  const scrollDown = () => setTimeout(() => { const el = chat.lastChild; if (el) { el.style.scrollMarginBottom = ((L.foot.offsetHeight || 0) + 16) + "px"; el.scrollIntoView({ behavior: "smooth", block: "end" }); } }, 80);
  function bubble(mine, text, extra) {
    chat.append(h("div", { class: "msg " + (mine ? "me" : "them") }, svg(avatar(mine ? me() : "konzul", 44, "talk")),
      h("div", { class: "msg-bub" }, h("small", null, mine ? PA.you : PA.consul), h("div", { class: "bub-sr" }, text, " ", mine ? null : speakBtn(text, "sm")), extra || null)));
    scrollDown();
  }
  function waiting(txt) { L.foot.className = "lfoot"; L.foot.innerHTML = ""; L.foot.append(h("div", { class: "mic-status center" }, txt)); }
  function failed(r, again) {
    L.foot.className = "lfoot"; L.foot.innerHTML = "";
    L.foot.append(h("div", { class: "small center" }, aiErr(r)), h("button", { class: "cta", onclick: again }, PA.retry));
  }
  async function turn(answer) {
    waiting(answer ? PA.checking : PA.thinking);
    const r = await aiCall("talk", { cv: cvTxt, history: hist, answer: answer || "" });
    if (!r.ok || !r.res || !r.res.reply) return failed(r, () => turn(answer));
    const res = r.res;
    if (answer) {
      hist.push({ r: "a", t: answer });
      const sc = Math.max(0, Math.min(10, parseInt(res.score) || 0)); scores.push(sc);
      const fb = res.ok ? h("div", { class: "ai-fb good" }, PA.correct, " · " + PA.score + " " + sc + "/10")
        : h("div", { class: "ai-fb bad" }, h("div", null, PA.better), h("b", null, res.corrected || ""), aiErrors(res), h("small", null, PA.score + " " + sc + "/10"));
      bubble(true, answer, fb);
    }
    hist.push({ r: "k", t: res.reply });
    const tr = res.reply_tr && !strictOn() ? h("details", { class: "small" }, h("summary", null, PA.showTr), res.reply_tr) : null;
    bubble(false, res.reply, tr); say(res.reply);
    L.prog(Math.min(0.95, hist.length / 22));
    if (res.end || scores.length >= 12) return done();
    ask();
  }
  function ask() {
    L.foot.className = "lfoot tall"; L.foot.innerHTML = "";
    const inp = h("input", { class: "inp sm", placeholder: PA.typeHere, autocomplete: "off", spellcheck: "false" });
    const send = () => { const v = inp.value.trim(); if (v) turn(v); };
    inp.addEventListener("keydown", e => { if (e.key === "Enter") send(); });
    L.foot.append(h("div", { class: "reply" }, h("div", { class: "q-label" }, PA.answer),
      micWidget([""], (s, heard) => { if (heard && heard.trim()) turn(heard.trim()); }, { noDiff: true }),
      h("div", { class: "row" }, inp, h("button", { class: "pill", onclick: send }, PA.send)),
      h("button", { class: "link", onclick: done }, PA.endBtn)));
    scrollDown();
  }
  function done() {
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length * 10) / 10 : 0;
    const body = L.body, keep = chat;
    prepFinish(L, PA.talkDone, Math.round(avg * 10), "talk", PA.talkLines(scores.length, avg));
    body.append(h("div", { class: "page" }, keep));
  }
  function start() { L.body.append(h("div", { class: "scene-wrap small" }, svg(scene(20, S.gender))), chat); turn(""); }
  return L.root;
}

// Foto verkleinern (max. 1400 px, JPEG) → Base64 ohne Präfix
function photoB64(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1400 / Math.max(img.width, img.height)), c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      res(c.toDataURL("image/jpeg", 0.8).split(",")[1]);
    };
    img.onerror = rej; img.src = url;
  });
}
async function handAiCheck(file, target, out) {
  out.innerHTML = ""; out.append(h("div", { class: "card" }, h("p", { class: "small" }, PA.checking)));
  let img; try { img = await photoB64(file); } catch (e) { out.innerHTML = ""; return out.append(h("div", { class: "card" }, PA.err.bad)); }
  const r = await aiCall("hand", { image: img, target: target || "" });
  out.innerHTML = "";
  if (!r.ok || !r.res) return out.append(h("div", { class: "card" }, h("p", null, aiErr(r))));
  const res = r.res, card = h("div", { class: "card" });
  card.append(h("b", null, PA.handRead), h("p", { class: "cv-hu" }, res.text || "–"));
  if (target && res.text) card.append(wordCheckView(wordCheck(target, String(res.text).replace(/\s+/g, " ").trim(), true)));
  if (!res.ok && res.corrected) card.append(h("b", null, PA.handFix), h("p", { class: "cv-hu" }, res.corrected));
  const errs = aiErrors(res); if (errs) card.append(errs);
  if (res.legible) card.append(h("p", { class: "small" }, PA.handLeg + " " + res.legible));
  out.append(card);
}
