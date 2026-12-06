/* Beszélj magyarul – Sprich Ungarisch. Vanilla JS, keine Abhängigkeiten. Läuft im Browser (PWA) und in der Android-App (APK). */
"use strict";

// ---------- Zustand ----------
const STORE_KEY = "magyar_v1";
const defaultState = { mods: {}, xp: 0, streak: 0, lastDay: null, gender: "m", rate: 0.85, laut: true, unlockAll: false };
let S;
try { S = Object.assign({}, defaultState, JSON.parse(localStorage.getItem(STORE_KEY) || "{}")); } catch (e) { S = Object.assign({}, defaultState); }
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {} }
function modState(id) { return S.mods[id] || (S.mods[id] = { best: 0, learned: false, spoken: 0, dialog: false }); }
function dayKey(d) { return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function touchStreak() {
  const t = dayKey(new Date()); if (S.lastDay === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  S.streak = S.lastDay === dayKey(y) ? S.streak + 1 : 1; S.lastDay = t; save();
}
function addXP(n) { if (n > 0) { S.xp += n; touchStreak(); save(); } }

// ---------- Hilfsfunktionen ----------
const $app = () => document.getElementById("app");
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (k === "class") e.className = v;
    else if (k === "html") e.innerHTML = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(k, v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
}
const svg = html => h("span", { class: "svgwrap", html });
const ico = (name, size) => h("span", { class: "icowrap", html: icoSvg(name, size) });
const emo = (e, cls = "emo") => e ? h("span", { class: "emowrap", html: emojiHtml(e, cls) }) : null;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

function item(arr, modId) { return { sr: arr[0], de: arr[1], f: arr[2] || null, note: arr[3] || null, mod: modId, pic: PIC[arr[0]] || null }; }
function sr(it) { return S.gender === "f" && it.f ? it.f : it.sr; }
function modItems(m) { return m.words.map(w => item(w, m.id)).concat(m.phrases.map(p => item(p, m.id))); }
function allItemsUpTo(id) { return MODULES.filter(m => m.id <= id).flatMap(modItems); }
const ALL = MODULES.flatMap(modItems);
const me = () => S.gender === "f" ? "ti_f" : "ti_m";

// ---------- Text-Normalisierung ----------
// Ungarisch hat nur lateinische Schrift – die Namen cyrToLat/latToCyr bleiben als Durchreiche (gemeinsamer Code mit der Ungarisch-App)
function cyrToLat(s) { return String(s).toLowerCase(); }
function latToCyr(s) { return s; }
window.latToCyr = latToCyr;

const U = ["nulla","egy","kettő","három","négy","öt","hat","hét","nyolc","kilenc"];
const UU = ["","egy","két","három","négy","öt","hat","hét","nyolc","kilenc"];   // vor Zehnern/Hundertern: „két“
const T = ["","tizen","huszon","harminc","negyven","ötven","hatvan","hetven","nyolcvan","kilencven"];
const T0 = ["","tíz","húsz","harminc","negyven","ötven","hatvan","hetven","nyolcvan","kilencven"];
function num2sr(n) {
  if (n < 10) return U[n];
  if (n < 100) return n % 10 ? T[Math.floor(n / 10)] + U[n % 10] : T0[n / 10];
  if (n < 1000) { const k = Math.floor(n / 100); return (k === 1 ? "" : UU[k]) + "száz" + (n % 100 ? num2sr(n % 100) : ""); }
  if (n < 10000) { const k = Math.floor(n / 1000); return (k === 1 ? "" : UU[k]) + "ezer" + (n % 1000 ? num2sr(n % 1000) : ""); }
  return String(n);
}
function norm(s) {
  return cyrToLat(s).replace(/\d+/g, d => " " + num2sr(parseInt(d, 10)) + " ")
    .replace(/[.,!?;:¿¡"'„“”‚‘’»«()\-–—…]/g, " ").replace(/\s+/g, " ").trim();
}
// Akzente weg (á→a, ő→o …): die Spracherkennung setzt sie nicht immer zuverlässig
function strip(s) { return norm(s).toLowerCase().replace(/ß/g, "ss").replace(/[áà]/g, "a").replace(/[éè]/g, "e").replace(/í/g, "i").replace(/[óöőô]/g, "o").replace(/[úüűû]/g, "u"); }
function lev(a, b) {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const cur = [i]; for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = cur; }
  return prev[n];
}
function simRaw(a, b) { const L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 1; }
// Lautähnlicher Vergleich (beide Seiten gleich behandelt): ly = j, Doppelkonsonanten einfach (ll, tt, ssz),
// Auslaut b/p, d/t, g/k gleich
function phon(s) {
  return strip(s).toLowerCase().replace(/\bketto\b/g, "ket").replace(/ly/g, "j").replace(/dzs/g, "zs").replace(/([bcdfghjklmnprstvz])\1/g, "$1")
    .replace(/ssz/g, "sz").replace(/ggy/g, "gy").replace(/nny/g, "ny").replace(/tty/g, "ty").replace(/ccs/g, "cs").replace(/zzs/g, "zs")
    .replace(/b(?=\s|$)/g, "p").replace(/d(?=\s|$)/g, "t").replace(/g(?=\s|$)/g, "k");
}
function sim(a, b) {
  let best = Math.max(simRaw(strip(a), strip(b)), simRaw(phon(a), phon(b)));
  // auseinandergerissene Erkennung („jó nap“ ↔ „jónap“) zusammenziehen
  best = Math.max(best, simRaw(strip(a).replace(/ /g, ""), strip(b).replace(/ /g, "")), simRaw(phon(a).replace(/ /g, ""), phon(b).replace(/ /g, "")));
  // Ziel ist ein einzelnes Wort: auch jedes einzelne gehörte Wort vergleichen („egy kenyér“ → „kenyér“)
  if (!strip(b).includes(" ")) for (const w of strip(a).split(" ")) if (w) {
    best = Math.max(best, simRaw(w, strip(b)), simRaw(phon(w), phon(b)));
    // sehr kurze Wörter (ház, víz, tej): ein einziger abweichender Laut zählt noch als richtig
    const pw = phon(w), pb = phon(b);
    if (Math.max(pw.length, pb.length) <= 4 && lev(pw, pb) <= 1) best = Math.max(best, 0.8);
  }
  return best;
}
// Lautschrift für Deutschsprachige: s = sch, sz = ß, zs = sh (wie J in Journal), cs = tsch, gy = dj, ny = nj, ty = tj, ly = j,
// lange Vokale doppelt (á = aa), ő/ű = langes ö/ü. Das ungarische a klingt fast wie ein offenes o.
const LAUT3 = { "dzs":"dsch" }, LAUT2 = { "sz":"ß","zs":"sh","cs":"tsch","gy":"dj","ny":"nj","ty":"tj","ly":"j","dz":"ds" };
const LAUT1 = { "s":"sch","z":"s","c":"z","v":"w","á":"aa","é":"ee","í":"ii","ó":"oo","ő":"öö","ú":"uu","ű":"üü" };
function laut(s) {
  let o = "";
  for (let i = 0; i < s.length;) {
    let hit = null;
    for (const [tab, n] of [[LAUT3, 3], [LAUT2, 2], [LAUT1, 1]]) { const k = s.substr(i, n).toLowerCase(); if (tab[k] !== undefined) { hit = [tab[k], n]; break; } }
    if (!hit) { o += s[i]; i++; continue; }
    const up = s[i] !== s[i].toLowerCase(); o += up ? hit[0][0].toUpperCase() + hit[0].slice(1) : hit[0]; i += hit[1];
  }
  return o;
}

// ---------- Sprache: nativ (Android-App) oder Browser ----------
const NATIVE = window.SrpskiNative || null;
let voices = [];
function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
if (!NATIVE && window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
function voiceFor(lang) {
  const pref = lang === "sr" ? ["hu"] : ["de"];
  for (const p of pref) { const v = voices.find(v => v.lang.toLowerCase().replace("_", "-").startsWith(p)); if (v) return v; }
  return null;
}
// Aufgenommene Stimmen (audio/index.js, ElevenLabs): "f" = weiblich, "m" = männlich
let CUR_VOICE = "f", audioEl = null;
const voiceOf = charId => (CAST[charId] && CAST[charId].g) || "f";
const myVoice = () => S.gender === "f" ? "f" : "m";
function stopSpeech() {
  sayToken = null;
  if (curSrc) { try { curSrc.stop(); } catch (e) {} curSrc = null; }
  if (audioEl) { try { audioEl.pause(); } catch (e) {} audioEl = null; }
  if (NATIVE) { try { NATIVE.stop(); } catch (e) {} } else if (window.speechSynthesis) speechSynthesis.cancel();
}
// Aufnahmen über Web Audio abspielen: einmal geladen und entpackt, startet ein Wort ohne jede Ladepause –
// auch auf dem iPhone, das normale Audio-Elemente nicht vorlädt. Fallback: normales Audio-Element.
let actx = null, curSrc = null, sayToken = null;
const bufReady = new Map(), bufLoading = new Map(), audioCache = new Map();
function getCtx() {
  if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { actx = new C(); } catch (e) { return null; } }
  if (actx.state !== "running" && actx.state !== "closed") actx.resume().catch(() => {}); // auch „interrupted“ (iPhone nach Mikrofon-Nutzung)
  return actx;
}
// Ton beim Antippen freischalten: iPhone/iPad erlauben das nur in „touchend“/„click“ und erst nach einem
// (stummen) Abspielvorgang. Bis dahin spielt die App über das normale Audio-Element ab.
function unlockAudio() {
  const ctx = getCtx(); if (!ctx || ctx.__unlocked) return;
  try { const b = ctx.createBuffer(1, 1, 22050), src = ctx.createBufferSource(); src.buffer = b; src.connect(ctx.destination); src.start(0); ctx.__unlocked = true; } catch (e) {}
}
for (const ev of ["touchend", "click", "keydown"]) document.addEventListener(ev, unlockAudio, { capture: true });
// Aufnahmen, die laut automatischer Aussprache-Prüfung (ElevenLabs Speech-to-Text, 28.11.2026) falsch klingen
// (z. B. „jaje“ wie „džaje“, „ime“ wie englisch „I'm“) → stattdessen die andere Stimme verwenden, bis sie neu aufgenommen sind
const BAD_REC = new Set(["f|vi", "m|majka", "f|džem", "f|ime", "f|ona", "f|ja", "f|jaja", "f|jaje", "f|supa", "f|paradajz", "f|pijaca", "f|Prijatno!", "f|ti", "f|mi", "f|Udata sam.",
  // 30.11.2026 von Andreas am Handy gehört: Daniel spricht „piva“, „razun“, „mjeso“, „djeftino“ → weibliche Stimme nehmen
  "m|pivo", "m|račun", "m|Račun, molim.", "m|meso", "m|jeftino"]);
function recId(text, who) {
  if (typeof AUDIO === "undefined") return null;
  let tag = who || CUR_VOICE; const other = tag === "f" ? "m" : "f";
  if (BAD_REC.has(tag + "|" + text) && AUDIO[other + "|" + text] && !BAD_REC.has(other + "|" + text)) tag = other;
  return AUDIO[tag + "|" + text] || AUDIO[(tag === "f" ? "m" : "f") + "|" + text] || null;
}
function loadBuf(id) {
  const ctx = getCtx(); if (!ctx) return Promise.reject("no-ctx");
  if (!bufLoading.has(id)) bufLoading.set(id, fetch("audio/" + id).then(r => r.arrayBuffer())
    .then(b => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)))
    .then(buf => { bufReady.set(id, buf); if (bufReady.size > 60) { const k = bufReady.keys().next().value; bufReady.delete(k); bufLoading.delete(k); } return buf; })
    .catch(e => { bufLoading.delete(id); throw e; }));
  return bufLoading.get(id);
}
function audioFor(id) {
  let a = audioCache.get(id);
  if (!a) { a = new Audio("audio/" + id); a.preload = "auto"; audioCache.set(id, a); if (audioCache.size > 40) audioCache.delete(audioCache.keys().next().value); }
  return a;
}
// nächstes Wort schon im Hintergrund laden, damit es ohne Pause startet
function preloadSay(text, who) { const id = recId(text, who); if (!id) return; audioFor(id).load(); if (actx) loadBuf(id).catch(() => {}); }
// sayDone: Promise, das erfüllt ist, sobald die aktuelle Aufnahme zu Ende ist (für „erst Partner, dann deine Antwort“)
let sayDone = Promise.resolve(), sayDoneRes = null;
function newSayDone() { if (sayDoneRes) sayDoneRes(); sayDone = new Promise(r => sayDoneRes = r); return sayDoneRes; }
function playBuf(buf) {
  const ctx = getCtx(); const src = ctx.createBufferSource(); src.buffer = buf; src.connect(ctx.destination);
  const done = sayDoneRes;
  src.start(0); curSrc = src; src.onended = () => { if (curSrc === src) curSrc = null; done && done(); };
}
function playEl(id, text, lang, slow, rate) {
  const a = audioFor(id); audioEl = a; try { a.currentTime = 0; } catch (e) {}
  a.preservesPitch = true; a.playbackRate = rate;
  const done = sayDoneRes; a.onended = () => done && done();
  a.play().catch(() => { if (audioEl === a) { ttsSay(text, lang, slow); done && done(); } });
}
// iPhone: Nach dem Mikrofon schaltet iOS auf „Aufnahme“ – Ton kommt dann leise aus der Hörmuschel oder gar nicht.
// Vor dem Abspielen wieder auf „Wiedergabe“ stellen (Audio Session API, iOS 17+).
function audioMode(type) { try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) {} }
function say(text, lang = "sr", slow = false, who) {
  stopSpeech(); audioMode("playback"); newSayDone();
  if (lang === "sr" && typeof AUDIO !== "undefined") {
    const id = recId(text, who);
    if (id) {
      const rate = slow ? 0.7 : Math.min(1.3, Math.max(0.6, S.rate / 0.85));
      // normales Tempo: Web Audio (sofort, sobald der Ton einmal per Antippen freigeschaltet ist); langsam: Audio-Element (hält die Tonhöhe)
      const ctx = actx;
      if (Math.abs(rate - 1) < 0.02 && ctx && ctx.__unlocked) {
        const token = {}; sayToken = token;
        const go = buf => { if (sayToken !== token) return; if (ctx.state === "running") playBuf(buf); else ctx.resume().then(() => sayToken === token && playBuf(buf)).catch(() => playEl(id, text, lang, slow, rate)); };
        if (bufReady.has(id)) { go(bufReady.get(id)); return; }
        loadBuf(id).then(go).catch(() => { if (sayToken === token) playEl(id, text, lang, slow, rate); });
        return;
      }
      playEl(id, text, lang, slow, rate);
      return;
    }
  }
  ttsSay(text, lang, slow); sayDoneRes && sayDoneRes();
}
function ttsSay(text, lang, slow) {
  const rate = slow ? 0.55 : (lang === "sr" ? S.rate : 1);
  if (NATIVE) { try { NATIVE.speak(text, lang, rate); } catch (e) {} return; }
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const v = voiceFor(lang);
  const u = new SpeechSynthesisUtterance(text);
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = lang === "sr" ? "hu-HU" : "de-DE";
  u.rate = rate; speechSynthesis.speak(u);
}
function stopAudio() {
  stopSpeech();
  if (NATIVE) { try { NATIVE.cancelListen(); } catch (e) {} return; }
  try { activeRec && activeRec.abort(); } catch (e) {}
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canListen = !!(NATIVE || SR);
// iPhone/iPad erkennen (für die Hilfe-Meldung und Kroatisch als Ersatzsprache)
const IS_IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const IOS_NOT_SAFARI = IS_IOS && /CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram/.test(navigator.userAgent);
// Kein „nur in Safari“-Hinweis mehr: die Browser-Erkennung war unzuverlässig, und die Spracherkennung läuft inzwischen auch in anderen iPhone-Browsern
const IOS_HELP = "Safari darf die Spracherkennung nicht nutzen. Bitte einschalten: Einstellungen → Datenschutz & Sicherheit → Spracherkennung → Safari. Danach die Seite neu laden.";
let activeRec = null, nativeCb = null;
window.__nativeSpeech = res => { const cb = nativeCb; nativeCb = null; cb && cb(res); };
// Ungarisch (hu-HU) kennen Android/Google und die iPhone-Diktierfunktion. Lehnt das Gerät es ab, wird mit der
// Gerätesprache (meist Deutsch) erkannt und gegen die Lautschrift verglichen ([djó naap]).
const fromHr = alts => alts;
// targets: erwartete Antworten – passt ein Zwischenergebnis schon, wird sofort ausgewertet (kein Warten auf Pause)
let LAST_LANG = "hu-HU", onListening = null; // onListening: wird aufgerufen, sobald das Mikrofon wirklich aufnimmt
async function recognize(lang = "hu-HU", targets) {
  LAST_LANG = lang;
  try { return await recognizeOnce(lang, targets); }
  catch (err) {
    if (lang === "hu-HU" && !NATIVE && (err === "language-not-supported" || (IS_IOS && err === "service-not-allowed"))) {
      LAST_LANG = "de-DE"; return await recognizeOnce("de-DE", targets && targets.map(t => laut(t)));
    }
    throw err;
  }
}
function recognizeOnce(lang, targets, hr) {
  return new Promise((resolve, reject) => {
    if (NATIVE) {
      stopSpeech();
      nativeCb = r => r && r.ok ? resolve(r.alts || []) : reject((r && r.error) || "error");
      try { NATIVE.listen(lang); } catch (e) { nativeCb = null; reject("unsupported"); }
      return;
    }
    if (!SR) return reject("unsupported");
    stopSpeech();
    try { activeRec && activeRec.abort(); } catch (e) {}
    const r = new SR(); activeRec = r;
    // Zwischenergebnisse an: Safari liefert oft kein „fertig“-Signal – dann nach kurzer Sprechpause selbst beenden.
    // Bei Sätzen weiterhören, auch wenn man kurz stockt („govorite li … nemački“).
    const words = t => strip(t).split(" ").filter(Boolean).length;
    const want = targets ? Math.max(...targets.map(words)) : 1, multi = want > 1;
    r.lang = lang; r.interimResults = true; r.maxAlternatives = 5; r.continuous = multi;
    let done = false, latest = [], quiet = null;
    const finish = () => { if (done) return; done = true; clearTimeout(quiet); clearTimeout(maxT); try { r.stop(); } catch (e) {} latest.length ? resolve(latest) : reject("no-speech"); };
    const maxT = setTimeout(finish, multi ? 12000 : 9000);
    // erst jetzt hört das Gerät wirklich zu (iPhone braucht dafür oft eine knappe Sekunde)
    // iPhone meldet „Ton läuft“ etwas bevor die Erkennung wirklich mitschreibt → „Jetzt sprechen!“ eine Spur später zeigen
    r.onaudiostart = () => { setTimeout(() => { onListening && onListening(); }, IS_IOS ? 400 : 150); };
    r.onresult = e => {
      onListening && onListening();
      // alle bisherigen Teilstücke zusammensetzen (bei Sätzen kommen sie einzeln)
      const prefix = Array.from(e.results).slice(0, -1).map(x => x[0].transcript).join(" ").trim();
      const res = e.results[e.results.length - 1];
      latest = Array.from(res).map(a => (prefix + " " + a.transcript).trim()).filter(Boolean);
      clearTimeout(quiet);
      const hit = targets && targets.some(t => t && latest.some(a => sim(hr ? a.replace(/ije/g, "e") : a, t) >= PASS));
      if (hit || (res.isFinal && !multi)) finish();
      else quiet = setTimeout(finish, words(latest[0] || "") < want ? 2200 : 1100);   // Satz noch unvollständig → länger warten
    };
    r.onerror = e => { if (done) return; if ((e.error === "no-speech" || e.error === "aborted") && latest.length) return finish(); done = true; clearTimeout(quiet); clearTimeout(maxT); reject(e.error || "error"); };
    r.onend = () => finish();
    try { r.start(); } catch (e) { done = true; clearTimeout(maxT); reject("busy"); }
  });
}
const ERR = {
  "unsupported": "Spracherkennung ist auf diesem Gerät nicht verfügbar.",
  "not-allowed": IS_IOS ? "Mikrofon nicht erlaubt. " + IOS_HELP : "Mikrofon nicht erlaubt. Du kannst es in den Einstellungen deines Geräts freigeben: Apps → Beszélj magyarul → Berechtigungen → Mikrofon.",
  "service-not-allowed": IS_IOS ? IOS_HELP : "Spracherkennung blockiert. Ist die Google-App installiert und aktiv?",
  "no-speech": "Ich habe nichts gehört. Tippe aufs Mikrofon und sprich deutlich.",
  "network": "Keine Internetverbindung – die Spracherkennung braucht Internet.",
  "audio-capture": "Kein Mikrofon gefunden.",
  "busy": "Mikrofon ist gerade beschäftigt – versuch es gleich nochmal.",
  "language-not-supported": "Ungarisch wird von der Spracherkennung auf diesem Gerät nicht unterstützt.",
};

// Sprechübungen: weiter geht's erst, wenn richtig gesprochen wurde (Ähnlichkeit ≥ PASS).
// Nur wenn die Spracherkennung technisch nicht geht (kein Mikrofon, verweigert, kein Internet …), darf man ohne Sprechen weiter.
const PASS = 0.75;
const TECH_ERR = new Set(["unsupported", "not-allowed", "service-not-allowed", "audio-capture", "language-not-supported", "network"]);
const isTechErr = err => !!err && TECH_ERR.has(err);

// ---------- UI-Bausteine ----------
// Ein Lautsprecher-Button für alles: erstes Antippen = normal, nochmal antippen = langsam (statt eigener Schildkröten-Taste)
let lastSay = { text: null, t: 0 };
const speakBtn = (text, cls = "", who) => h("button", { class: "snd " + cls, "aria-label": "Anhören (nochmal tippen = langsam)", onclick: e => {
  e.stopPropagation(); const now = Date.now(), slow = lastSay.text === text && now - lastSay.t < 6000 && !lastSay.slow;
  lastSay = { text, t: now, slow }; say(text, "sr", slow, who);
} }, ico("volume"));
function speaker(charId, bubbleKids, mood = "talk") {
  return h("div", { class: "speaker" }, h("div", { class: "spk-ava" }, svg(avatar(charId, 84, mood, false))), h("div", { class: "spk-bub" }, bubbleKids));
}
// Ein Wort gilt als gehört, wenn es gleich klingt (Lautvergleich wie beim Gesamtergebnis) – nicht nur bei exakt gleicher Schreibung.
// Bei deutscher Ersatz-Erkennung (iPhone) zusätzlich gegen die Lautschrift vergleichen.
function wordHeard(w, sw, sp) {
  const cands = [w]; if (LAST_LANG === "de-DE") cands.push(laut(w));
  return cands.some(c => {
    const s0 = strip(c), p0 = phon(c);
    return sw.some(x => x === s0 || simRaw(x, s0) >= 0.7 || (s0.length > 3 && lev(x, s0) <= 1))
      || sp.some(x => x === p0 || simRaw(x, p0) >= 0.7 || (Math.max(x.length, p0.length) <= 4 && lev(x, p0) <= 1));
  });
}
// Hat die Erkennung den Satzanfang verschluckt (Mikrofon lief noch nicht ganz), der Rest passt aber?
function cutStart(target, spoken) {
  const tw = norm(target).split(" ").filter(Boolean), sw = strip(spoken).split(" ").filter(Boolean), sp = sw.map(phon);
  return tw.length >= 3 && !wordHeard(tw[0], sw, sp) && wordHeard(tw[1], sw.slice(0, 2), sp.slice(0, 2));
}
// Alle gehörten Wörter aus allen Erkennungs-Varianten – plus zusammengezogene Nachbarn („da dobijem“ ↔ „dadobijem“)
// und getrennte Wörter („jelov nik“ → „jelovnik“). Bei normalem Sprechtempo schreibt die Erkennung oft so.
function heardWords(alts) {
  const set = new Set();
  for (const a of alts) {
    const w = strip(a).split(" ").filter(Boolean);
    w.forEach((x, i) => { set.add(x); if (w[i + 1]) set.add(x + w[i + 1]); });
  }
  return [...set];
}
// Zielwort i gehört? Auch wenn die Erkennung es mit dem Nachbarwort zusammengezogen hat („lida“, „dadobijem“)
// oder ein langes Wort in einem längeren gehörten Stück steckt.
function tokOk(tw, i, sw, sp) {
  const w = tw[i], s0 = strip(w);
  if (wordHeard(w, sw, sp)) return true;
  if (s0.length > 3 && sw.some(x => x.length > s0.length && x.includes(s0))) return true;
  const pair = (a, b) => { const j = strip(a) + strip(b); return sw.some(x => x === j || (j.length > 5 && simRaw(x, j) >= 0.8)) || sp.some(x => x === phon(j)); };
  return (i + 1 < tw.length && pair(w, tw[i + 1])) || (i > 0 && pair(tw[i - 1], w));
}
// Anteil der Zielwörter, die in irgendeiner Erkennungs-Variante vorkommen (0…1)
function wordCover(target, alts) {
  const tw = norm(target).split(" ").filter(Boolean), sw = heardWords(alts), sp = sw.map(phon);
  return tw.length ? tw.filter((w, i) => tokOk(tw, i, sw, sp)).length / tw.length : 0;
}
function wordDiff(target, spoken, alts, passed) {
  const sw = heardWords(alts && alts.length ? [spoken, ...alts] : [spoken]), sp = sw.map(phon), cut = cutStart(target, spoken);
  const tw = norm(target).split(" ").filter(Boolean);
  return h("div", { class: "diff" }, tw.map((w, i) => {
    const ok = tokOk(tw, i, sw, sp);
    return h("span", { class: ok ? "ok" : ((i === 0 && cut) || passed ? "miss" : "bad") }, w + " ");
  }));
}
function micWidget(targets, onScore, opts = {}) {
  const box = h("div", { class: "mic-box" });
  const status = h("div", { class: "mic-status" }, opts.prompt || "Tippe & sprich");
  const out = h("div", { class: "mic-out" });
  const btn = h("button", { class: "mic", onclick: start, "aria-label": "Sprechen" }, ico("mic", 34));
  box.append(btn, status, out);
  async function start() {
    if (!(await micConsent())) { status.textContent = "Mikrofon nicht freigegeben – ohne Mikrofon kannst du ohne Sprechen weiter."; onScore && onScore(null, null, "not-allowed"); return; }
    // erst „Einen Moment …“, dann „Jetzt sprechen!“, sobald das Mikrofon wirklich läuft – sonst geht der Wortanfang verloren
    audioMode("play-and-record");
    btn.classList.add("starting"); status.textContent = "Einen Moment …"; out.innerHTML = "";
    onListening = () => { btn.classList.remove("starting"); btn.classList.add("live"); status.textContent = "Jetzt sprechen!"; onListening = null; };
    if (NATIVE) onListening(); else setTimeout(() => onListening && onListening(), 2500); // Rückfall, falls das Gerät kein Startsignal schickt (nicht zu früh, sonst spricht man ins Leere)
    try {
      const alts = await recognize(opts.lang || "hu-HU", opts.noDiff ? null : targets);
      let best = { s: -1, a: "", t: targets[0] };
      // mit deutscher Erkennung (iPhone-Ersatz) zusätzlich gegen die Lautschrift vergleichen: „Tschai“ ≈ [tschaj]
      for (const a of alts) for (const t of targets) {
        let s = Math.max(sim(a, t), LAST_LANG === "de-DE" ? sim(a, laut(t)) : 0);
        // Satzanfang verschluckt (Erkennung startete zu spät), Rest richtig → zählt, wenn der Rest sehr gut passt
        if (cutStart(t, a)) { const rest = norm(t).split(" ").slice(1).join(" "); s = Math.max(s, sim(a, rest), LAST_LANG === "de-DE" ? sim(a, laut(rest)) : 0); }
        if (s > best.s) best = { s, a, t };
      }
      // Satz: jedes Wort kam in irgendeiner Variante an → bestanden (die Erkennung verteilt Sätze oft auf mehrere Varianten)
      if (!opts.noDiff && alts.length) for (const t of targets) if (norm(t).split(" ").filter(Boolean).length >= 2 && wordCover(t, alts) === 1 && best.s < PASS) {
        const a = alts.reduce((x, y) => sim(y, t) > sim(x, t) ? y : x); best = { s: PASS, a, t };
      }
      const heard = cyrToLat(best.a), s = best.s;
      if (!opts.noDiff) status.textContent = s >= PASS ? "Sehr gut – richtig!" : s >= 0.55 ? "Fast! Nochmal – du schaffst das." : "Hör noch mal genau hin und versuch es erneut.";
      else status.textContent = opts.prompt || "Tippe & sprich";
      out.append(h("div", { class: "heard" }, "Erkannt: „" + heard + "“"));
      if (!opts.noDiff) out.append(wordDiff(best.t, best.a, alts, s >= PASS));
      if (!opts.noDiff && cutStart(best.t, best.a)) out.append(h("div", { class: "small muted" }, "Der Anfang kam nicht an – beim nächsten Mal nach „Jetzt sprechen!“ kurz durchatmen, dann los."));
      onScore && onScore(s, heard);
      iosMicTip();
    } catch (err) {
      status.textContent = ERR[err] || ("Fehler: " + err);
      if (IS_IOS) status.append(h("small", { class: "err-code" }, " (Code: " + err + ", " + LAST_LANG + ")"));
      onScore && onScore(null, null, err);
    } finally { btn.classList.remove("live", "starting"); onListening = null; audioMode("playback"); }
  }
  return box;
}
function toast(msg) {
  const t = h("div", { class: "toast" }, msg); document.body.append(t);
  setTimeout(() => t.classList.add("show"), 10); setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); }, 2600);
}

// Lektion-Rahmen: oben ✕ + Fortschritt, unten Aktionsleiste mit Feedback
function shell(backHash) {
  const fill = h("div", { class: "lbar-fill" }), combo = h("div", { class: "combo" });
  const body = h("div", { class: "lbody" }), foot = h("div", { class: "lfoot" });
  const root = h("div", { class: "lesson" },
    h("div", { class: "lhead" }, h("button", { class: "x", "aria-label": "Schließen", onclick: () => go(backHash) }, ico("x", 24)), h("div", { class: "lbar" }, fill), combo),
    body, foot);
  return {
    root, body, foot,
    prog(p) { fill.style.width = Math.max(4, p * 100) + "%"; },
    combo(n) { combo.innerHTML = n >= 2 ? icoSvg("flame", 18) + " " + n : ""; },
    button(label, onclick, disabled) { foot.className = "lfoot"; foot.innerHTML = ""; const b = h("button", { class: "cta", onclick, disabled: disabled ? "" : null }, label); foot.append(b); return b; },
    sheet(ok, title, detail, onNext, label = "Weiter") {
      foot.className = "lfoot sheet " + (ok === true ? "good" : ok === false ? "bad" : "neutral");
      foot.innerHTML = "";
      foot.append(h("div", { class: "sheet-row" }, svg(mascot(58, ok === false ? "sad" : "cheer")),
        h("div", { class: "sheet-txt" }, h("b", null, title), detail ? h("div", null, detail) : null)),
        h("button", { class: "cta", onclick: onNext }, label));
    },
  };
}
const PRAISE = ["Super!", "Kitűnő! (Ausgezeichnet!)", "Bravó!", "Pontosan! (Genau!)", "Nagyszerű! (Toll!)", "Tökéletes! (Perfekt!)"];

// ---------- Start-Prüfung (Internet + Fernsperre) ----------
const APP_BUILD = 5; // wird beim APK-Build automatisch durch den Versionscode ersetzt
// Web-Version: Datei vom eigenen Server; Android-App (file://): von der GitHub-Seite
const CONFIG_URL = location.protocol.startsWith("http") ? new URL("config.json", location.href).href : "https://terencehill01.github.io/magyar/config.json";
let APP_READY = false, lastCheck = 0;
async function fetchConfig() {
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 9000);
  try {
    const r = await fetch(CONFIG_URL + "?t=" + Date.now(), { cache: "no-store", signal: ctrl.signal });
    if (!r.ok) throw new Error("http " + r.status);
    return await r.json();
  } finally { clearTimeout(timer); }
}
function gateScreen(kind, cfg = {}) {
  const app = $app(); app.innerHTML = ""; document.body.classList.remove("in-lesson");
  const msg = o => (o && (o.de || o.en)) || "";
  const v = {
    connect: ["happy", "Verbinde …", "Beszélj magyarul prüft kurz die Internetverbindung.", null],
    offline: ["sad", "Keine Internetverbindung", "Zum Starten braucht die App eine Internetverbindung. Bitte schalte WLAN oder mobile Daten ein. Danach kannst du auch offline weiterlernen.", "Erneut versuchen"],
    locked: ["sad", "App vorübergehend gesperrt", msg(cfg.nachricht) || "Beszélj magyarul ist im Moment nicht verfügbar. Bitte versuche es später noch einmal.", "Erneut versuchen"],
    update: ["happy", "Neue Version nötig", msg(cfg.updateNachricht) || "Bitte installiere die neueste Version von Beszélj magyarul, um weiterzulernen.", "Erneut versuchen"],
  }[kind];
  app.append(h("div", { class: "gate" }, svg(mascot(140, v[0])), h("h1", null, v[1]), h("p", null, v[2]),
    kind === "connect" ? h("div", { class: "spinner" }) : null,
    kind === "update" && cfg.updateLink ? h("a", { class: "cta link-cta", href: cfg.updateLink, target: "_blank", rel: "noopener" }, "Neue Version holen") : null,
    v[3] ? h("button", { class: "cta" + (kind === "update" && cfg.updateLink ? " ghost" : ""), onclick: startApp }, v[3]) : null,
    h("p", { class: "gate-copy" }, "© " + new Date().getFullYear() + " Andreas Venohr")));
}
// ---------- Beta-Zugang: persönliche Einladungscodes + Nutzungsstatistik ----------
// Jeder Tester bekommt einen eigenen Link (…/magyar/?c=ABCD-1234). Der Code gilt nur auf wenigen Geräten
// und kann von Andreas einzeln gesperrt werden. Gemeldet werden nur: App-Start, erledigte Lernschritte, Testergebnisse.
// Leer lassen = Beta-Schutz aus.
const BETA_URL = ""; // Beta-Server für die Ungarisch-App kommt später (eigener Worker)
const DEVICE = (() => { try { let d = localStorage.getItem("magyar_dev"); if (!d) { d = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)); localStorage.setItem("magyar_dev", d); } return d; } catch (e) { return "nodevice"; } })();
const PLATFORM = NATIVE ? "Android-App" : IS_IOS ? "iPhone" : /Android/i.test(navigator.userAgent) ? "Android-Web" : "Computer";
function betaCode() {
  const u = new URLSearchParams(location.search).get("c");
  if (u) { S.code = u.trim().toUpperCase(); save(); history.replaceState(null, "", location.pathname + location.hash); }
  return S.code || null;
}
async function betaActivate(code) {
  const ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 9000);
  try {
    const r = await fetch(BETA_URL + "/activate", { method: "POST", headers: { "Content-Type": "application/json" }, signal: ctrl.signal,
      body: JSON.stringify({ code, device: DEVICE, platform: PLATFORM, build: APP_BUILD }) });
    return await r.json();
  } finally { clearTimeout(t); }
}
const BETA_MSG = {
  unknown: "Dieser Einladungscode ist unbekannt. Bitte prüfe ihn oder frag Andreas nach deinem persönlichen Link.",
  blocked: "Dieser Zugang wurde beendet. Bei Fragen wende dich an Andreas.",
  expired: "Die Testphase für diesen Zugang ist abgelaufen.",
  full: "Dieser Einladungslink wird schon auf einem anderen Gerät genutzt. Bitte frag Andreas nach deinem eigenen Link.",
};
function codeScreen(reason) {
  const app = $app(); app.innerHTML = ""; document.body.classList.remove("in-lesson");
  const inp = h("input", { class: "inp code-inp", placeholder: "z. B. ABCD-1234", autocapitalize: "characters", autocomplete: "off", spellcheck: "false", value: S.code || "" });
  const go2 = () => { const v = inp.value.trim().toUpperCase(); if (!v) return; S.code = v; save(); startApp(); };
  inp.addEventListener("keydown", e => { if (e.key === "Enter") go2(); });
  app.append(h("div", { class: "gate" }, svg(mascot(120, reason ? "sad" : "happy")),
    h("h1", null, reason ? "Kein Zugang" : "Einladungscode"),
    h("p", null, reason ? BETA_MSG[reason] || "Zugang nicht möglich." : "Beszélj magyarul ist gerade in der Testphase. Bitte gib deinen persönlichen Einladungscode ein."),
    inp, h("button", { class: "cta", onclick: go2 }, "Weiter"),
    h("p", { class: "gate-copy" }, "© " + new Date().getFullYear() + " Andreas Venohr")));
}
// Ereignisse sammeln und gebündelt senden (bei fehlendem Netz später nachholen)
function track(type, data) {
  if (!BETA_URL || !S.code) return;
  try { S.evq = (S.evq || []).concat([{ ts: Date.now(), type, data: String(data || "").slice(0, 80) }]).slice(-100); save(); } catch (e) {}
  clearTimeout(track.t); track.t = setTimeout(flushEvents, 1500);
}
async function flushEvents() {
  if (!BETA_URL || !S.code || !(S.evq && S.evq.length)) return;
  const batch = S.evq.slice(0, 50);
  try {
    const r = await fetch(BETA_URL + "/event", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: S.code, device: DEVICE, events: batch }) });
    if (r.ok) { S.evq = S.evq.slice(batch.length); save(); }
  } catch (e) {}
}
const modLabel = m => (m.id === 0 ? "Grundlagen" : "Modul " + m.id) + " " + m.title;
async function startApp() {
  gateScreen("connect");
  let cfg;
  try { cfg = await fetchConfig(); } catch (e) { return gateScreen("offline"); }
  lastCheck = Date.now();
  if (cfg.gesperrt) return gateScreen("locked", cfg);
  if (cfg.mindestVersion && APP_BUILD < cfg.mindestVersion) return gateScreen("update", cfg);
  if (BETA_URL) {
    const code = betaCode();
    if (!code) return codeScreen();
    let r = null;
    try { r = await betaActivate(code); } catch (e) { r = S.betaOk ? { ok: true, offline: true } : null; }   // Server kurz weg → wer schon freigeschaltet war, darf weiter
    if (!r) return gateScreen("offline");
    if (!r.ok) { S.betaOk = false; save(); return codeScreen(r.reason); }
    // iPhone-Umzug: Home-Bildschirm-App übernimmt den Fortschritt aus Safari (nur wenn hier noch nichts gelernt wurde)
    if (r.state && !S.xp && !Object.keys(S.mods).length) {
      try { S = Object.assign({}, defaultState, JSON.parse(r.state), { code: S.code, pushOffer: true }); } catch (e) {}
    }
    S.betaOk = true; S.betaName = r.name || S.betaName; save(); flushEvents(); pushRefresh();
  }
  APP_READY = true;
  // Jeder Start beginnt von vorne: Willkommen → Startseite (nicht mitten in einer alten Lektion)
  if (!location.hash.startsWith("#/recht")) history.replaceState(null, "", location.pathname + location.search);
  route();
}
window.addEventListener("online", () => { if (!APP_READY) startApp(); });
// Bei längerer Pause (App im Hintergrund) erneut prüfen, ob die App gesperrt wurde
document.addEventListener("visibilitychange", async () => {
  if (document.visibilityState !== "visible" || !APP_READY || Date.now() - lastCheck < 6 * 3600e3) return;
  try {
    const cfg = await fetchConfig(); lastCheck = Date.now();
    if (cfg.gesperrt) { APP_READY = false; stopAudio(); gateScreen("locked", cfg); }
    else if (cfg.mindestVersion && APP_BUILD < cfg.mindestVersion) { APP_READY = false; stopAudio(); gateScreen("update", cfg); }
  } catch (e) { /* offline: weiterlernen erlaubt */ }
});

// ---------- Dialog-Fenster ----------
function dialogBox({ icon, title, text, ok = "OK", cancel }) {
  return new Promise(resolve => {
    const close = v => { ov.remove(); resolve(v); };
    const ov = h("div", { class: "overlay" }, h("div", { class: "dialog" },
      icon ? h("div", { class: "dlg-icon" }, icon) : null, h("h2", null, title), h("p", null, text),
      h("button", { class: "cta", onclick: () => close(true) }, ok),
      cancel ? h("button", { class: "link", onclick: () => close(false) }, cancel) : null));
    document.body.append(ov);
  });
}
async function micConsent() {
  if (S.micInfo) return true;
  const ok = await dialogBox({ icon: ico("mic", 30), title: "Mikrofon erlauben?",
    text: "Damit du Ungarisch nachsprechen kannst, braucht die App dein Mikrofon. Es wird nur benutzt, wenn du auf die Mikrofon-Taste tippst. Deine Aussprache wird von der Spracherkennung deines Geräts (z. B. Google) ausgewertet und nicht gespeichert. Gleich fragt dein Gerät nach der Erlaubnis.",
    ok: "Weiter", cancel: "Jetzt nicht" });
  if (ok) { S.micInfo = true; save(); }
  return ok;
}

// iPhone/Safari fragt bei Web-Apps oft jedes Mal nach dem Mikrofon → nach der 2. erfolgreichen Sprechübung einmalig erklären, wie man es dauerhaft erlaubt
function iosMicTip() {
  if (!IS_IOS || NATIVE || S.iosMicTip) return;
  S.micUses = (S.micUses || 0) + 1; save();
  if (S.micUses < 2) return;
  S.iosMicTip = true; save();
  const home = navigator.standalone === true;
  setTimeout(() => dialogBox({ icon: ico("mic", 30), title: "Fragt dein iPhone ständig nach dem Mikrofon?",
    text: "So erlaubst du es dauerhaft: In Safari links neben der Adresse auf „aA“ tippen → „Website-Einstellungen“ → Mikrofon auf „Erlauben“. Oder für alle Seiten: Einstellungen → Apps → Safari → Mikrofon → „Erlauben“."
      + (home ? " Hinweis: Über das Symbol auf dem Home-Bildschirm fragt das iPhone leider oft einmal pro Start – in Safari geöffnet passiert das nicht." : ""),
    ok: "Verstanden" }), 1500);
}

// ---------- Tägliche Erinnerung um 18 Uhr (Web Push über den Beta-Server) ----------
// Der Server schickt die Nachricht nur an Tagen, an denen noch kein Lernschritt erledigt wurde.
// iPhone: Push gibt es nur für Apps auf dem Home-Bildschirm. Die haben einen eigenen Speicher – deshalb „Umzug“:
// Safari hinterlegt Fortschritt + Freigabe 2 Std. auf dem Server, die Home-Bildschirm-App übernimmt beides nach Code-Eingabe.
const VAPID_PUB = "BI-ww4V_5gIj_Jsq--rIcQ8vBwv4KoDGYEuQa_bXNA7Efj5ZY5LrpiweQVZ4GYoJ8b9g-LClkS0bf1ifw217BnQ";
const PUSH_OK = !NATIVE && !!BETA_URL && window.isSecureContext && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
const pushNeedsHome = () => IS_IOS && !NATIVE && !!BETA_URL && navigator.standalone !== true;
const pushPossible = () => !!S.code && (PUSH_OK || pushNeedsHome());
const b64key = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
const betaPost = (path, extra) => fetch(BETA_URL + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign({ code: S.code, device: DEVICE }, extra)) });
async function pushSend(sub) {
  const r = await betaPost("/push/sub", { sub: sub.toJSON(), tz: new Date().getTimezoneOffset(), hour: 18 });
  if (!r.ok) throw new Error("server");
}
// Muss direkt aus einem Tippen heraus aufgerufen werden (sonst fragt das Gerät nicht nach der Erlaubnis)
async function pushOn() {
  const perm = await Notification.requestPermission();
  if (perm !== "granted") return perm;
  const reg = await navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready);
  const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64key(VAPID_PUB) });
  await pushSend(sub);
  S.push = true; save(); return "ok";
}
async function pushOff() {
  S.push = false; save();
  try { const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (sub) await sub.unsubscribe(); } catch (e) {}
  try { await betaPost("/push/unsub"); } catch (e) {}
}
// Beim Start still auffrischen (Zeitzone nach einer Reise, erneuertes Abo); Erlaubnis entzogen → aus
async function pushRefresh() {
  if (!S.push || !PUSH_OK) return;
  if (Notification.permission !== "granted") { S.push = false; save(); return; }
  try { const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription(); if (sub) await pushSend(sub); else { S.push = false; save(); } } catch (e) {}
}
async function pushEnable() {
  if (pushNeedsHome()) return homeGuide();
  let res; try { res = await pushOn(); } catch (e) { res = "error"; }
  if (res === "ok") return dialogBox({ icon: ico("check", 30), title: "Erinnerung ist an", text: "Ab heute erinnere ich dich um 18 Uhr – aber nur, wenn du an dem Tag noch nicht geübt hast. Ausschalten kannst du sie jederzeit in den Einstellungen.", ok: "Super" });
  return dialogBox({ icon: ico("shield", 30), title: res === "denied" ? "Mitteilungen sind blockiert" : "Hat nicht geklappt",
    text: res === "denied" ? "Dein Gerät erlaubt dieser App keine Mitteilungen. Du kannst sie in den Einstellungen deines Geräts bzw. Browsers für diese Seite erlauben und es dann hier nochmal versuchen." : "Die Erinnerung konnte gerade nicht eingerichtet werden. Bitte prüfe die Internetverbindung und versuch es später in den Einstellungen nochmal.", ok: "OK" });
}
// iPhone in Safari: Umzug auf den Home-Bildschirm erklären und vorbereiten
// install = true: allgemeiner „Als App installieren“-Hinweis; sonst wegen der Erinnerung
async function homeGuide(install) {
  let ready = false;
  if (S.code && BETA_URL) {
    const st = Object.assign({}, S); for (const k of ["evq", "code", "betaOk", "betaName", "push", "pushAsked", "pushOffer"]) delete st[k];
    try { ready = (await betaPost("/handoff", { state: JSON.stringify(st) })).ok; } catch (e) {}
  }
  const li = t => h("li", null, t);
  const share = IOS_NOT_SAFARI ? "Auf das Teilen-Symbol tippen (Quadrat mit Pfeil, oben rechts oder im Menü)" : "Unten in Safari auf das Teilen-Symbol tippen (Quadrat mit Pfeil nach oben)";
  const ok = await dialogBox({ icon: ico(install ? "addhome" : "bell", 30), title: install ? "So kommt die App aufs iPhone" : "Erinnerung auf dem iPhone",
    text: [ install ? "Dann startest du Beszélj magyarul wie jede andere App – mit eigenem Symbol und ohne Browser-Leiste:" : "Auf dem iPhone kommen Erinnerungen nur an, wenn die App auf dem Home-Bildschirm liegt:",
      h("ol", { class: "dlg-steps" },
        li(share + "."),
        li("Etwas nach unten wischen und „Zum Home-Bildschirm“ wählen, dann oben rechts „Hinzufügen“."),
        li("Die App ab jetzt über das neue Symbol öffnen."),
        S.code ? li(h("span", null, "Einmal deinen Code eingeben: ", h("b", null, S.code), ready ? " – dein Fortschritt wird übernommen." : "")) : null,
        install ? null : li("Erinnerung einschalten – die App fragt dich danach.")),
      !S.code ? "" : ready ? "Das klappt in den nächsten 2 Stunden. Danach bitte nur noch das Symbol auf dem Home-Bildschirm benutzen." : "Hinweis: Gerade keine Verbindung zum Server – dein Fortschritt kann diesmal nicht mitgenommen werden." ],
    ok: S.code ? "Code kopieren" : "Verstanden", cancel: S.code ? "Schließen" : null });
  if (ok && S.code) try { await navigator.clipboard.writeText(S.code); toast("Code kopiert"); } catch (e) {}
}

// ---------- Als App auf den Home-Bildschirm (iPhone: Anleitung, Android: Chrome-Installation) ----------
const IS_ANDROID = /Android/i.test(navigator.userAgent);
const IS_STANDALONE = () => navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
let installEvt = null;   // Android/Chrome: eigene Installations-Abfrage, sobald der Browser sie anbietet
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; });
window.addEventListener("appinstalled", () => { installEvt = null; S.homeDone = true; save(); });
const homeNeeded = () => !NATIVE && !IS_STANDALONE() && !S.homeDone && (IS_IOS || IS_ANDROID);
async function homeInstall() {
  if (IS_IOS) return homeGuide(true);
  if (installEvt) {
    const e = installEvt; installEvt = null;
    try { e.prompt(); const c = await e.userChoice; if (c && c.outcome === "accepted") { S.homeDone = true; save(); } return; } catch (err) {}
  }
  const li = t => h("li", null, t);
  await dialogBox({ icon: ico("addhome", 30), title: "So kommt die App auf dein Handy",
    text: [ "Dann startest du Beszélj magyarul wie jede andere App – mit eigenem Symbol. Dein Fortschritt bleibt erhalten.",
      h("ol", { class: "dlg-steps" },
        li("In Chrome oben rechts auf die drei Punkte ⋮ tippen."),
        li("„App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen."),
        li("Mit „Installieren“ bzw. „Hinzufügen“ bestätigen – fertig.")),
      "Andere Browser (z. B. Samsung Internet) haben den Punkt ebenfalls im Menü." ], ok: "Verstanden" });
}
// Beim Start fragen (nur im Handy-Browser). „Später“ = in 3 Tagen nochmal, höchstens 3-mal.
function homeOffer() {
  if (!homeNeeded() || (S.homeAsks || 0) >= 3 || Date.now() < (S.homeLater || 0)) return false;
  S.homeAsks = (S.homeAsks || 0) + 1; S.homeLater = Date.now() + 3 * 864e5; save();
  setTimeout(async () => {
    const ok = await dialogBox({ icon: ico("addhome", 30), title: "Als App auf den Home-Bildschirm?",
      text: "Leg dir Beszélj magyarul als Symbol auf den Home-Bildschirm. Dann startest du sie mit einem Tipp wie eine richtige App – ohne Browser und ohne Link suchen.",
      ok: IS_ANDROID && installEvt ? "Installieren" : "Zeig mir wie", cancel: "Später" });
    if (ok) homeInstall();
  }, 900);
  return true;
}
// Einmalig nach einer geschafften Lektion anbieten
function pushOffer() {
  if (S.push || S.pushAsked || !pushPossible()) return;
  S.pushAsked = true; save();
  setTimeout(async () => {
    const ok = await dialogBox({ icon: ico("bell", 30), title: "Tägliche Erinnerung?",
      text: "Soll ich dich jeden Abend um 18 Uhr kurz erinnern? Nur an Tagen, an denen du noch nicht geübt hast.", ok: "Ja, erinnere mich", cancel: "Nein danke" });
    if (ok) pushEnable();
  }, 1200);
}

// ---------- Willkommen: Zustimmung ab 13 Jahren ----------
let WELCOME_SHOWN = false;
function viewWelcome() {
  // Häkchen „mindestens 13 Jahre“ setzt der Nutzer bei jedem Start selbst
  const chk = h("input", { type: "checkbox", id: "agree" });
  const btn = h("button", { class: "cta", disabled: "", onclick: () => {
    S.legal = LEGAL_VERSION; S.legalDate = new Date().toISOString(); save();
    WELCOME_SHOWN = true; go("#/");
  } }, "Los geht's");
  chk.addEventListener("change", () => btn.disabled = !chk.checked);
  return h("div", { class: "welcome" }, h("div", { class: "kilim-band welcome-band", "aria-hidden": "true" }),
    h("div", { class: "flags" }, svg(flag("hu", 46)), h("span", { class: "flag-arrow" }, "⇄"), svg(flag("de", 46))),
    svg(mascot(120, "cheer")),
    h("h1", null, "Üdvözöljük! Willkommen bei Beszélj magyarul"),
    h("p", { class: "welcome-sub" }, "Deine Ungarisch-Deutsch Lern-App"),
    h("div", { class: "card welcome-list" },
      h("div", null, ico("wifi"), h("span", null, "Zum Starten braucht die App eine Internetverbindung, danach geht's auch offline.")),
      h("div", null, ico("mic"), h("span", null, "Fürs Nachsprechen fragen wir nach dem Mikrofon – nur wenn du es nutzt.")),
      h("div", null, ico("shield"), h("span", null, BETA_URL ? "Testphase: Kein Konto, keine Werbung. Zu deinem Einladungscode sehe ich deinen Lernfortschritt und die ungefähre Region – deine IP-Adresse wird nicht gespeichert." : "Kein Konto, keine Werbung. Dein Lernfortschritt bleibt auf deinem Gerät."))),
    h("label", { class: "agree", for: "agree" }, chk, h("span", null, "Ich bin mindestens 13 Jahre alt und akzeptiere die Nutzungsbedingungen. Die Datenschutzerklärung habe ich zur Kenntnis genommen.")),
    h("div", { class: "row center" },
      h("button", { class: "pill", onclick: () => go("#/recht/agb") }, ico("doc", 18), "Nutzungsbedingungen"),
      h("button", { class: "pill", onclick: () => go("#/recht/datenschutz") }, ico("shield", 18), "Datenschutz")),
    btn,
    h("p", { class: "gate-copy" }, "© " + new Date().getFullYear() + " Andreas Venohr"));
}

// ---------- Rechtstexte ----------
function viewLegal(doc) {
  const d = RECHT[doc] || RECHT.datenschutz;
  let lang = S.legalLang || "de";
  const content = h("div", { class: "legal" });
  const tabs = h("div", { class: "lang-tabs" });
  const render = () => {
    tabs.innerHTML = "";
    for (const [k, label] of [["de", "Deutsch"], ["en", "English"]])
      tabs.append(h("button", { class: "lang-tab" + (k === lang ? " on" : ""), onclick: () => { lang = k; S.legalLang = k; save(); render(); } }, label));
    content.innerHTML = "<h2>" + d.titel[lang] + "</h2>" + d[lang]();
  };
  render();
  return h("div", null, topbar(d.titel.de), h("div", { class: "page" }, tabs, content));
}

// ---------- Router ----------
function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
window.addEventListener("hashchange", route);
function route() {
  if (!APP_READY) return;
  stopAudio(); CUR_VOICE = "f";
  const p = (location.hash.slice(2) || "").split("/");
  const app = $app(); app.innerHTML = ""; window.scrollTo(0, 0);
  if (p[0] === "recht") { document.body.classList.remove("in-lesson"); return app.append(viewLegal(p[1])); }
  // Bei jedem Öffnen der App zuerst der Willkommensbildschirm (Fortschritt bleibt erhalten)
  if (S.legal !== LEGAL_VERSION || !WELCOME_SHOWN) { document.body.classList.remove("in-lesson"); return app.append(viewWelcome()); }
  document.body.classList.toggle("in-lesson", p[0] === "m" && !!p[2]);
  if (p[0] === "m") {
    const m = MODULES.find(x => x.id === +p[1]); if (!m) return go("#/");
    if (!unlocked(m)) { toast("Dieses Modul wird frei, sobald du den Test im vorherigen Modul bestanden hast."); return location.replace("#/"); }
    CUR_VOICE = voiceOf(partnerOf(m.id));
    const view = { learn: viewLearn, quiz: viewQuiz, speak: viewSpeak, dialog: viewDialog }[p[2]] || viewModule;
    app.append(view(m));
  } else if (p[0] === "prep") app.append(viewPrep(p[1], p[2]));
  else if (p[0] === "free") app.append(viewFree());
  else if (p[0] === "settings") app.append(viewSettings());
  else app.append(viewHome());
}
function topbar(title) {
  return h("header", { class: "top" }, h("button", { class: "back", "aria-label": "Zurück", onclick: () => go("#/") }, ico("back", 24)), h("h1", null, title));
}

// ---------- Startseite mit Lernpfad ----------
// Strenge Reihenfolge: ein Modul wird erst frei, wenn der Test im vorherigen Modul bestanden ist (mind. 70 %)
function unlocked(m) { const i = MODULES.indexOf(m), prev = MODULES[i - 1]; return i <= 0 || !!(S.mods[prev.id] && S.mods[prev.id].best >= 70); }
function steps(m) { return ["learn", "speak", m.dialog ? "dialog" : null, "quiz"].filter(Boolean); }
function stepDone(m, s) { const st = S.mods[m.id] || {}; return s === "learn" ? !!st.learned : s === "speak" ? st.spoken > 0 : s === "dialog" ? !!st.dialog : st.best >= 70; }
const STEP = { learn: ["book", "Lernen"], speak: ["mic", "Sprechen"], dialog: ["chat", "Dialog"], quiz: ["trophy", "Test"] };
function stars(best) { return best >= 95 ? "★★★" : best >= 85 ? "★★☆" : best >= 70 ? "★☆☆" : "☆☆☆"; }

// Nächster offener Schritt im ganzen Lernweg
function nextTask() {
  for (const m of MODULES) { if (!unlocked(m)) break; for (const s of steps(m)) if (!stepDone(m, s)) return { m, s }; }
  return null;
}
function nextAfter(m, s) {
  const st = steps(m), i = st.indexOf(s);
  if (i < st.length - 1) return { m, s: st[i + 1] };
  const nm = MODULES.find(x => x.id === m.id + 1);
  return nm && unlocked(nm) ? { m: nm, s: "learn" } : null;
}
const STEP_DESC = { learn: "Neue Wörter hören und nachsprechen", speak: "Aussprache üben mit dem Mikrofon", dialog: "Ein echtes Gespräch führen", quiz: "Kurzer Test – schaffst du 70 %?" };
const stepMinutes = (m, s) => s === "learn" ? Math.max(2, Math.round(modItems(m).length * 12 / 60)) : s === "speak" ? 2 : s === "dialog" ? 3 : 4;
function greeting() { const hr = new Date().getHours(); return hr < 10 ? "Jó reggelt!" : hr < 18 ? "Jó napot!" : "Jó estét!"; }
function learnedToday() { return S.lastDay === dayKey(new Date()); }
function activeStreak() { const y = new Date(); y.setDate(y.getDate() - 1); return learnedToday() || S.lastDay === dayKey(y) ? S.streak : 0; }
function stepDots(m) { return h("div", { class: "dots" }, steps(m).map(s => h("span", { class: "dot" + (stepDone(m, s) ? " on" : ""), title: STEP[s][1] }))); }

function viewHome() {
  const wrap = h("div", { class: "home" });
  // Kopfbereich: Titel liegt im Himmel des Budapest-Bilds – kein Turm, Kreuz oder Figur wird verdeckt
  // Nach dem iPhone-Umzug auf den Home-Bildschirm: Erinnerung gleich anbieten (Tippen auf „Ja“ = nötige Nutzer-Geste)
  if (S.pushOffer) {
    delete S.pushOffer; save();
    if (PUSH_OK && !S.push) setTimeout(async () => {
      if (await dialogBox({ icon: ico("bell", 30), title: "Fortschritt übernommen", text: "Willkommen auf dem Home-Bildschirm! Soll ich dich jetzt jeden Abend um 18 Uhr erinnern, wenn du noch nicht geübt hast?", ok: "Ja, Erinnerung einschalten", cancel: "Später" })) pushEnable();
    }, 600);
  } else homeOffer();
  wrap.append(h("header", { class: "hero2" },
    h("img", { class: "hero-img", src: "images/budapest-hero-800.jpg", srcset: "images/budapest-hero-800.jpg 800w, images/budapest-hero.jpg 1400w", sizes: "(max-width: 640px) 100vw, 640px", alt: "Budapest: das Parlament (Országház) an der Donau", width: "1400", height: "925" }),
    h("button", { class: "gear", onclick: () => go("#/settings"), "aria-label": "Einstellungen" }, ico("gear", 22)),
    h("div", { class: "hero-over" },
      h("div", { class: "brand" }, "Beszélj magyarul"),
      h("div", { class: "brand-row" },
        h("span", { class: "flags" }, svg(flag("hu", 34)), h("span", { class: "flag-arrow" }, "⇄"), svg(flag("de", 34))),
        h("span", { class: "brand-sub" }, "Sprich Ungarisch"))),
    h("div", { class: "brand-copy" }, "© " + new Date().getFullYear() + " Andreas Venohr"),
    h("div", { class: "kilim-band hero-band", "aria-hidden": "true" })));

  // Eine Hauptkarte: Süni (kurz) · nächster Schritt · Button · dezenter Gesamtfortschritt
  const nt = nextTask(), anyProgress = MODULES.some(m => steps(m).some(s => stepDone(m, s)));
  const streak = activeStreak(), today = learnedToday();
  const say1 = !anyProgress ? "Ich bin Süni. Fang einfach hier an – es dauert nur ein paar Minuten."
    : today ? "Heute schon gelernt – noch ein Schritt?"
    : streak >= 2 ? streak + " Tage in Folge – weiter so!"
    : "Weiter geht's.";
  const card = h("section", { class: "next-card" },
    h("div", { class: "next-top" }, svg(mascot(44, "cheer")), h("div", { class: "next-bub" }, h("b", null, greeting() + " "), say1)));
  const total = MODULES.reduce((n, m) => n + steps(m).length, 0);
  const doneN = MODULES.reduce((n, m) => n + steps(m).filter(s => stepDone(m, s)).length, 0);
  const pct = Math.round(doneN / total * 100);
  const curIdx = nt ? MODULES.indexOf(nt.m) : MODULES.length - 1;
  if (nt) {
    card.append(
      h("div", { class: "next-label" }, "Nächster Schritt"),
      h("div", { class: "next-title" }, STEP_DESC[nt.s]),
      h("div", { class: "next-meta" }, nt.m.title + " · " + STEP[nt.s][1] + " · ca. " + stepMinutes(nt.m, nt.s) + " Min."),
      h("button", { class: "cta big", onclick: () => go("#/m/" + nt.m.id + "/" + nt.s) }, anyProgress ? "Weitermachen" : "Jetzt starten"));
  } else {
    card.append(h("div", { class: "next-title" }, "Du hast alle Module geschafft – gratulálok! Wiederhole deine Lieblingsthemen oder übe die Dialoge."));
  }
  card.append(h("div", { class: "prog-mini" },
    h("div", { class: "pm-row" }, h("span", null, "Station " + (curIdx + 1) + " von " + MODULES.length), h("span", null, pct + " % geschafft")),
    h("div", { class: "pm-bar" }, h("div", { style: "width:" + Math.max(pct, 2) + "%" }))));

  wrap.append(card, h("button", { class: "prep-entry", onclick: () => go("#/prep") },
    h("span", { class: "sr-ico" }, ico("shield", 22)), h("span", { class: "sr-txt" }, h("b", null, PT.hub), h("small", null, PT.hubSub)), h("span", { class: "cu-go" }, ico("next", 20))),
    h("h2", { class: "sec path-title" }, "Dein Lernweg"));

  // Lernweg: erledigte Module schmal mit Häkchen · aktuelles Modul groß mit Bild · kommende schmal (das nächste mit Bild-Vorschau)
  const path = h("div", { class: "path" });
  let currentSet = false;
  const curM = nt ? nt.m : null;
  MODULES.forEach((m, ui) => {
    const open = unlocked(m), st = S.mods[m.id] || {};
    const allDone = steps(m).every(s => stepDone(m, s));
    const lmIdx = ui % LANDMARKS.length, lmSrc = "images/lm-" + String(lmIdx + 1).padStart(2, "0") + ".jpg";
    const label = m.id === 0 ? "Grundlagen" : "Modul " + m.id;
    if (m !== curM) {
      const isNext = curM && ui === curIdx + 1;
      const done = allDone && open;
      path.append(h("button", { class: "urow" + (done ? " done" : "") + (open ? "" : " lock") + (isNext ? " next" : ""),
        onclick: () => open ? go("#/m/" + m.id) : toast("Schließe zuerst das vorherige Modul ab (Test mind. 70 %).") },
        h("span", { class: "u-ico" }, done ? ico("check", 18) : open ? String(ui + 1) : ico("lock", 16)),
        h("span", { class: "u-txt" }, h("small", null, isNext ? "Als Nächstes · " + label : label), h("b", null, m.title)),
        isNext ? h("img", { class: "u-thumb", src: lmSrc, alt: "", loading: "lazy", decoding: "async" })
          : done && st.best ? h("span", { class: "u-end" }, stars(st.best)) : null));
      return;
    }
    // aktuelles Modul: ruhige Karte – Titel als Text (kein farbiger Balken), darunter das Ortsbild mit den Schritten
    const unit = h("section", { class: "unit current-unit" });
    unit.append(h("button", { class: "cu-head", onclick: () => go("#/m/" + m.id) },
      h("span", { class: "cu-txt" }, h("small", null, label), h("b", null, m.title), h("span", null, m.sub)),
      h("span", { class: "cu-go" }, ico("next", 20))));
    const nodes = h("div", { class: "nodes" });
    const side = ui % 2 ? -1 : 1, offs = [0, 62, 88, 62];
    let prevDone = true;
    steps(m).forEach((s, si) => {
      const d = stepDone(m, s), avail = open && (d || prevDone);
      let cls = "node " + s + (d ? " done" : "") + (avail ? "" : " lock");
      const isCur = avail && !d && !currentSet; if (isCur) { cls += " current"; currentSet = true; }
      nodes.append(h("div", { class: "node-wrap", style: "transform:translateX(" + side * offs[si % 4] + "px)" },
        h("button", { class: cls, "aria-label": STEP[s][1], onclick: () => avail ? go("#/m/" + m.id + "/" + s) : toast(open ? "Mach zuerst den vorherigen Schritt." : "Noch gesperrt.") },
          d && s !== "quiz" ? ico("check", 28) : ico(avail ? STEP[s][0] : "lock", 26)),
        h("div", { class: "node-lbl" }, STEP[s][1])));
      prevDone = d;
    });
    const deco = h("div", { class: "unit-deco " + (side > 0 ? "left" : "right") }, svg(avatar(partnerOf(m.id), 84, "happy", false)));
    const lm = LANDMARKS[lmIdx];
    unit.append(h("div", { class: "unit-body" }, h("div", { class: "landmark" }, h("img", { src: lmSrc, alt: "", decoding: "async" })), deco, nodes,
      h("div", { class: "landmark-cap" }, h("span", null, ico("pin", 14), lm.name))));
    path.append(unit);
  });
  wrap.append(path, h("p", { class: "foot" }, "App entwickelt von Andreas Venohr · © " + new Date().getFullYear() + " · Alle Rechte vorbehalten.", typeof AUDIO !== "undefined" ? h("br") : null, typeof AUDIO !== "undefined" ? "Stimmen: ElevenLabs" : null, h("br"), "Bilder: Fluent Emoji © Microsoft (MIT-Lizenz)"));
  return wrap;
}

// ---------- Modul-Übersicht ----------
function viewModule(m) {
  const st = modState(m.id), ui = MODULES.indexOf(m), lmIdx = ui % LANDMARKS.length;
  const list = steps(m), next = list.find(s => !stepDone(m, s));
  const wrap = h("div", null, topbar(m.title));
  // oben: das gemalte Ortsbild des Moduls (gleicher Stil wie die Startseite)
  wrap.append(h("div", { class: "mod-hero" },
    h("img", { src: "images/lm-" + String(lmIdx + 1).padStart(2, "0") + ".jpg", alt: "", decoding: "async" }),
    h("span", { class: "mod-hero-cap" }, ico("pin", 14), LANDMARKS[lmIdx].name)));
  const page = h("div", { class: "page" });
  // ein klarer nächster Schritt
  page.append(next
    ? h("div", { class: "mod-next" },
        h("button", { class: "cta big", onclick: () => go("#/m/" + m.id + "/" + next) }, (stepDone(m, list[0]) ? "Weiter: " : "Los: ") + STEP[next][1]),
        h("div", { class: "mod-next-meta" }, STEP_DESC[next] + " · ca. " + stepMinutes(m, next) + " Min."))
    : h("div", { class: "mod-next" },
        h("button", { class: "cta big", onclick: () => go("#/m/" + m.id + "/quiz") }, "Test wiederholen"),
        h("div", { class: "mod-next-meta" }, "Modul geschafft – du kannst jeden Schritt jederzeit wiederholen.")));
  // alle Schritte als schlichte Liste
  page.append(h("div", { class: "step-list" }, list.map(s => {
    const d = stepDone(m, s), cur = s === next;
    const status = s === "quiz" ? (st.best ? st.best + " %" : "mind. 70 %") : d ? "erledigt" : "";
    return h("button", { class: "step-row" + (d ? " done" : "") + (cur ? " cur" : ""), onclick: () => go("#/m/" + m.id + "/" + s) },
      h("span", { class: "sr-ico" }, ico(d ? "check" : STEP[s][0], 20)),
      h("span", { class: "sr-txt" }, h("b", null, STEP[s][1]), h("small", null, STEP_DESC[s])),
      status ? h("span", { class: "sr-stat" }, status) : null);
  })));
  page.append(h("h2", { class: "sec" }, "Gut zu wissen"),
    h("div", { class: "tip-row" }, svg(mascot(52, "happy")), h("div", { class: "tip", html: m.tip })),
    h("h2", { class: "sec" }, "Wörter & Sätze"),
    h("div", { class: "vocab" }, modItems(m).map(it =>
      h("div", { class: "vrow", onclick: () => say(sr(it)) },
        h("span", { class: "vpic" }, it.pic ? picInner(it.pic) : ico("chat")),
        h("div", { class: "vtxt" }, h("b", null, sr(it)), S.laut ? h("small", { class: "laut" }, "[" + laut(sr(it)) + "]") : null, h("span", null, it.de + (it.note ? " · " + it.note : ""))),
        speakBtn(sr(it))))));
  wrap.append(page);
  return wrap;
}

// ---------- Lernen ----------
const isNumPic = p => p && p.length <= 4 && /\d/.test(p);
function picInner(p) { return isNumPic(p) ? p : emo(p); }
function picEl(p, cls = "") { return h("div", { class: "pic " + cls + (isNumPic(p) ? " num" : "") }, picInner(p)); }
function viewLearn(m) {
  const items = modItems(m), who = partnerOf(m.id);
  const L = shell("#/");
  let i = 0;
  function show() {
    const it = items[i], t = sr(it);
    L.prog(i / items.length); L.body.innerHTML = "";
    // schlicht: Bild · Wort und Übersetzung nebeneinander · eine ruhige Hilfszeile · ein Lautsprecher
    const help = [S.laut ? "[" + laut(t) + "]" : null, it.note].filter(Boolean).join("  ·  ");
    let fails = 0;
    L.body.append(
      h("div", { class: "learn-card clean" },
        it.pic ? picEl(it.pic, "big") : null,
        h("div", { class: "word-pair" }, h("span", { class: "sr-big" }, t), h("span", { class: "de-pair" }, it.de)),
        help ? h("div", { class: "help-line" }, help) : null,
        speakBtn(t, "soft")),
      micWidget([t], (s, heard, err) => {
        if (s != null && s >= PASS) { addXP(2); unlock(i < items.length - 1 ? "Weiter" : "Fertig"); }
        else if (s != null && ++fails >= 3 && btn.disabled) unlock("Weiter – später nochmal üben");
        else if (isTechErr(err)) unlock("Weiter ohne Sprechen");
      }));
    const label = i < items.length - 1 ? "Weiter" : "Fertig";
    const btn = L.button(canListen ? "Erst richtig nachsprechen" : label, () => {
      if (i < items.length - 1) { i++; show(); }
      else { modState(m.id).learned = true; addXP(10); track("step", modLabel(m) + " · Lernen"); finishScreen(L, m, { title: "Wörter gelernt!", lines: [items.length + " neue Wörter & Sätze", "+10 Punkte"], next: nextAfter(m, "learn") }); }
    }, canListen);
    function unlock(txt) { btn.disabled = false; btn.textContent = txt; }
    say(t); // sofort, ohne künstliche Pause
    if (items[i + 1]) preloadSay(sr(items[i + 1]));
  }
  show();
  return L.root;
}

// ---------- Sprechtraining ----------
function viewSpeak(m) {
  const items = shuffle(modItems(m)).slice(0, 8), who = partnerOf(m.id), hide = m.level >= 8;
  const L = shell("#/");
  let i = 0, good = 0, streak = 0;
  function show() {
    if (i >= items.length) {
      modState(m.id).spoken++; addXP(good * 3); save(); track("step", modLabel(m) + " · Sprechen");
      return finishScreen(L, m, { title: good >= items.length * 0.7 ? "Toll gesprochen!" : "Weiter üben!", lines: [good + " von " + items.length + " richtig ausgesprochen", "+" + good * 3 + " Punkte"], next: nextAfter(m, "speak") });
    }
    const it = items[i], t = sr(it);
    L.prog(i / items.length); L.combo(streak); L.body.innerHTML = "";
    const txt = h("b", { class: hide ? "hidden-txt" : "" }, t);
    let counted = false, fails = 0;
    L.body.append(h("div", { class: "l-title" }, hide ? "Sag es auf Ungarisch" : "Sprich nach"),
      speaker(who, [h("div", null, it.pic && !isNumPic(it.pic) ? emo(it.pic, "emo-in") : null, it.de), h("div", { class: "bub-sr" }, txt, " ", speakBtn(t, "sm"))]),
      hide ? h("button", { class: "link", onclick: e => { txt.classList.remove("hidden-txt"); e.target.remove(); } }, ico("bulb", 18), "Lösung zeigen") : "",   // "" statt null: append(null) schreibt sonst „null“ hin
      micWidget([t], (s, heard, err) => {
        if (counted) return;
        if (s != null && s >= PASS) { counted = true; good++; streak++; L.combo(streak); L.sheet(true, pick(PRAISE), t, next); }
        else if (s != null) { streak = 0; if (++fails >= 3) { skip.disabled = false; skip.textContent = "Weiter – später nochmal üben"; } }
        else if (isTechErr(err)) { skip.disabled = false; skip.textContent = "Weiter ohne Sprechen"; }
      }));
    const skip = L.button(canListen ? "Erst richtig sprechen" : "Weiter ohne Sprechen", next, canListen);
    if (!hide) say(t);
  }
  function next() { i++; show(); }
  show();
  return L.root;
}

// ---------- Dialog ----------
function viewDialog(m) {
  const d = m.dialog, lines = d.lines, who = partnerOf(m.id), showHint = m.level <= 5;
  const L = shell("#/");
  const chat = h("div", { class: "chat" });
  L.body.append(h("div", { class: "scene-wrap small" }, svg(scene(m.id, S.gender))),
    h("div", { class: "l-title" }, d.title),
    h("p", { class: "small center" }, "Hör zu, was " + CAST[who].name + " sagt, und antworte auf Ungarisch."), chat);
  let i = 0;
  const lineSr = l => S.gender === "f" && l[3] ? l[3] : l[1];
  function bubble(l, mine) {
    const t = lineSr(l);
    chat.append(h("div", { class: "msg " + (mine ? "me" : "them") },
      svg(avatar(mine ? me() : who, 44, "talk")),
      h("div", { class: "msg-bub" }, h("small", null, mine ? "Du" : CAST[who].name), h("div", { class: "bub-sr" }, t, " ", speakBtn(t, "sm", mine ? myVoice() : undefined)), h("div", { class: "bub-de" }, l[2]))));
    // letzte Nachricht immer oberhalb des Antwortbereichs zeigen (der unten fest steht)
    setTimeout(() => { const el = chat.lastChild; if (!el) return; el.style.scrollMarginBottom = ((L.foot.offsetHeight || 0) + 16) + "px"; el.scrollIntoView({ behavior: "smooth", block: "end" }); }, 80);
  }
  function step() {
    L.prog(i / lines.length);
    if (i >= lines.length) {
      modState(m.id).dialog = true; addXP(15); track("step", modLabel(m) + " · Dialog");
      return L.sheet(true, "Dialog geschafft!", "+15 Punkte", () => finishScreen(L, m, { title: "Gespräch gemeistert!", lines: ["Du hast dich wie im echten Leben unterhalten.", "+15 Punkte"], next: nextAfter(m, "dialog") }));
    }
    const l = lines[i];
    if (l[0] === "A") {
      bubble(l, false); say(lineSr(l)); i++;
      if (lines[i] && lines[i][0] === "A") L.button("Weiter", step); else setTimeout(step, 500);
      return;
    }
    const t = lineSr(l);
    const hint = h("div", { class: "sr-mid" + (showHint ? "" : " hidden-txt") }, t);
    // deine Antwort vorsprechen, sobald der Partner fertig ist (nur solange die Lösung sichtbar ist)
    if (showHint) { const myStep = i; sayDone.then(() => setTimeout(() => { if (i === myStep && document.body.contains(hint)) say(t, "sr", false, myVoice()); }, 350)); }
    const cont = () => { bubble(l, true); i++; step(); };
    let fails = 0;
    const skip = h("button", { class: "link", onclick: cont, hidden: canListen ? "" : null }, "Weiter ohne Sprechen →");
    L.foot.className = "lfoot tall"; L.foot.innerHTML = "";
    setTimeout(() => { const el = chat.lastChild; if (el) { el.style.scrollMarginBottom = (L.foot.offsetHeight + 16) + "px"; el.scrollIntoView({ behavior: "smooth", block: "end" }); } }, 120);
    L.foot.append(h("div", { class: "reply" },
      h("div", { class: "q-label" }, "Deine Antwort auf Ungarisch:"), h("div", { class: "de-mid" }, "„" + l[2] + "“"), hint,
      h("div", { class: "row center" }, showHint ? null : h("button", { class: "pill", onclick: e => { hint.classList.remove("hidden-txt"); e.target.remove(); } }, ico("bulb", 18), "Tipp"), speakBtn(t, "", myVoice())),
      micWidget([t], (s, heard, err) => {
        if (s != null && s >= PASS) { addXP(3); setTimeout(cont, 800); }
        else if (s != null && ++fails >= 3) { skip.hidden = false; skip.textContent = "Weiter – später nochmal üben →"; }
        else if (isTechErr(err)) skip.hidden = false;
      }),
      skip));
  }
  step();
  return L.root;
}

// ---------- Test ----------
function buildQuiz(m) {
  const own = modItems(m), pool = allItemsUpTo(m.id), L = m.level;
  let plan;
  if (m.id === 0) plan = ["listen", "pic", "speak", "listen", "match", "speak", "mcDS", "pic", "speak", "mcSD"];
  else if (L <= 3) plan = ["pic", "mcSD", "listen", "match", "mcDS", "speak", "pic", "listen", "build", "speak"];
  else if (L <= 7) plan = ["mcDS", "listen", "pic", "build", "speak", "type", "mcSD", "build", "speak", "listen", "type"];
  else plan = ["type", "build", "speak", "listen", "pic", "build", "type", "speak", "mcDS", "build", "speak", "listen"];
  const used = new Set();
  const phrases = own.filter(it => sr(it).split(" ").length >= 3);
  const words = own.filter(it => sr(it).split(" ").length <= 2);
  const seenPic = new Set(), picWords = own.filter(it => it.pic && !seenPic.has(it.pic) && seenPic.add(it.pic));
  const choose = list => { const fresh = list.filter(it => !used.has(it.sr)); const it = pick(fresh.length ? fresh : list); used.add(it.sr); return it; };
  return plan.map(type => {
    if (type === "build" && !phrases.length) type = "mcDS";
    if (type === "pic" && picWords.length < 4) type = "mcSD";
    if (type === "match") return { type, items: shuffle(words.length >= 4 ? words : own).slice(0, 4) };
    if (type === "pic") { const it = choose(picWords); return { type, it, opts: shuffle([it].concat(shuffle(picWords.filter(x => x !== it)).slice(0, 3))) }; }
    const src = type === "build" ? phrases : type === "type" ? (L <= 9 && words.length ? words : own) : own;
    return { type, it: choose(src), pool };
  });
}
function distractors(it, pool, key, n = 3) {
  const others = shuffle(pool.filter(x => x.sr !== it.sr)), same = others.filter(x => x.mod === it.mod), out = [];
  const own = key === "sr" ? sr(it) : it.de;
  for (const x of same.concat(others)) { const v = key === "sr" ? sr(x) : x.de; if (!out.includes(v) && v !== own) out.push(v); if (out.length >= n) break; }
  return out;
}

function viewQuiz(m) {
  const qs = buildQuiz(m), who = partnerOf(m.id);
  const L = shell("#/");
  let i = 0, right = 0, counted = 0, streak = 0;
  function result(ok, solution, extra) {
    if (ok === true) { right++; counted++; streak++; } else if (ok === false) { counted++; streak = 0; }
    L.combo(streak);
    const t = ok === true ? pick(PRAISE) : ok === false ? "Leider falsch" : "Übersprungen";
    const detail = [solution ? "Lösung: " + solution : null, extra].filter(Boolean).join(" · ");
    L.sheet(ok, t, detail, () => { i++; show(); });
  }
  function show() {
    if (i >= qs.length) return finish();
    L.prog(i / qs.length); L.body.innerHTML = "";
    const q = qs[i], area = h("div", { class: "qarea" });
    L.body.append(area);
    let selected = null;
    const selectable = (btns, onCheck) => {
      btns.forEach(b => b.addEventListener("click", () => { btns.forEach(x => x.classList.remove("sel")); b.classList.add("sel"); selected = b; check.disabled = false; }));
      const check = L.button("Prüfen", () => { btns.forEach(x => x.disabled = true); onCheck(selected); }, true);
    };

    if (q.type === "mcSD" || q.type === "mcDS" || q.type === "listen") {
      const t = sr(q.it), ans = q.type === "mcDS" ? t : q.it.de;
      const opts = shuffle([ans].concat(distractors(q.it, q.pool, q.type === "mcDS" ? "sr" : "de")));
      if (q.type === "listen") {
        area.append(h("div", { class: "l-title" }, "Was hörst du?"),
          speaker(who, [speakBtn(t, "lg")]));
        setTimeout(() => say(t), 80);
      } else if (q.type === "mcSD") {
        area.append(h("div", { class: "l-title" }, "Was bedeutet das?"), speaker(who, [h("b", { class: "bub-sr" }, t), " ", speakBtn(t, "sm")]));
        setTimeout(() => say(t), 80);
      } else area.append(h("div", { class: "l-title" }, "Wie sagt man auf Ungarisch?"), speaker(me(), [h("b", null, q.it.de)]));
      const btns = opts.map(o => h("button", { class: "opt" }, o));
      area.append(h("div", { class: "opts" }, btns));
      selectable(btns, b => {
        const ok = b.textContent === ans; b.classList.add(ok ? "right" : "wrong");
        if (!ok) btns.forEach(x => { if (x.textContent === ans) x.classList.add("right"); });
        say(t); result(ok, ok ? null : (q.type === "mcDS" ? ans : t + " = " + ans));
      });
    }

    else if (q.type === "pic") {
      const t = sr(q.it);
      area.append(h("div", { class: "l-title" }, "Welches Bild passt?"),
        h("div", { class: "pic-q" }, h("b", null, t), speakBtn(t, "sm")));
      const btns = q.opts.map(o => h("button", { class: "pic-opt", "data-k": o.sr }, picEl(o.pic), h("span", null, o.de)));
      area.append(h("div", { class: "pic-grid" }, btns));
      setTimeout(() => say(t), 80);
      selectable(btns, b => {
        const ok = b.dataset.k === q.it.sr; b.classList.add(ok ? "right" : "wrong");
        btns.forEach(x => { if (x.dataset.k === q.it.sr) x.classList.add("right"); });
        result(ok, ok ? null : t + " = " + q.it.de);
      });
    }

    else if (q.type === "match") {
      area.append(h("div", { class: "l-title" }, "Finde die Paare"));
      let sel = null, errors = 0, solved = 0;
      const colL = h("div"), colR = h("div");
      shuffle(q.items).forEach(it => colL.append(h("button", { class: "opt", "data-k": it.sr, onclick: e => { say(sr(it)); colL.querySelectorAll(".opt").forEach(b => b.classList.remove("sel")); e.currentTarget.classList.add("sel"); sel = e.currentTarget; } }, sr(it))));
      shuffle(q.items).forEach(it => colR.append(h("button", { class: "opt", onclick: e => {
        if (!sel) return toast("Wähle zuerst ein ungarisches Wort links.");
        const b = e.currentTarget;
        if (sel.dataset.k === it.sr) { sel.classList.replace("sel", "right"); b.classList.add("right"); sel.disabled = b.disabled = true; sel = null;
          if (++solved === q.items.length) result(errors <= 1, null, errors ? errors + " Fehler" : "Alle Paare richtig!"); }
        else { errors++; b.classList.add("wrong"); setTimeout(() => b.classList.remove("wrong"), 500); }
      } }, it.pic && !isNumPic(it.pic) ? emo(it.pic, "emo-in") : null, it.de)));
      area.append(h("div", { class: "match" }, colL, colR));
      L.foot.className = "lfoot"; L.foot.innerHTML = "";
    }

    else if (q.type === "build") {
      const target = sr(q.it), tok = s => s.replace(/[.,!?]/g, "").split(" ").filter(Boolean), tw = tok(target);
      const lower = tw.map(x => x.toLowerCase());
      const extra = shuffle(q.pool.flatMap(x => tok(sr(x))).filter(w => !lower.includes(w.toLowerCase()))).filter((w, k, a) => a.indexOf(w) === k).slice(0, 2);
      const ans = h("div", { class: "build-ans" }), bank = h("div", { class: "bank" });
      shuffle(tw.concat(extra)).forEach(w => { const b = h("button", { class: "tile", onclick: () => {
        (b.parentNode === bank ? ans : bank).append(b); check.disabled = !ans.children.length;
      } }, w); bank.append(b); });
      area.append(h("div", { class: "l-title" }, "Übersetze den Satz"), speaker(who, [h("b", null, q.it.de)]), ans, bank);
      const check = L.button("Prüfen", () => {
        const said = Array.from(ans.children).map(b => b.textContent).join(" ");
        const ok = strip(said) === strip(tw.join(" "));
        area.querySelectorAll(".tile").forEach(b => b.disabled = true); say(target); result(ok, ok ? null : target);
      }, true);
    }

    else if (q.type === "type") {
      const target = sr(q.it);
      const inp = h("input", { class: "inp", placeholder: "Auf Ungarisch schreiben …", autocapitalize: "off", autocomplete: "off", spellcheck: "false" });
      const keys = h("div", { class: "keys" }, ["á", "é", "í", "ó", "ö", "ő", "ú", "ü", "ű"].map(c => h("button", { class: "key", onclick: () => { inp.value += c; inp.focus(); check.disabled = false; } }, c)));
      area.append(h("div", { class: "l-title" }, "Schreib auf Ungarisch"), speaker(who, [q.it.pic && !isNumPic(q.it.pic) ? emo(q.it.pic, "emo-in") : null, h("b", null, q.it.de)]), inp, keys,
        h("p", { class: "keys-hint" }, "Ungarische Buchstaben fehlen auf deiner Tastatur? Einfach oben antippen."));
      const check = L.button("Prüfen", () => {
        const v = inp.value.trim(); if (!v) return;
        const exact = norm(v) === norm(target), loose = strip(v) === strip(target), close = sim(v, target) >= 0.88;
        let extra = null;
        if (!exact && loose) extra = "Achte auf die Akzente (á, é, ő, ű …).";
        else if (!exact && close) extra = "Kleiner Tippfehler – zählt trotzdem.";
        if (S.strict && !exact) extra = "Prüfungsmodus: nur fehlerfrei zählt" + (loose ? " – Akzente prüfen (á, é, ő, ű …)." : ".");
        inp.disabled = true; keys.remove(); say(target); result(S.strict ? exact : exact || loose || close, exact ? null : target, extra);
      }, true);
      inp.addEventListener("input", () => check.disabled = !inp.value.trim());
      inp.addEventListener("keydown", e => { if (e.key === "Enter" && !check.disabled) check.click(); });
    }

    else if (q.type === "speak") {
      const t = sr(q.it), hide = m.level >= 4;
      const txt = h("b", { class: "bub-sr" + (hide ? " hidden-txt" : "") }, t);
      let tries = 0, finished = false;
      area.append(h("div", { class: "l-title" }, hide ? "Sag es auf Ungarisch" : "Sprich nach"),
        speaker(who, [h("div", null, q.it.de), txt, hide ? null : h("span", null, " ", speakBtn(t, "sm"))]),
        hide ? h("button", { class: "link", onclick: e => { txt.classList.remove("hidden-txt"); e.target.remove(); } }, ico("bulb", 18), "Tipp anzeigen") : "",
        micWidget([t], (s, heard, err) => {
          if (finished) return;
          if (s == null) { if (isTechErr(err)) { nb.hidden = false; } return; }
          tries++;
          if (s >= passMark()) { finished = true; result(true, null, "„" + t + "“"); }
          else if (tries >= 3) { finished = true; result(false, t); }
        }));
      if (!hide) setTimeout(() => say(t), 80);
      // ohne funktionierende Spracherkennung zählt die Aufgabe nicht (weder richtig noch falsch)
      const nb = L.button("Weiter ohne Sprechen", () => { if (!finished) { finished = true; result(null); } });
      nb.classList.add("ghost"); nb.hidden = canListen;
    }
  }
  function finish() {
    const pct = counted ? Math.round(right / counted * 100) : 0;
    const st = modState(m.id), wasBest = st.best;
    st.best = Math.max(st.best, pct); addXP(right * 10); save();
    track("quiz", modLabel(m) + " · " + pct + " %"); if (pct >= 70) track("step", modLabel(m) + " · Test");
    const passed = pct >= 70, nextMod = MODULES.find(x => x.id === m.id + 1);
    finishScreen(L, m, {
      title: passed ? "Modul bestanden!" : "Fast geschafft!", pct, passed,
      lines: [right + " von " + counted + " richtig · +" + right * 10 + " Punkte",
        passed ? (nextMod && wasBest < 70 ? "„" + nextMod.title + "“ ist jetzt freigeschaltet!" : "Bravó!") : "Du brauchst 70 %. Wiederhole die Wörter und versuch es nochmal."],
      next: passed ? nextAfter(m, "quiz") : null,
    });
  }
  show();
  return L.root;
}

function finishScreen(L, m, o) {
  L.prog(1); L.combo(0); L.body.innerHTML = "";
  const nx = o.next;
  L.body.append(h("div", { class: "finish" }, h("div", { class: "kilim-band finish-band", "aria-hidden": "true" }),
    svg(mascot(150, o.passed === false ? "happy" : "cheer")),
    h("h2", null, o.title),
    o.pct != null ? h("div", { class: "fin-tiles" },
      h("div", { class: "fin-tile y" }, h("small", null, "Ergebnis"), h("b", null, o.pct + " %")),
      h("div", { class: "fin-tile b" }, h("small", null, "Sterne"), h("b", null, stars(o.pct)))) : null,
    o.lines.map(l => h("p", null, l)),
    h("div", { class: "fin-mod" }, (m.id === 0 ? "Grundlagen" : "Modul " + m.id) + " · " + m.title, stepDots(m)),
    nx ? h("div", { class: "fin-next" }, h("small", null, "Als Nächstes"), h("b", null, (nx.m.id !== m.id ? nx.m.title + " – " : "") + STEP[nx.s][1]), h("span", null, STEP_DESC[nx.s] + " · ca. " + stepMinutes(nx.m, nx.s) + " Min.")) : null));
  if (o.passed !== false) L.body.append(h("div", { class: "confetti" }, Array.from({ length: 18 }, (_, k) => h("i", { style: `left:${k * 5.5}%;animation-delay:${(k % 6) * 0.15}s;background:${["#D63D45", "#3A7EA8", "#F2B705", "#8CC4EE"][k % 4]}` }))));
  if (o.passed !== false) pushOffer();
  if (o.passed === false) {
    L.button("Nochmal versuchen", () => route());
  } else {
    L.button(nx ? "Weiter" : "Zur Übersicht", () => go(nx ? "#/m/" + nx.m.id + "/" + nx.s : "#/"));
  }
  L.foot.append(h("button", { class: "link foot-link", onclick: () => go("#/") }, "Zur Übersicht"));
}

// ---------- Freies Sprechen ----------
function bestMatches(text, key) {
  const t = strip(text);
  return ALL.map(it => {
    const v = key === "sr" ? sr(it) : it.de;
    let s = Math.max(...v.split("/").map(p => sim(text, p.replace(/\(.*?\)/g, ""))));
    if (t.length > 2 && strip(v).includes(t)) s = Math.max(s, 0.6 + 0.4 * t.length / strip(v).length);
    return { it, s };
  }).sort((a, b) => b.s - a.s).slice(0, 4);
}
function viewFree() {
  const wrap = h("div", null, topbar("Freies Sprechen"));
  const res = h("div", { class: "free-res" });
  const show = (heard, key) => {
    res.innerHTML = "";
    const m = bestMatches(heard, key), hit = m[0].s >= 0.55;
    res.append(h("div", { class: "heard" }, "Erkannt: „" + heard + "“"));
    if (hit) {
      const it = m[0].it;
      res.append(h("div", { class: "learn-card hit" }, it.pic ? picEl(it.pic, "big") : null,
        h("div", { class: "sr-big" }, sr(it)), S.laut ? h("div", { class: "laut" }, "[" + laut(sr(it)) + "]") : null,
        h("div", { class: "de-big" }, it.de), h("div", { class: "row center" }, speakBtn(sr(it), "lg")),
        h("small", null, "aus: " + MODULES[it.mod].title)));
      say(sr(it));
    } else res.append(h("p", null, "Diesen Satz kenne ich noch nicht genau. Meintest du:"));
    res.append(h("div", { class: "vocab" }, m.slice(hit ? 1 : 0).map(x =>
      h("div", { class: "vrow", onclick: () => say(sr(x.it)) }, h("span", { class: "vpic" }, x.it.pic ? picInner(x.it.pic) : ico("chat")), h("div", { class: "vtxt" }, h("b", null, sr(x.it)), h("span", null, x.it.de)), speakBtn(sr(x.it))))));
  };
  const mk = (lang, key, label) => micWidget([""], (s, heard) => { if (heard) show(heard, key); }, { lang, noDiff: true, prompt: label });
  const inp = h("input", { class: "inp", placeholder: "… oder hier tippen (Ungarisch oder Deutsch)" });
  inp.addEventListener("input", () => {
    const v = inp.value.trim(); if (v.length < 2) { res.innerHTML = ""; return; }
    const a = bestMatches(v, "sr"), b = bestMatches(v, "de"); show(v, a[0].s >= b[0].s ? "sr" : "de");
  });
  wrap.append(h("div", { class: "page" },
    h("div", { class: "tip-row" }, svg(mascot(60, "happy")), h("div", { class: "tip" }, "Sprich Ungarisch – du siehst, was es bedeutet. Oder sprich Deutsch – ich zeige dir, wie man es auf Ungarisch sagt.")),
    h("div", { class: "two" },
      h("div", { class: "card center" }, h("b", null, emo("🇭🇺", "emo-in"), "Ungarisch"), mk("hu-HU", "sr", "Tippe & sprich")),
      h("div", { class: "card center" }, h("b", null, emo("🇩🇪", "emo-in"), "Deutsch"), mk("de-DE", "de", "Tippe & sprich"))),
    inp, res));
  return wrap;
}

// ---------- Einstellungen ----------
function homeCard() {
  if (!homeNeeded()) return null;
  return h("div", { class: "card" }, h("b", null, "Als App auf dem Home-Bildschirm"),
    h("p", { class: "small" }, "Mit eigenem Symbol startest du Beszélj magyarul wie jede andere App – ohne Browser und ohne Link."),
    h("div", { class: "row" }, h("button", { class: "pill", onclick: () => homeInstall() }, ico("addhome", 18), IS_ANDROID && installEvt ? "Jetzt installieren" : "So geht's")));
}
function pushCard() {
  if (NATIVE || !BETA_URL || !S.code) return null;
  const card = h("div", { class: "card" }, h("b", null, "Tägliche Erinnerung um 18 Uhr"));
  if (pushNeedsHome()) {
    card.append(h("p", { class: "small" }, "Auf dem iPhone geht das nur, wenn die App auf dem Home-Bildschirm liegt. Dein Fortschritt wird dabei übernommen."),
      h("div", { class: "row" }, h("button", { class: "pill", onclick: () => homeGuide() }, ico("bell", 18), "Auf dem iPhone einrichten")));
    return card;
  }
  if (!PUSH_OK) { card.append(h("p", { class: "small" }, "Dein Browser unterstützt keine Erinnerungen.")); return card; }
  const info = h("p", { class: "small" });
  const setInfo = () => info.textContent = S.push ? "An: Ich erinnere dich nur an Tagen, an denen du noch nicht geübt hast."
    : Notification.permission === "denied" ? "Mitteilungen sind für diese Seite blockiert – erlaube sie in den Einstellungen deines Geräts bzw. Browsers." : "Aus.";
  const box = h("input", { type: "checkbox", checked: S.push ? "" : null, onchange: async e => {
    box.disabled = true;
    if (e.target.checked) { await pushEnable(); box.checked = !!S.push; } else await pushOff();
    box.disabled = false; setInfo();
  } });
  setInfo();
  card.append(h("label", { class: "radio" }, box, "Erinnerung einschalten"), info);
  return card;
}
function viewSettings() {
  const wrap = h("div", null, topbar("Einstellungen"));
  const avaBox = h("div", { class: "row center" }, svg(avatar(me(), 72)));
  const radio = (val, label) => h("label", { class: "radio" }, h("input", { type: "radio", name: "g", checked: S.gender === val ? "" : null, onchange: () => { S.gender = val; save(); avaBox.innerHTML = ""; avaBox.append(svg(avatar(me(), 72))); } }), label);
  const recTxt = typeof AUDIO !== "undefined" ? "Natürliche Sprachaufnahmen aktiv (Stimmen: ElevenLabs). Die Gerätestimme wird nur als Ersatz benutzt." : null;
  const voiceTxt = NATIVE ? (NATIVE.voiceInfo ? NATIVE.voiceInfo() : "") : (voiceFor("sr") ? "Stimme: " + voiceFor("sr").name : "Keine ungarische Stimme gefunden.");
  wrap.append(h("div", { class: "page" },
    h("div", { class: "card" }, h("b", null, "Ich bin …"), avaBox, h("p", { class: "small" }, "Bestimmt deine Figur und die Stimme, die deine Antworten vorspricht. (Ungarisch kennt kein grammatisches Geschlecht – „ő“ heißt er und sie.)"),
      radio("m", "ein Mann"), radio("f", "eine Frau")),
    h("div", { class: "card" }, h("b", null, "Sprechtempo der Stimme"),
      h("input", { type: "range", min: "0.5", max: "1.2", step: "0.05", value: S.rate, oninput: e => { S.rate = +e.target.value; save(); } }),
      h("div", { class: "row" }, h("button", { class: "pill", onclick: () => say("Jó napot kívánok! Hogy van? Köszönöm szépen.") }, ico("volume", 18), "Stimme testen")),
      recTxt ? h("p", { class: "small" }, h("b", null, recTxt)) : null,
      h("p", { class: "small" }, voiceTxt),
      h("p", { class: "small" }, "Tipp: Android-Einstellungen → System → Sprache → Sprachausgabe → Google → Sprachdaten installieren → Ungarisch.")),
    h("div", { class: "card" },
      h("label", { class: "radio" }, h("input", { type: "checkbox", checked: S.laut ? "" : null, onchange: e => { S.laut = e.target.checked; save(); } }), "Aussprachehilfe in deutscher Lautschrift")),
    h("div", { class: "card" }, h("b", null, "Spracherkennung"), h("p", { class: "small" }, canListen ? "Verfügbar (braucht Internet)." : "Nicht verfügbar in diesem Browser.")),
    homeCard(),
    pushCard(),
    h("div", { class: "card" }, h("b", null, "Extras"), h("p", { class: "small" }, "Sprich einen Satz auf Ungarisch oder Deutsch – die App zeigt dir die Übersetzung."), h("div", { class: "row" }, h("button", { class: "pill", onclick: () => go("#/free") }, "🎙️ Übersetzer öffnen"))),
    h("div", { class: "card" }, h("b", null, "Rechtliches"),
      h("div", { class: "row" },
        h("button", { class: "pill", onclick: () => go("#/recht/datenschutz") }, ico("shield", 18), "Datenschutzerklärung"),
        h("button", { class: "pill", onclick: () => go("#/recht/agb") }, ico("doc", 18), "Nutzungsbedingungen")),
      h("p", { class: "small" }, "Mikrofon: " + (S.micInfo ? "freigegeben (ändern in den Geräte-Einstellungen)" : "noch nicht angefragt") + " · Zugestimmt am " + (S.legalDate ? new Date(S.legalDate).toLocaleDateString("de-DE") : "–")),
      h("p", { class: "small" }, "Beszélj magyarul · Version " + APP_BUILD + " · © " + new Date().getFullYear() + " Andreas Venohr. Alle Rechte vorbehalten.")),
    h("button", { class: "cta danger", onclick: () => { if (confirm("Wirklich den ganzen Fortschritt löschen?")) { S = Object.assign({}, defaultState, { legal: S.legal, legalDate: S.legalDate, micInfo: S.micInfo, code: S.code, betaOk: S.betaOk, betaName: S.betaName, push: S.push, pushAsked: S.pushAsked }); save(); go("#/"); } } }, "Fortschritt zurücksetzen")));
  return wrap;
}

// ---------- Start ----------
startApp();
// Offline-Speicher erst einrichten, wenn die App steht – so bekommt der erste Start die volle Bandbreite.
// Die großen Pakete (Sprachaufnahmen, Bilder) lädt der Service Worker erst ~15 s später im Hintergrund nach.
if (!NATIVE && "serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => setTimeout(() => {
    navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(reg => {
      setTimeout(() => reg.active && reg.active.postMessage("warm"), 15000);
    }).catch(() => {});
  }, 3000));
}
// Neue Version automatisch übernehmen, auch wenn die App nur aus dem Hintergrund zurückgeholt (nicht neu geladen) wird:
// Versionsname aus sw.js („magyar-vNN“) beim Start merken, beim Zurückkommen vergleichen.
// Neu geladen wird nie mitten in einer Übung – dann erst beim nächsten Wechsel auf die Startseite.
if (location.protocol.startsWith("http")) {
  const swVer = () => fetch("sw.js?v=" + Date.now(), { cache: "no-store" }).then(r => r.text()).then(t => (t.match(/magyar-v\d+/) || [])[0] || null).catch(() => null);
  let myVer = null, lastVerCheck = 0, updateReady = false;
  swVer().then(v => { myVer = v; lastVerCheck = Date.now(); });
  const reloadIfSafe = () => { if (updateReady && !document.body.classList.contains("in-lesson")) location.reload(); };
  window.addEventListener("hashchange", reloadIfSafe);
  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState !== "visible" || !myVer || Date.now() - lastVerCheck < 60e3) return;
    lastVerCheck = Date.now();
    const v = await swVer();
    if (v && v !== myVer) { updateReady = true; reloadIfSafe(); }
  });
}
