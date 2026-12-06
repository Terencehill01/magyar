/* Grafiken als SVG: Flagge, Belgrad-Silhouette, Maskottchen „Süni“, Figuren, Szenen. Alles eigene Zeichnungen. */
"use strict";

// ---------- Figuren ----------
const CAST = {
  marko:  { g: "m", name: "Péter",          skin: "#EAC096", hair: "#5A3825", style: "short", shirt: "#2F6FB7" },
  ana:    { g: "f", name: "Anna",            skin: "#F6D3B8", hair: "#2B1B14", style: "long",  shirt: "#D8434B" },
  mila:   { g: "f", name: "Erzsi néni",      skin: "#F1CFB3", hair: "#C9C9C9", style: "bun",   shirt: "#4E8B57", extra: ["glasses"] },
  nikola: { g: "m", name: "Pincér Gábor", skin: "#D9A57B", hair: "#1E1E1E", style: "short", shirt: "#FFFFFF", extra: ["mustache", "bowtie"] },
  jelena: { g: "f", name: "Patikus Kati", skin: "#F7D9C4", hair: "#E2B755", style: "pony", shirt: "#FFFFFF", extra: ["coat", "cross"] },
  dragan: { g: "m", name: "Árus Laci", skin: "#E0AE85", hair: "#6B4A33", style: "bald", shirt: "#B5651D", extra: ["mustache", "cap"] },
  vesna:  { g: "f", name: "Recepciós Zsófi", skin: "#EFC7A6", hair: "#7A2E1F", style: "bob", shirt: "#1F3A63" },
  konzul: { g: "m", name: "Konzul úr",      skin: "#EBC3A0", hair: "#9A9A9A", style: "short", shirt: "#22324D", extra: ["glasses", "bowtie"] },
  ti_m:   { g: "m", name: "Du",             skin: "#F0C8A0", hair: "#B98A4E", style: "short", shirt: "#3BA55C" },
  ti_f:   { g: "f", name: "Du",             skin: "#F0C8A0", hair: "#8A4B2A", style: "pony",  shirt: "#8E5BD0" },
};

function avatarG(id, mood = "happy") {
  const c = CAST[id] || CAST.marko, ex = c.extra || [];
  const s = [];
  // Haare hinten
  if (c.style === "long") s.push(`<path d="M27 44 Q27 16 50 16 Q73 16 73 44 L76 76 Q50 82 24 76 Z" fill="${c.hair}"/>`);
  if (c.style === "bob") s.push(`<path d="M27 46 Q27 16 50 16 Q73 16 73 46 L73 62 Q50 66 27 62 Z" fill="${c.hair}"/>`);
  if (c.style === "pony") s.push(`<ellipse cx="74" cy="44" rx="7" ry="15" transform="rotate(18 74 44)" fill="${c.hair}"/>`);
  // Körper
  s.push(`<path d="M16 100 Q18 70 50 67 Q82 70 84 100 Z" fill="${c.shirt}" stroke="rgba(0,0,0,.12)" stroke-width="1"/>`);
  if (ex.includes("coat")) s.push(`<path d="M50 70 L42 100 M50 70 L58 100" stroke="#C9D3DE" stroke-width="2.5"/>`);
  if (ex.includes("cross")) s.push(`<path d="M64 82 h8 M68 78 v8" stroke="#1f9d55" stroke-width="3" stroke-linecap="round"/>`);
  s.push(`<rect x="44" y="56" width="12" height="14" rx="5" fill="${c.skin}"/>`);
  if (ex.includes("bowtie")) s.push(`<path d="M50 72 L41 67 L41 77 Z M50 72 L59 67 L59 77 Z" fill="#1E1E1E"/>`);
  // Kopf
  s.push(`<circle cx="50" cy="42" r="21" fill="${c.skin}"/>`);
  s.push(`<circle cx="29.5" cy="44" r="4" fill="${c.skin}"/><circle cx="70.5" cy="44" r="4" fill="${c.skin}"/>`);
  // Haare vorne
  if (c.style === "short") s.push(`<path d="M29 40 Q28 17 50 17 Q72 17 71 40 Q67 28 52 27 Q36 27 29 40 Z" fill="${c.hair}"/>`);
  if (c.style === "long" || c.style === "bob") s.push(`<path d="M29 40 Q32 18 50 18 Q68 18 71 40 Q62 27 50 29 Q38 27 29 40 Z" fill="${c.hair}"/>`);
  if (c.style === "pony") s.push(`<path d="M29 40 Q30 18 50 18 Q70 18 71 40 Q64 26 48 28 Q36 29 29 40 Z" fill="${c.hair}"/>`);
  if (c.style === "bun") s.push(`<circle cx="50" cy="16" r="8" fill="${c.hair}"/><path d="M29 41 Q29 19 50 19 Q71 19 71 41 Q64 28 50 28 Q36 28 29 41 Z" fill="${c.hair}"/>`);
  if (c.style === "bald") s.push(`<ellipse cx="31" cy="40" rx="3.5" ry="6" fill="${c.hair}"/><ellipse cx="69" cy="40" rx="3.5" ry="6" fill="${c.hair}"/>`);
  if (ex.includes("cap")) s.push(`<path d="M28 34 Q30 16 50 16 Q70 16 72 34 Z" fill="#2E5E3E"/><path d="M50 33 L80 33 Q80 37 72 37 L50 37 Z" fill="#244B31"/>`);
  // Gesicht
  s.push(`<circle cx="42.5" cy="43" r="2.6" fill="#2B2B2B"/><circle cx="57.5" cy="43" r="2.6" fill="#2B2B2B"/>`);
  s.push(`<circle cx="38" cy="50" r="3" fill="#F29A9A" opacity=".45"/><circle cx="62" cy="50" r="3" fill="#F29A9A" opacity=".45"/>`);
  if (ex.includes("mustache")) s.push(`<path d="M41 50 Q50 45 59 50 Q50 53 41 50 Z" fill="${c.hair === "#1E1E1E" ? "#1E1E1E" : "#5a3b28"}"/>`);
  if (mood === "talk") s.push(`<ellipse cx="50" cy="54.5" rx="4.5" ry="3.5" fill="#7A2B2B"/>`);
  else if (mood === "sad") s.push(`<path d="M44 56 Q50 51 56 56" stroke="#7A2B2B" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  else s.push(`<path d="M43 52.5 Q50 59 57 52.5" stroke="#7A2B2B" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  if (ex.includes("glasses")) s.push(`<g stroke="#444" stroke-width="1.6" fill="none"><circle cx="42.5" cy="43" r="5.5"/><circle cx="57.5" cy="43" r="5.5"/><path d="M48 43 h4"/></g>`);
  return s.join("");
}
function avatar(id, size = 56, mood, bg = true) {
  return `<svg class="ava" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">${bg ? `<circle cx="50" cy="50" r="50" fill="#EAF1FB"/>` : ""}<clipPath id="cl${id}${size}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="${bg ? `url(#cl${id}${size})` : ""}">${avatarG(id, mood)}</g></svg>`;
}

// ---------- Maskottchen Süni (Igel mit Hut und Nationalband) ----------
function mascot(size = 110, mood = "happy") {
  let spikes = "";
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI + (i / 12) * Math.PI, a2 = Math.PI + ((i + 0.5) / 12) * Math.PI;
    const x1 = 60 + Math.cos(a) * 44, y1 = 74 + Math.sin(a) * 40, x2 = 60 + Math.cos(a2) * 56, y2 = 74 + Math.sin(a2) * 52;
    spikes += `${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} `;
  }
  const mouth = mood === "sad" ? `<path d="M52 92 Q60 86 68 92" stroke="#3a2418" stroke-width="3" fill="none" stroke-linecap="round"/>`
    : mood === "cheer" ? `<path d="M50 86 Q60 100 70 86 Z" fill="#8B2C2C"/>`
    : `<path d="M51 88 Q60 96 69 88" stroke="#3a2418" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const arms = mood === "cheer" ? `<path d="M28 96 Q14 80 18 66" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M92 96 Q106 80 102 66" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/>`
    : `<path d="M30 100 Q22 106 26 112" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/><path d="M90 100 Q98 106 94 112" stroke="#C99B6D" stroke-width="8" stroke-linecap="round" fill="none"/>`;
  return `<svg class="mascot" width="${size}" height="${size}" viewBox="0 0 120 125" aria-hidden="true">
    ${arms}
    <polygon points="${spikes} 116,74 4,74" fill="#6B4A33"/>
    <ellipse cx="60" cy="86" rx="40" ry="34" fill="#8A5F3F"/>
    <ellipse cx="60" cy="90" rx="29" ry="26" fill="#E9C9A2"/>
    <ellipse cx="44" cy="120" rx="11" ry="5" fill="#6B4A33"/><ellipse cx="76" cy="120" rx="11" ry="5" fill="#6B4A33"/>
    <circle cx="50" cy="80" r="5.5" fill="#fff"/><circle cx="70" cy="80" r="5.5" fill="#fff"/>
    <circle cx="51" cy="81" r="3.2" fill="#222"/><circle cx="71" cy="81" r="3.2" fill="#222"/>
    <circle cx="52" cy="79.6" r="1" fill="#fff"/><circle cx="72" cy="79.6" r="1" fill="#fff"/>
    <ellipse cx="60" cy="87" rx="4.5" ry="3.5" fill="#2a1a12"/>
    <circle cx="44" cy="91" r="4" fill="#F29A9A" opacity=".55"/><circle cx="76" cy="91" r="4" fill="#F29A9A" opacity=".55"/>
    ${mouth}
    <!-- Kalap mit rot-weiß-grünem Band -->
    <path d="M40 50 Q40 32 60 32 Q80 32 80 50 Z" fill="#3E3A36"/>
    <rect x="40" y="43" width="40" height="2.6" fill="#CD2A3E"/><rect x="40" y="45.6" width="40" height="2.4" fill="#fff"/><rect x="40" y="48" width="40" height="2.6" fill="#436F4D"/>
    <path d="M30 51 Q60 58 90 51 L88 55 Q60 62 32 55 Z" fill="#2E2A27"/>
  </svg>`;
}

// ---------- Flaggen: Ungarn (Rot-Weiß-Grün, 2:1) und Deutschland (Schwarz-Rot-Gold, 5:3) ----------
const FLAG_COLORS = { hu: ["#CD2A3E", "#FFFFFF", "#436F4D"], de: ["#1A1A1A", "#DD0000", "#FFCE00"] };
function flag(country = "hu", w = 54) {
  const hu = country === "hu" || country === "rs", h = Math.round(w * (hu ? 1 / 2 : 3 / 5));
  return `<img class="flag" src="images/flag-${hu ? "hu" : "de"}.svg" width="${w}" height="${h}" alt="${hu ? "Ungarische Flagge" : "Deutsche Flagge"}">`;
}

// ---------- Belgrad-Silhouette (detailliert): Kalemegdan mit Sahat-kula und Pobednik, Saborna crkva, Hram Svetog Save, Beograđanka, Narodna skupština, Sava ----------
function skyline() {
  const GOLD = "#E2B53B", COPPER = "#4E8F70", COPPER_L = "#6FAF8E", STONE = "#F3EEE4", STONE_D = "#E2D9C8";
  // Orthodoxes Kreuz (Gold): kurzer oberer Balken, Hauptbalken, schräger Fußbalken
  const cross = (x, y, s = 1) => `<g stroke="${GOLD}" stroke-width="${1.3 * s}" stroke-linecap="round">
    <path d="M${x} ${y} V${y + 12 * s}"/><path d="M${x - 1.6 * s} ${y + 2.2 * s} H${x + 1.6 * s}"/><path d="M${x - 3.2 * s} ${y + 4.6 * s} H${x + 3.2 * s}"/><path d="M${x - 2 * s} ${y + 9.4 * s} L${x + 2 * s} ${y + 7.8 * s}"/></g>`;
  const dome = (cx, by, r, h = 1.15, col = COPPER) => `<path d="M${cx - r} ${by} C${cx - r} ${by - r * h * 1.1} ${cx - r * 0.35} ${by - r * h * 1.35} ${cx} ${by - r * h * 1.5} C${cx + r * 0.35} ${by - r * h * 1.35} ${cx + r} ${by - r * h * 1.1} ${cx + r} ${by} Z" fill="${col}"/>
    <path d="M${cx - r * 0.45} ${by - 1} C${cx - r * 0.45} ${by - r * h} ${cx - r * 0.15} ${by - r * h * 1.25} ${cx} ${by - r * h * 1.45}" stroke="${COPPER_L}" stroke-width="1" fill="none" opacity=".8"/>`;
  const arches = (x, y, n, dx, w = 4, h = 8, col = "#9DB7D5") => Array.from({ length: n }, (_, i) =>
    `<path d="M${x + i * dx} ${y + h} v-${h - w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} z" fill="${col}"/>`).join("");
  const rects = (x, y, n, dx, w, h, col) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * dx}" y="${y}" width="${w}" height="${h}" fill="${col}"/>`).join("");
  const horse = (x, y, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)" fill="#3E4A44">
    <path d="M-6 0 l1-5 q2-3 6-3 l3-4 q1-1 2 0 l1 3 q-1 1-2 1 l-1 2 q2 1 2 4 l-1 2 h-1 l0-3 -6 0 -1 3 h-1z"/></g>`;

  return `<svg class="skyline" viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-label="Belgrad">
  <defs>
    <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6AAEE4"/><stop offset="1" stop-color="#2B69AA"/></linearGradient>
    <linearGradient id="marble" x1="0" x2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9E1D2"/></linearGradient>
  </defs>
  <!-- Himmel-Details -->
  <circle cx="345" cy="34" r="15" fill="#FFD66B" opacity=".9"/>
  <g fill="#fff" opacity=".6"><ellipse cx="70" cy="28" rx="22" ry="6.5"/><ellipse cx="86" cy="23" rx="13" ry="6.5"/><ellipse cx="262" cy="20" rx="17" ry="5.5"/><ellipse cx="275" cy="17" rx="9" ry="5"/></g>
  <g stroke="#40536B" stroke-width=".9" fill="none" opacity=".55"><path d="M120 30 q2.5-2 5 0 q2.5-2 5 0"/><path d="M134 24 q2-1.6 4 0 q2-1.6 4 0"/><path d="M300 46 q2-1.6 4 0 q2-1.6 4 0"/></g>
  <!-- Ferne Hügel -->
  <path d="M0 118 Q60 104 120 112 T240 108 T400 110 V132 H0 Z" fill="#B9D3E8" opacity=".7"/>

  <!-- Kalemegdan: Festungsmauer mit Tor -->
  <path d="M0 132 V108 h6 v-5 h6 v5 h6 v-5 h6 v5 h6 v-5 h6 v5 h6 v-5 h6 v5 h6 v-5 h6 v5 h8 V132 Z" fill="#C4AE88"/>
  <path d="M0 116 H74 M0 124 H74" stroke="#A8916B" stroke-width=".7" opacity=".7"/>
  <path d="M37 132 v-10 a5 5 0 0 1 10 0 v10 z" fill="#6B5A40"/>
  <!-- Sahat-kula (Uhrturm) -->
  <rect x="17" y="78" width="15" height="31" fill="#D8C8A6"/><rect x="16" y="76" width="17" height="3" fill="#BFAE8A"/>
  <circle cx="24.5" cy="87" r="4.4" fill="#fff" stroke="#6b5a40" stroke-width=".9"/><path d="M24.5 87 v-3 M24.5 87 h2.2" stroke="#333" stroke-width=".8"/>
  ${arches(21.5, 96, 2, 4.5, 2.6, 6, "#7D6A4C")}
  <path d="M16 76 Q24.5 60 33 76 Z" fill="#4E7363"/><rect x="23.8" y="58" width="1.4" height="9" fill="#555"/><circle cx="24.5" cy="57.5" r="1.4" fill="${GOLD}"/>
  <!-- Pobednik -->
  <rect x="50" y="102" width="12" height="7" fill="#CFC6B6"/><rect x="53.5" y="58" width="5" height="45" fill="#E1DACD"/>
  <path d="M53.5 66 h5 M53.5 80 h5 M53.5 94 h5" stroke="#C9C0B0" stroke-width=".6"/><rect x="52" y="56" width="8" height="3" fill="#CFC6B6"/>
  <g fill="#3E5C50"><circle cx="56" cy="44.5" r="1.7"/><path d="M54.6 46.5 h2.8 l.6 6 -1 .4 .2 3 h-1.2 l-.3-3 -.3 3 h-1.2 l.2-3 -1-.4 z"/><path d="M57.2 47.5 l4.2-3.6 .7.7 -4.3 3.8z"/><path d="M61.7 43.4 l1.6-1 .8 1.2 -1.6.8z"/><path d="M54.8 48 l-1.6 6.5 .7.2 1.6-6.4z"/></g>

  <!-- Saborna crkva mit Barockturm -->
  <rect x="94" y="104" width="26" height="28" fill="${STONE_D}"/><path d="M92 104 L107 95 L122 104 Z" fill="#B5523B"/>
  ${arches(98, 112, 4, 6, 3, 9, "#9DB7D5")}
  <rect x="82" y="84" width="13" height="48" fill="#EFE6D4"/><rect x="81" y="83" width="15" height="2.5" fill="#D8CDB8"/>
  ${arches(85.8, 90, 1, 0, 5.4, 10, "#7D8FA6")}${arches(85.8, 108, 1, 0, 5.4, 10, "#9DB7D5")}
  <rect x="83.5" y="72" width="10" height="11" fill="#E8DECA"/><circle cx="88.5" cy="77.5" r="2.6" fill="#fff" stroke="#8a7a5c" stroke-width=".7"/>
  <path d="M82.5 72 C82.5 64 94.5 64 94.5 72 Z" fill="${COPPER}"/>
  <rect x="86.3" y="60" width="4.4" height="6" fill="#E8DECA"/><path d="M85.6 60 C85.6 55 91.4 55 91.4 60 Z" fill="${COPPER}"/>
  <path d="M88.5 55 L87.4 48 H89.6 Z" fill="${COPPER}"/>${cross(88.5, 36, 0.95)}

  <!-- Häuser am Kosančićev venac -->
  <rect x="122" y="110" width="16" height="22" fill="#F0B68A"/><path d="M120.5 110 l9.5-7 9.5 7z" fill="#B5523B"/>${rects(125, 115, 2, 6, 3.5, 5, "#fff")}${rects(125, 123, 2, 6, 3.5, 5, "#fff")}

  <!-- Hram Svetog Save -->
  <g>
    <rect x="142" y="92" width="80" height="40" fill="url(#marble)"/>
    <path d="M142 100 h80" stroke="${STONE_D}" stroke-width="1"/>
    ${arches(147, 104, 9, 8.2, 4, 12, "#9DB7D5")}
    <path d="M174 132 v-15 a8 8 0 0 1 16 0 v15 z" fill="#C9B79A"/><path d="M176 117 a6 6 0 0 1 12 0" stroke="${GOLD}" stroke-width="1.6" fill="none"/>
    <!-- Ecktürme -->
    <rect x="136" y="86" width="12" height="46" fill="#F7F3EA"/><rect x="216" y="86" width="12" height="46" fill="#EDE6D9"/>
    ${arches(139.5, 92, 1, 0, 5, 9, "#8FA9C6")}${arches(219.5, 92, 1, 0, 5, 9, "#8FA9C6")}
    ${dome(142, 86, 6, 1.1)}${dome(222, 86, 6, 1.1)}${cross(142, 64, 0.8)}${cross(222, 64, 0.8)}
    <!-- Halbkuppeln -->
    ${dome(156, 92, 10, 0.75)}${dome(208, 92, 10, 0.75)}
    <!-- Tambour mit Fenstern -->
    <rect x="158" y="68" width="48" height="24" fill="#F1EADD"/><rect x="157" y="66.5" width="50" height="2.5" fill="${STONE_D}"/>
    ${arches(161.5, 73, 6, 7.4, 3.6, 12, "#8FA9C6")}
    <!-- Hauptkuppel -->
    <path d="M156 67 C156 42 168 33 182 31 C196 33 208 42 208 67 Z" fill="${COPPER}"/>
    <path d="M169 66 C169 48 175 38 182 34 M195 66 C195 48 189 38 182 34 M182 66 V34" stroke="${COPPER_L}" stroke-width="1" fill="none" opacity=".75"/>
    <rect x="178" y="24" width="8" height="8" fill="#F1EADD"/>${arches(180.6, 25.5, 1, 0, 2.8, 5, "#8FA9C6")}
    ${dome(182, 24, 4.6, 0.9)}${cross(182, 5, 1.05)}
  </g>

  <!-- Beograđanka -->
  <rect x="236" y="64" width="15" height="68" fill="#3E4C5E"/><rect x="235" y="62" width="17" height="3" fill="#2D3846"/>
  ${rects(238, 67, 5, 2.6, 1.3, 63, "#5F7186")}

  <!-- Narodna skupština -->
  <g>
    <rect x="258" y="98" width="110" height="34" fill="#E9E2D4"/><rect x="257" y="96" width="112" height="3" fill="#D6CDBB"/>
    ${arches(262, 104, 4, 7, 3.4, 8, "#9DB7D5")}${arches(338, 104, 4, 7, 3.4, 8, "#9DB7D5")}
    ${rects(262, 118, 4, 7, 3.4, 6, "#9DB7D5")}${rects(338, 118, 4, 7, 3.4, 6, "#9DB7D5")}
    <rect x="292" y="86" width="42" height="12" fill="#DED5C4"/>
    <path d="M290 99 L313 88 L336 99 Z" fill="#D2C8B4"/><path d="M296 98 L313 90.5 L330 98" stroke="#BFB49D" stroke-width=".8" fill="none"/>
    ${rects(295.5, 99, 6, 6.6, 2.6, 23, "#F7F2E8")}
    <rect x="292" y="121" width="42" height="11" fill="#D6CCB8"/><path d="M292 125 h42 M292 128.5 h42" stroke="#C4B9A3" stroke-width=".6"/>
    <rect x="300" y="72" width="26" height="15" fill="#E4DCCB"/>${arches(303, 75, 4, 6, 3, 9, "#8FA9C6")}
    <path d="M298 72 C298 56 306 49 313 47 C320 49 328 56 328 72 Z" fill="${COPPER}"/>
    <path d="M306 71 C306 58 309 52 313 49 M320 71 C320 58 317 52 313 49" stroke="${COPPER_L}" stroke-width=".9" fill="none" opacity=".75"/>
    <rect x="310.5" y="41" width="5" height="7" fill="#E4DCCB"/><path d="M309.8 41 C309.8 37 316.2 37 316.2 41 Z" fill="${COPPER}"/>
    <path d="M313 37.5 V31" stroke="${GOLD}" stroke-width="1.3"/><circle cx="313" cy="30.5" r="1.5" fill="${GOLD}"/>
    <!-- „Igrali se konji vrani“ -->
    <rect x="270" y="124" width="9" height="8" fill="#CFC6B6"/><rect x="347" y="124" width="9" height="8" fill="#CFC6B6"/>
    ${horse(274.5, 124, false)}${horse(351.5, 124, true)}
  </g>

  <!-- Häuser rechts -->
  <rect x="372" y="104" width="28" height="28" fill="#A7C7E7"/><path d="M370 104 l15-9 15 9z" fill="#B5523B"/>${rects(376, 110, 3, 8, 4, 5, "#fff")}${rects(376, 119, 3, 8, 4, 5, "#fff")}
  <!-- Bäume -->
  <g fill="#4FA35E"><circle cx="76" cy="125" r="7"/><circle cx="130" cy="126" r="6"/><circle cx="255" cy="126" r="6.5"/><circle cx="6" cy="127" r="6"/><circle cx="232" cy="127" r="5"/></g>
  <g fill="#3E8E4F"><circle cx="80" cy="128" r="5"/><circle cx="259" cy="129" r="4.5"/></g>

  <!-- Sava mit Brücke, Booten und Spiegelungen -->
  <rect x="0" y="132" width="400" height="38" fill="url(#riv)"/>
  <g fill="#fff" opacity=".18"><rect x="176" y="136" width="12" height="16" rx="5"/><rect x="306" y="136" width="14" height="10" rx="5"/><rect x="85" y="136" width="7" height="14" rx="3"/></g>
  <path d="M0 140 Q50 136 100 140 T200 140 T300 140 T400 140" stroke="#fff" stroke-width=".8" opacity=".45" fill="none"/>
  <path d="M0 156 Q60 152 120 156 T240 156 T400 156" stroke="#fff" stroke-width=".6" opacity=".3" fill="none"/>
  <path d="M140 151 Q200 124 260 151" stroke="#fff" stroke-width="2.6" fill="none" opacity=".9"/>
  <path d="M155 149 v-6 M170 143 v-6 M185 140 v-6 M200 139 v-6 M215 140 v-6 M230 143 v-6 M245 149 v-6" stroke="#fff" stroke-width=".8" opacity=".7"/>
  <rect x="130" y="149" width="140" height="3" fill="#fff" opacity=".9"/>
  <g><path d="M40 150 h22 l-3 4 h-16 z" fill="#fff"/><rect x="45" y="146" width="10" height="4" fill="#F3C64B"/>
     <path d="M318 160 h18 l-2.5 3.5 h-13 z" fill="#fff"/><rect x="322" y="157" width="7" height="3" fill="#D63D45"/></g>
  <text x="394" y="166" font-size="8.5" fill="#fff" text-anchor="end" opacity=".85" font-family="sans-serif">Beograd</text>
</svg>`;
}

// ---------- Szenen pro Modul ----------
const SCENE = {
  0:  { bg: "#E9F1FB", cast: ["ana"], props: "board" },
  1:  { bg: "#E9F1FB", cast: ["ti", "mila"], props: "bakery" },
  2:  { bg: "#E9F1FB", cast: ["ti", "marko"], props: "party" },
  3:  { bg: "#E9F1FB", cast: ["ti", "dragan"], props: "kiosk" },
  4:  { bg: "#E9F1FB", cast: ["ti", "nikola"], props: "cafe" },
  5:  { bg: "#E9F1FB", cast: ["ti", "dragan"], props: "market" },
  6:  { bg: "#E9F1FB", cast: ["ti", "mila"], props: "street" },
  7:  { bg: "#E9F1FB", cast: ["ti", "nikola"], props: "kafana" },
  8:  { bg: "#E9F1FB", cast: ["ti", "marko"], props: "phone" },
  9:  { bg: "#E9F1FB", cast: ["ti", "mila"], props: "home" },
  10: { bg: "#E9F1FB", cast: ["ti", "jelena"], props: "pharmacy" },
  11: { bg: "#E9F1FB", cast: ["ti", "marko"], props: "office" },
  12: { bg: "#E9F1FB", cast: ["ti", "vesna"], props: "hotel" },
  13: { bg: "#E9F1FB", cast: ["ti", "vesna"], props: "amt" },
  14: { bg: "#E9F1FB", cast: ["ti", "jelena"], props: "office" },
  15: { bg: "#E9F1FB", cast: ["ti", "marko"], props: "cafe" },
  16: { bg: "#E9F1FB", cast: ["ti", "ana"], props: "parlament" },
  17: { bg: "#E9F1FB", cast: ["ti", "mila"], props: "museum" },
  18: { bg: "#E9F1FB", cast: ["ti", "marko"], props: "phone" },
  19: { bg: "#E9F1FB", cast: ["ti", "ana"], props: "news" },
  20: { bg: "#E9F1FB", cast: ["ti", "konzul"], props: "konsulat" },
  21: { bg: "#E9F1FB", cast: ["ti", "konzul"], props: "konsulat" },
  22: { bg: "#E9F1FB", cast: ["ti", "konzul"], props: "konsulat" },
  23: { bg: "#E9F1FB", cast: ["ti", "konzul"], props: "eskü" },
};
function sign(x, y, txt, bg = "#0C4076", col = "#fff") {
  const w = txt.length * 9 + 18;
  return `<rect x="${x - w / 2}" y="${y}" width="${w}" height="20" rx="5" fill="${bg}"/><text x="${x}" y="${y + 14.5}" font-size="12" font-weight="700" fill="${col}" text-anchor="middle" font-family="sans-serif" letter-spacing="1">${txt}</text>`;
}
const PROPS = {
  amt: () => `${sign(180, 8, "HIVATAL", "#3A4A5E")}<rect x="96" y="104" width="168" height="66" fill="#B7A48A"/><rect x="90" y="98" width="180" height="10" fill="#8B7355"/><rect x="150" y="70" width="44" height="30" fill="#fff" stroke="#9AA" /><path d="M156 78 h32 M156 85 h26 M156 92 h20" stroke="#9AA" stroke-width="2"/><text x="214" y="96" font-size="20">🖊️</text>`,
  parlament: () => `<rect width="360" height="122" fill="#DDEBF7"/><rect x="0" y="122" width="360" height="48" fill="#6FA7D6"/><path d="M0 132 h360 M0 146 h360" stroke="#fff" stroke-width="1.4" opacity=".5"/>
    <rect x="70" y="80" width="220" height="42" fill="#EFE6D2"/>${Array.from({ length: 14 }, (_, i) => `<rect x="${76 + i * 15.4}" y="88" width="5" height="24" fill="#C9B998"/>`).join("")}
    <path d="M150 80 v-16 h60 v16 z" fill="#EFE6D2"/><path d="M158 64 Q180 30 202 64 z" fill="#B23A35"/><rect x="178" y="22" width="4" height="16" fill="#B23A35"/>
    ${[78, 110, 250, 282].map(x => `<rect x="${x - 3}" y="64" width="6" height="16" fill="#EFE6D2"/><path d="M${x - 4} 64 l4 -12 l4 12 z" fill="#B23A35"/>`).join("")}<path d="M60 122 h240" stroke="#B7A887" stroke-width="3"/>`,
  museum: () => `${sign(180, 8, "MÚZEUM", "#5A4632")}${[70, 150, 230].map(x => `<rect x="${x}" y="40" width="60" height="62" fill="#fff" stroke="#C8A15A" stroke-width="5"/>`).join("")}<text x="100" y="84" font-size="26" text-anchor="middle">📜</text><text x="180" y="84" font-size="26" text-anchor="middle">🎹</text><text x="260" y="84" font-size="26" text-anchor="middle">🎻</text><rect x="0" y="130" width="360" height="40" fill="#D9C7A6"/>`,
  news: () => `<rect x="110" y="26" width="140" height="96" rx="6" fill="#fff" stroke="#BCC7D3" stroke-width="3"/><rect x="122" y="38" width="116" height="14" fill="#2C5674"/><text x="180" y="49" font-size="10" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">HÍREK</text><path d="M122 64 h116 M122 74 h100 M122 84 h110 M122 94 h80 M122 104 h96" stroke="#C7D0DA" stroke-width="3"/><rect x="0" y="134" width="360" height="36" fill="#CFD8E3"/>`,
  konsulat: () => `<rect width="360" height="170" fill="#EEF2F6"/><rect x="150" y="12" width="60" height="40" rx="4" fill="#fff" stroke="#C8A15A" stroke-width="3"/><path d="M162 22 h36 M162 30 h30 M162 38 h34" stroke="#C8A15A" stroke-width="2"/>
    <rect x="60" y="16" width="3" height="96" fill="#8A8A8A"/><rect x="63" y="18" width="34" height="8" fill="#CD2A3E"/><rect x="63" y="26" width="34" height="8" fill="#fff"/><rect x="63" y="34" width="34" height="8" fill="#436F4D"/>
    <rect x="296" y="16" width="3" height="96" fill="#8A8A8A"/><rect x="262" y="18" width="34" height="24" fill="#003399"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${279 + Math.cos(i * 0.785) * 8}" cy="${30 + Math.sin(i * 0.785) * 8}" r="1.4" fill="#FFCC00"/>`).join("")}
    <rect x="80" y="118" width="200" height="52" fill="#6B4A33"/><rect x="74" y="112" width="212" height="9" fill="#5a3b28"/><text x="180" y="110" font-size="18" text-anchor="middle">📄 🖊️</text>`,
  "eskü": () => `<rect width="360" height="170" fill="#F2EEE6"/>${[40, 300].map(x => `<rect x="${x}" y="14" width="3" height="104" fill="#8A8A8A"/><rect x="${x + 3}" y="16" width="38" height="9" fill="#CD2A3E"/><rect x="${x + 3}" y="25" width="38" height="9" fill="#fff"/><rect x="${x + 3}" y="34" width="38" height="9" fill="#436F4D"/>`).join("")}<rect x="140" y="20" width="80" height="52" rx="4" fill="#fff" stroke="#C8A15A" stroke-width="4"/><text x="180" y="56" font-size="26" text-anchor="middle">📜</text><rect x="90" y="122" width="180" height="48" fill="#7A5236"/><text x="180" y="118" font-size="18" text-anchor="middle">🎖️</text>`,
  board: () => `<rect x="70" y="18" width="220" height="92" rx="6" fill="#24443A" stroke="#8B6B4A" stroke-width="6"/><text x="180" y="62" font-size="30" fill="#fff" text-anchor="middle" font-family="sans-serif" font-weight="700">Á É Ő Ű</text><text x="180" y="94" font-size="16" fill="#cfe" text-anchor="middle" font-family="sans-serif">cs · gy · ny · sz · zs</text>`,
  bakery: () => `${sign(180, 10, "PÉKSÉG", "#B5523B")}<rect x="0" y="118" width="360" height="52" fill="#B98A5A"/><rect x="0" y="112" width="360" height="8" fill="#9C6F43"/>${[120, 150, 180, 210, 240].map((x, i) => `<ellipse cx="${x}" cy="108" rx="13" ry="7" fill="${i % 2 ? "#D9A15B" : "#C68642"}"/>`).join("")}<rect x="140" y="44" width="80" height="40" rx="4" fill="#fff" opacity=".6"/><text x="180" y="70" font-size="20" text-anchor="middle">🥐🥖🥨</text>`,
  party: () => `${["#E8505B", "#F9D56E", "#14B1AB", "#8E5BD0"].map((c, i) => `<ellipse cx="${120 + i * 40}" cy="${30 + (i % 2) * 10}" rx="11" ry="14" fill="${c}"/><path d="M${120 + i * 40} ${44 + (i % 2) * 10} q4 16 -2 30" stroke="#999" fill="none"/>`).join("")}<path d="M0 12 Q90 40 180 12 T360 12" stroke="#436F4D" stroke-width="2" fill="none"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${20 + i * 40} ${18 + Math.sin(i) * 6} l8 12 l8 -12 z" fill="${["#CD2A3E", "#fff", "#436F4D"][i % 3]}"/>`).join("")}<rect x="0" y="140" width="360" height="30" fill="#CDBDE6"/>`,
  kiosk: () => `<rect x="125" y="40" width="110" height="80" fill="#F5F5F5" stroke="#C6363C" stroke-width="3"/><rect x="118" y="30" width="124" height="16" fill="#C6363C"/><text x="180" y="42.5" font-size="11" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">KIOSK</text><rect x="135" y="56" width="90" height="36" fill="#CFE6F7"/><text x="180" y="82" font-size="20" text-anchor="middle">📰💧🍞</text><rect x="0" y="130" width="360" height="40" fill="#A9A9A9"/>`,
  cafe: () => `${sign(180, 10, "KÁVÉZÓ", "#6B4A33")}<rect x="120" y="40" width="120" height="58" rx="4" fill="#BFE0F5" stroke="#6B4A33" stroke-width="4"/><path d="M180 40 v58 M120 69 h120" stroke="#6B4A33" stroke-width="3"/><ellipse cx="180" cy="128" rx="60" ry="8" fill="#7A5236"/><rect x="176" y="128" width="8" height="42" fill="#5a3b28"/><text x="180" y="124" font-size="20" text-anchor="middle">☕ 🥛</text>`,
  market: () => `${sign(180, 6, "PIAC", "#2E7D32")}<path d="M90 34 h180 l12 22 h-204 z" fill="#C6363C"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${102 + i * 30} 34 h15 l3 22 h-21 z" fill="#fff"/>`).join("")}<rect x="96" y="56" width="168" height="60" fill="#C8A26B"/><rect x="90" y="112" width="180" height="12" fill="#8B6B4A"/><text x="180" y="104" font-size="24" text-anchor="middle">🍅🍎🥔🍇</text>`,
  street: () => `<rect x="20" y="30" width="60" height="110" fill="#F0B68A"/><rect x="280" y="40" width="70" height="100" fill="#A7C7E7"/>${[0, 1, 2].map(i => `<rect x="${32 + (i % 2) * 22}" y="${44 + Math.floor(i / 2) * 30}" width="14" height="18" fill="#fff"/>`).join("")}<rect x="0" y="140" width="360" height="30" fill="#8C8C8C"/><path d="M0 155 h360" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/><rect x="176" y="40" width="4" height="100" fill="#555"/>${sign(178, 30, "MEGÁLLÓ", "#0C4076")}<text x="300" y="130" font-size="30">🚌</text>`,
  kafana: () => `${sign(180, 8, "ÉTTEREM", "#7A2E1F")}<rect x="0" y="0" width="360" height="170" fill="url(#wood)" opacity=".35"/><ellipse cx="180" cy="120" rx="80" ry="12" fill="#fff"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${104 + i * 19}" y="110" width="9.5" height="20" fill="#C6363C" opacity=".8"/>`).join("")}<rect x="100" y="120" width="160" height="50" fill="#fff"/>${Array.from({ length: 16 }, (_, i) => `<rect x="${100 + (i % 8) * 20}" y="${120 + Math.floor(i / 8) * 20 + ((i % 2) * 0)}" width="10" height="10" fill="#C6363C" opacity=".85" transform="translate(${(Math.floor(i / 8) % 2) * 10} 0)"/>`).join("")}<text x="180" y="112" font-size="22" text-anchor="middle">🍖🥗🍷</text><text x="60" y="70" font-size="26">🎻</text>`,
  phone: () => `<rect x="0" y="0" width="180" height="170" fill="#F4F7FB"/><rect x="180" y="0" width="180" height="170" fill="#DDE9F7"/><path d="M180 0 v170" stroke="#fff" stroke-width="4" stroke-dasharray="8 6"/><text x="150" y="60" font-size="28">📱</text><text x="186" y="60" font-size="28">📱</text><text x="166" y="40" font-size="16">💬</text>`,
  home: () => `<rect x="140" y="20" width="80" height="60" fill="#BFE0F5" stroke="#fff" stroke-width="6"/><path d="M180 20 v60 M140 50 h80" stroke="#fff" stroke-width="4"/><rect x="110" y="110" width="140" height="34" rx="10" fill="#C6363C" opacity=".75"/><rect x="104" y="100" width="20" height="44" rx="8" fill="#A92F35"/><rect x="236" y="100" width="20" height="44" rx="8" fill="#A92F35"/><text x="262" y="100" font-size="26">🌿</text><text x="98" y="70" font-size="20">🖼️</text>`,
  pharmacy: () => `<rect x="160" y="10" width="40" height="40" rx="6" fill="#1f9d55"/><path d="M180 18 v24 M168 30 h24" stroke="#fff" stroke-width="7"/>${sign(180, 54, "PATIKA", "#1f9d55")}${[90, 110].map(y => `<rect x="100" y="${y}" width="160" height="4" fill="#9DB7A8"/>`).join("")}<text x="180" y="106" font-size="16" text-anchor="middle">💊🧴💊🧴💊🧴</text><rect x="0" y="130" width="360" height="40" fill="#fff"/>`,
  office: () => `<rect x="130" y="16" width="100" height="60" fill="#BFE0F5" stroke="#fff" stroke-width="5"/><rect x="100" y="112" width="160" height="10" fill="#7A5236"/><rect x="150" y="84" width="60" height="30" rx="3" fill="#333"/><rect x="154" y="88" width="52" height="22" fill="#7FB2F0"/><text x="234" y="110" font-size="22">🌿</text><text x="108" y="110" font-size="18">☕</text>`,
  hotel: () => `${sign(180, 8, "SZÁLLODA", "#1F3A63", "#F3D27A")}<rect x="96" y="108" width="168" height="62" fill="#7A5236"/><rect x="90" y="102" width="180" height="10" fill="#5a3b28"/><rect x="120" y="36" width="120" height="50" fill="#5a3b28" opacity=".25"/>${Array.from({ length: 8 }, (_, i) => `<text x="${130 + (i % 4) * 27}" y="${56 + Math.floor(i / 4) * 22}" font-size="13">🔑</text>`).join("")}<text x="236" y="100" font-size="20">🛎️</text>`,
};
function scene(modId, gender) {
  const sc = SCENE[modId] || SCENE[1];
  const ids = sc.cast.map(c => c === "ti" ? (gender === "f" ? "ti_f" : "ti_m") : c);
  const pos = ids.length === 1 ? [[250, 70]] : [[22, 66], [242, 66]];
  const people = ids.map((id, i) => `<svg x="${pos[i][0]}" y="${pos[i][1]}" width="100" height="104" viewBox="0 0 100 100">${avatarG(id, "happy")}</svg>`).join("");
  return `<svg class="scene" viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><pattern id="wood" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#8B5E3C"/><path d="M0 10 h40" stroke="#6B4A33"/></pattern></defs>
    <rect width="360" height="170" fill="${sc.bg}"/>${sceneEmojis((PROPS[sc.props] || (() => ""))())}${people}</svg>`;
}
function partnerOf(modId) { const sc = SCENE[modId] || SCENE[1]; return sc.cast.find(c => c !== "ti") || "ana"; }

// ---------- Einheitliche Linien-Symbole für die Bedienung (statt bunter Emojis) ----------
// 24er-Raster, 2 px Strich, runde Enden – Farbe kommt über currentColor aus dem CSS.
const ICONS = {
  book: '<path d="M12 6.5C10.3 5.2 8 4.5 5 4.5H3.5v14H5c3 0 5.3.7 7 2 1.7-1.3 4-2 7-2h1.5v-14H19c-3 0-5.3.7-7 2z"/><path d="M12 6.5v14"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  chat: '<path d="M4 5.5h16v10H10l-4.5 4v-4H4z"/><path d="M8 10.5h8"/>',
  trophy: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5v1.5A3 3 0 0 0 7.7 10.5M16.5 6h3v1.5a3 3 0 0 1-3.2 3M12 13.5V17M8.5 20h7l-1-3h-5z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  volume: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  slow: '<path d="M3 15.5C3 10.5 6.6 7.5 11 7.5s8 3 8 8z"/><path d="M19 13h1.5a2 2 0 0 0 0-4H19.5a2 2 0 0 0-1.6.8M6 15.5v3M15.5 15.5v3M7 15.5l2-4h4l2 4M3 15.5H1.8"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  pin: '<path d="M12 21s6.5-6 6.5-11a6.5 6.5 0 0 0-13 0c0 5 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 21h4"/>',
  addhome: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 8.5v6M9 11.5h6"/><path d="M10.5 18.5h3"/>',
  bulb: '<path d="M9 17.5h6M10 20.5h4M8.5 14.5a6 6 0 1 1 7 0c-.8.6-1 1.3-1 2v1h-5v-1c0-.7-.2-1.4-1-2z"/>',
  ear: '<path d="M7 9a5 5 0 0 1 10 0c0 3-2.5 4-3 6.5-.4 2.3-1.8 3.5-3.5 3.5A2.5 2.5 0 0 1 8 16.5"/><path d="M10 9.5a2 2 0 0 1 4 0c0 1.5-1.5 2-1.5 3"/>',
  flame: '<path d="M12 21a6 6 0 0 0 6-6c0-4-3-5.5-3.5-9.5C12 7 9.5 9.5 9.5 12 8 11.5 7.5 10 7.5 9 6.5 10.5 6 12.5 6 15a6 6 0 0 0 6 6z"/>',
  wifi: '<path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r=".6"/>',
  doc: '<path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4M9 12h6M9 15.5h6"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
  star: '<path d="M12 3.8l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
  next: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
function icoSvg(name, size = 22) {
  return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

// ---------- Einheitliche Wort-Bilder: Fluent Emoji (Flat) statt Geräte-Emojis ----------
function emojiKey(e) { return [...e].map(c => c.codePointAt(0).toString(16)).filter(x => x !== "fe0f").join("-"); }
function emojiSrc(e) {
  if (!e) return null;
  if (e === "🇭🇺") return "images/flag-hu.svg";
  if (e === "🇩🇪") return "images/flag-de.svg";
  const k = emojiKey(e);
  return typeof EMOJI_SET !== "undefined" && EMOJI_SET.has(k) ? "images/emoji/" + k + ".svg" : null;
}
function emojiHtml(e, cls = "emo") {
  const src = emojiSrc(e);
  return src ? `<img class="${cls}" src="${src}" alt="" draggable="false">` : `<span class="${cls} emo-txt">${e}</span>`;
}
// Emojis in SVG-Szenen (<text …>🥐🥖</text>) durch die einheitlichen Bilder ersetzen
function sceneEmojis(svgStr) {
  return svgStr.replace(/<text x="([\d.]+)" y="([\d.]+)" font-size="([\d.]+)"( text-anchor="middle")?>([^<]+)<\/text>/g, (all, x, y, fs, mid, txt) => {
    const parts = [...txt.matchAll(/\p{Extended_Pictographic}(?:️)?(?:‍\p{Extended_Pictographic}️?)*| /gu)].map(m => m[0]);
    if (!parts.length || parts.some(p => p !== " " && !emojiSrc(p))) return all;
    const s = +fs * 1.05, gap = +fs * 0.15, w = parts.reduce((n, p) => n + (p === " " ? s * 0.4 : s + gap), -gap);
    let cx = mid ? +x - w / 2 : +x;
    const top = +y - +fs * 0.92;
    return parts.map(p => { if (p === " ") { cx += s * 0.4; return ""; } const r = `<image href="${emojiSrc(p)}" x="${cx.toFixed(1)}" y="${top.toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}"/>`; cx += s + gap; return r; }).join("");
  });
}
