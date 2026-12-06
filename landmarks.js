/* Sehenswürdigkeiten Ungarns als verspielte Hintergrundbilder im Lernpfad (eigene Zeichnungen). */
"use strict";
const LANDMARKS = [
  { name: "Országház · Budapest", draw: lmParlament },
  { name: "Lánchíd · Budapest", draw: lmLanchid },
  { name: "Halászbástya · Budapest", draw: lmHalaszbastya },
  { name: "Balaton · Tihany", draw: lmTihany },
  { name: "Hősök tere · Budapest", draw: lmHosok },
  { name: "Bazilika · Esztergom", draw: lmEsztergom },
  { name: "Egri vár · Eger", draw: lmEger },
  { name: "Hollókő", draw: lmHolloko },
  { name: "Nagytemplom · Debrecen", draw: lmDebrecen },
  { name: "Fogadalmi templom · Szeged", draw: lmSzeged },
  { name: "Szőlőhegyek · Tokaj", draw: lmTokaj },
  { name: "Dzsámi · Pécs", draw: lmPecs },
  { name: "Mátyás-templom · Budapest", draw: lmMatyas },
];
const LMC = { gold: "#E9B730", copper: "#1F7A6B", stone: "#EBD9B0", stoneD: "#D2B57E", roof: "#D9573A", green: "#79B84A", greenD: "#4F9A3C", hill: "#9CCB6A", water: "#3D9BE6", waterD: "#2A7FCC", sky: "#7FC8F5" };
function lmCross(x, y, s = 1) {
  return `<g stroke="${LMC.gold}" stroke-width="${2.4 * s}" stroke-linecap="round"><path d="M${x} ${y} V${y + 20 * s}"/><path d="M${x - 3 * s} ${y + 4 * s} H${x + 3 * s}"/><path d="M${x - 6 * s} ${y + 8 * s} H${x + 6 * s}"/><path d="M${x - 4 * s} ${y + 16 * s} L${x + 4 * s} ${y + 13 * s}"/></g>`;
}
function lmDome(cx, by, r, col = LMC.copper) { return `<path d="M${cx - r} ${by} C${cx - r} ${by - r * 1.2} ${cx - r * .4} ${by - r * 1.6} ${cx} ${by - r * 1.75} C${cx + r * .4} ${by - r * 1.6} ${cx + r} ${by - r * 1.2} ${cx + r} ${by} Z" fill="${col}"/>`; }
function lmWin(x, y, w, h, col = "#8FB3D9") { return `<path d="M${x} ${y + h} v-${h - w / 2} a${w / 2} ${w / 2} 0 0 1 ${w} 0 v${h - w / 2} z" fill="${col}"/>`; }
function lmTree(x, y, s = 1, c = LMC.greenD) {
  return `<rect x="${x - 2.5 * s}" y="${y - 6 * s}" width="${5 * s}" height="${18 * s}" fill="#7A5A3A"/><circle cx="${x}" cy="${y - 20 * s}" r="${17 * s}" fill="${c}"/><path d="M${x - 17 * s} ${y - 20 * s} a${17 * s} ${17 * s} 0 0 0 ${34 * s} 0 z" fill="#000" opacity=".12"/><circle cx="${x - 6 * s}" cy="${y - 27 * s}" r="${6 * s}" fill="#fff" opacity=".18"/>`;
}
function lmBush(x, y, r = 12, c = LMC.green) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x + r * .9}" cy="${y + 3}" r="${r * .8}" fill="${c}"/><path d="M${x - r} ${y} a${r} ${r} 0 0 0 ${2 * r} 0z" fill="#000" opacity=".1"/>`; }
function lmHills(y = 300, c1 = LMC.hill, c2 = "#93C98C") {
  return `<path d="M0 ${y} Q90 ${y - 50} 180 ${y - 10} T360 ${y - 20} V380 H0 Z" fill="${c1}"/><path d="M0 ${y + 30} Q120 ${y} 240 ${y + 25} T360 ${y + 20} V380 H0 Z" fill="${c2}"/>`;
}
function lmSun(x = 300, y = 60) {
  const rays = Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<path d="M${(x + Math.cos(a) * 34).toFixed(1)} ${(y + Math.sin(a) * 34).toFixed(1)} L${(x + Math.cos(a) * 46).toFixed(1)} ${(y + Math.sin(a) * 46).toFixed(1)}"/>`; }).join("");
  return `<g stroke="#FFD34A" stroke-width="5" stroke-linecap="round">${rays}</g><circle cx="${x}" cy="${y}" r="26" fill="#FFCF3A"/><circle cx="${x - 7}" cy="${y - 7}" r="11" fill="#FFE07A" opacity=".7"/>`;
}
function lmCloud(x, y, s = 1) { return `<g fill="#FFF8EA"><ellipse cx="${x}" cy="${y}" rx="${34 * s}" ry="${12 * s}"/><circle cx="${x - 12 * s}" cy="${y - 8 * s}" r="${13 * s}"/><circle cx="${x + 9 * s}" cy="${y - 12 * s}" r="${16 * s}"/></g>`; }

function lmLat(x, y, s = 1) { return `<g stroke="${LMC.gold}" stroke-width="${2.4 * s}" stroke-linecap="round"><path d="M${x} ${y} V${y + 18 * s}"/><path d="M${x - 5 * s} ${y + 5 * s} H${x + 5 * s}"/></g>`; }
function lmWater(y = 300) { return `<path d="M-240 ${y} Q-150 ${y - 10} -60 ${y} T120 ${y} T300 ${y} T480 ${y} T660 ${y} V480 H-240 Z" fill="${LMC.water}"/><path d="M20 ${y + 28} q30-8 60 0 M200 ${y + 44} q30-8 60 0 M110 ${y + 60} q30-8 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>`; }
function lmSpire(x, by, w, h, col = LMC.roof) { return `<path d="M${x - w / 2} ${by} L${x} ${by - h} L${x + w / 2} ${by} Z" fill="${col}"/>`; }
function lmParlament() {
  const tw = [40, 70, 290, 320].map(x => `<rect x="${x - 5}" y="196" width="10" height="44" fill="#F1E7D0"/>${lmSpire(x, 196, 12, 26)}`).join("");
  const cols = Array.from({ length: 18 }, (_, i) => lmWin(36 + i * 16, 248, 8, 26, "#B9C9DC")).join("");
  return `${lmSun(300, 70)}
  <rect x="24" y="238" width="312" height="62" fill="#F1E7D0"/><rect x="24" y="232" width="312" height="8" fill="#D9C9A6"/>${cols}${tw}
  <rect x="140" y="180" width="80" height="60" fill="#F1E7D0"/>${lmWin(156, 196, 10, 30, "#B9C9DC")}${lmWin(175, 196, 10, 30, "#B9C9DC")}${lmWin(194, 196, 10, 30, "#B9C9DC")}
  <path d="M146 180 C146 130 214 130 214 180 Z" fill="${LMC.roof}"/><path d="M166 146 L180 92 L194 146 Z" fill="${LMC.roof}"/>${lmLat(180, 76, .9)}
  ${lmWater(300)}`;
}
function lmLanchid() {
  const pillar = x => `<rect x="${x - 22}" y="150" width="44" height="150" fill="${LMC.stone}"/><path d="M${x - 14} 300 V214 a14 14 0 0 1 28 0 V300 Z" fill="#9CB9D6"/><rect x="${x - 26}" y="144" width="52" height="10" fill="${LMC.stoneD}"/>`;
  return `${lmHills(250, "#8FBF7A", "#7FB06C")}<path d="M0 200 Q50 190 60 150 M100 150 Q180 260 260 150 M300 150 Q310 190 360 200" stroke="#3E5A4A" stroke-width="5" fill="none"/>
  <path d="M0 262 H360" stroke="#5E6E64" stroke-width="10"/>${pillar(80)}${pillar(280)}
  ${Array.from({ length: 9 }, (_, i) => { const x = 110 + i * 17.5, y = 150 + 110 * Math.sin(Math.PI * (i + 1) / 10) * .9; return `<path d="M${x} ${y} V258" stroke="#3E5A4A" stroke-width="2"/>`; }).join("")}
  ${lmWater(296)}`;
}
function lmHalaszbastya() {
  const tower = (x, s) => `<rect x="${x - 14 * s}" y="${250 - 50 * s}" width="${28 * s}" height="${50 * s}" fill="#F4EEE2"/>${lmWin(x - 5 * s, 250 - 38 * s, 10 * s, 22 * s, "#9FB6CF")}<path d="M${x - 18 * s} ${250 - 50 * s} L${x} ${250 - 92 * s} L${x + 18 * s} ${250 - 50 * s} Z" fill="#B65A3C"/>`;
  return `${lmSun(70, 70)}<rect x="0" y="250" width="360" height="50" fill="#EDE3CF"/>${Array.from({ length: 12 }, (_, i) => lmWin(10 + i * 30, 262, 16, 30, "#B8C9DA")).join("")}
  ${tower(60, .8)}${tower(140, 1.1)}${tower(230, 1.3)}${tower(310, .8)}
  <path d="M0 300 H360 V380 H0 Z" fill="#9FC57E"/>${lmBush(40, 312, 14)}${lmBush(300, 316, 16)}`;
}
function lmTihany() {
  return `${lmSun(300, 64)}<path d="M0 250 Q80 160 180 170 Q280 180 360 250 V300 H0 Z" fill="${LMC.hill}"/>${lmTree(60, 230)}${lmTree(300, 226, .9)}
  <rect x="130" y="150" width="100" height="40" fill="#F6EFDF"/><path d="M126 150 L180 128 L234 150 Z" fill="${LMC.roof}"/>
  ${[150, 210].map(x => `<rect x="${x - 10}" y="96" width="20" height="94" fill="#F6EFDF"/>${lmWin(x - 4, 112, 8, 16, "#9FB6CF")}<path d="M${x - 12} 96 C${x - 12} 80 ${x + 12} 80 ${x + 12} 96 Z" fill="${LMC.copper}"/>${lmSpire(x, 84, 8, 20, LMC.copper)}${lmLat(x, 52, .7)}`).join("")}
  ${lmWater(290)}<path d="M240 318 l18 -30 l4 30 z" fill="#fff"/><path d="M236 318 h30 l-4 6 h-22 z" fill="#C24E3A"/>`;
}
function lmHosok() {
  const col = Array.from({ length: 7 }, (_, i) => `<rect x="${30 + i * 14}" y="200" width="6" height="64" fill="#EAE2D2"/>`).join("") + Array.from({ length: 7 }, (_, i) => `<rect x="${236 + i * 14}" y="200" width="6" height="64" fill="#EAE2D2"/>`).join("");
  return `${lmSun(70, 64)}<path d="M24 196 Q72 176 126 196 V200 H24 Z M230 196 Q284 176 338 196 V200 H230 Z" fill="#DDD3C0"/><rect x="24" y="196" width="102" height="6" fill="#CFC4AE"/><rect x="230" y="196" width="108" height="6" fill="#CFC4AE"/>${col}
  <rect x="24" y="262" width="102" height="8" fill="#CFC4AE"/><rect x="230" y="262" width="108" height="8" fill="#CFC4AE"/>
  <rect x="172" y="90" width="16" height="180" fill="#EAE2D2"/><rect x="160" y="250" width="40" height="22" fill="#D2C7B0"/><path d="M180 90 l-16 -16 l16 -12 l16 12 z" fill="${LMC.gold}"/><path d="M164 70 l-14 -8 M196 70 l14 -8" stroke="${LMC.gold}" stroke-width="4" stroke-linecap="round"/>
  <path d="M0 270 H360 V380 H0 Z" fill="#D9D1C3"/><path d="M0 300 H360 M0 330 H360" stroke="#C9C0B0" stroke-width="2"/>`;
}
function lmEsztergom() {
  return `${lmSun(300, 60)}<path d="M0 270 Q120 200 220 214 Q300 224 360 260 V300 H0 Z" fill="${LMC.hill}"/>
  <rect x="100" y="150" width="160" height="70" fill="#F3EEE4"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${106 + i * 19}" y="160" width="7" height="56" fill="#E2D9C8"/>`).join("")}
  <rect x="146" y="112" width="68" height="40" fill="#F3EEE4"/>${Array.from({ length: 6 }, (_, i) => lmWin(150 + i * 11, 120, 6, 18, "#9FB6CF")).join("")}
  ${lmDome(180, 112, 40)}<rect x="174" y="34" width="12" height="12" fill="#F3EEE4"/>${lmDome(180, 36, 6)}${lmLat(180, 10, .7)}
  ${[112, 248].map(x => `<rect x="${x - 8}" y="120" width="16" height="32" fill="#F3EEE4"/>${lmDome(x, 120, 8)}`).join("")}
  ${lmWater(296)}`;
}
function lmEger() {
  return `${lmSun(80, 64)}<path d="M0 260 Q180 200 360 250 V300 H0 Z" fill="#8DBA6A"/>
  <path d="M30 250 V196 h20 v-10 h12 v10 h20 v-10 h12 v10 h20 v-10 h12 v10 h20 V250 Z" fill="${LMC.stoneD}"/>
  <path d="M170 248 V180 h16 v-10 h10 v10 h16 v-10 h10 v10 h16 V248 Z" fill="${LMC.stone}"/><path d="M190 248 v-26 a14 14 0 0 1 28 0 v26 z" fill="#7B6448"/>
  <rect x="290" y="96" width="14" height="152" fill="#F1ECE3"/><rect x="285" y="150" width="24" height="6" fill="#DDD3C0"/><path d="M290 96 L297 56 L304 96 Z" fill="#B65A3C"/><circle cx="297" cy="52" r="3" fill="${LMC.gold}"/>
  <path d="M0 300 H360 V380 H0 Z" fill="#9FC57E"/>${lmTree(120, 296)}${lmBush(250, 310, 15)}`;
}
function lmHolloko() {
  const house = (x, y, s) => `<rect x="${x}" y="${y}" width="${44 * s}" height="${28 * s}" fill="#FBF7EE"/><path d="M${x - 4 * s} ${y} L${x + 22 * s} ${y - 26 * s} L${x + 48 * s} ${y} Z" fill="#7A4E32"/><rect x="${x + 16 * s}" y="${y + 10 * s}" width="${12 * s}" height="${12 * s}" fill="#7FA6CC"/>`;
  return `${lmSun(300, 64)}${lmHills(240)}<path d="M150 236 h40 v-60 h-40 z" fill="#FBF7EE"/><path d="M146 176 L170 140 L194 176 Z" fill="#7A4E32"/><rect x="164" y="102" width="12" height="40" fill="#8B5E3C"/><path d="M160 104 L170 72 L180 104 Z" fill="#6B4A33"/>${lmLat(170, 56, .7)}
  ${house(30, 262, 1)}${house(250, 262, 1)}${house(100, 282, .8)}<path d="M0 300 H360 V380 H0 Z" fill="#B9D88C"/><path d="M150 380 Q170 330 180 300" stroke="#D9C7A0" stroke-width="16" fill="none"/>${lmTree(320, 300)}`;
}
function lmDebrecen() {
  return `${lmSun(80, 64)}<rect x="90" y="150" width="180" height="120" fill="#F2CF5B"/><rect x="146" y="200" width="68" height="70" fill="#E9C14A"/>
  ${[120, 240].map(x => `<rect x="${x - 26}" y="96" width="52" height="174" fill="#F2CF5B"/>${lmWin(x - 8, 120, 16, 34, "#F8F2DC")}${lmWin(x - 8, 180, 16, 34, "#F8F2DC")}<rect x="${x - 30}" y="90" width="60" height="8" fill="#DDB33E"/>`).join("")}
  ${[164, 180, 196].map(x => `<rect x="${x - 4}" y="210" width="8" height="60" fill="#FBF3D3"/>`).join("")}<path d="M140 200 L180 176 L220 200 Z" fill="#E1B640"/>
  <path d="M0 270 H360 V380 H0 Z" fill="#D9D1C3"/><path d="M0 300 H360 M0 335 H360" stroke="#C9C0B0" stroke-width="2"/>`;
}
function lmSzeged() {
  return `${lmSun(300, 64)}<rect x="110" y="170" width="140" height="100" fill="#B5503A"/><path d="M106 170 L180 132 L254 170 Z" fill="#9C3F2C"/>${lmWin(166, 196, 28, 50, "#F1D7A8")}
  ${[118, 242].map(x => `<rect x="${x - 18}" y="70" width="36" height="200" fill="#B5503A"/>${lmWin(x - 7, 96, 14, 30, "#F1D7A8")}${lmWin(x - 7, 150, 14, 30, "#F1D7A8")}<path d="M${x - 22} 70 L${x} 18 L${x + 22} 70 Z" fill="${LMC.copper}"/>${lmLat(x, 2, .6)}`).join("")}
  <path d="M0 270 H360 V380 H0 Z" fill="#D9D1C3"/>${lmBush(40, 288, 14)}${lmBush(320, 288, 14)}`;
}
function lmTokaj() {
  const rows = (y0, n) => Array.from({ length: n }, (_, i) => `<path d="M${20 + i * 24} ${y0 + i * 2} q12 -8 24 0" stroke="${LMC.greenD}" stroke-width="4" fill="none"/>`).join("");
  return `${lmSun(80, 64)}<path d="M0 230 Q140 120 260 170 Q320 196 360 190 V300 H0 Z" fill="#9CCB6A"/><path d="M0 260 Q180 190 360 236 V300 H0 Z" fill="#86BC58"/>
  ${[200, 220, 240, 262, 284].map((y, j) => rows(y, 14).replace(/M(\d+)/g, (m, x) => "M" + (+x + j * 6))).join("")}
  <rect x="260" y="196" width="40" height="30" fill="#FBF7EE"/><path d="M256 196 L280 176 L304 196 Z" fill="${LMC.roof}"/><rect x="274" y="208" width="12" height="18" fill="#7B5A3A"/>
  <path d="M0 300 H360 V380 H0 Z" fill="#7FB04E"/><text x="60" y="350" font-size="38">🍇</text><text x="270" y="356" font-size="32">🍷</text>`;
}
function lmPecs() {
  return `${lmSun(300, 64)}<rect x="110" y="180" width="140" height="90" fill="#F3E9D2"/>${lmWin(140, 210, 18, 36, "#8FB3D9")}${lmWin(171, 210, 18, 36, "#8FB3D9")}${lmWin(202, 210, 18, 36, "#8FB3D9")}
  <path d="M120 180 C120 110 240 110 240 180 Z" fill="${LMC.copper}"/><rect x="176" y="96" width="8" height="24" fill="${LMC.gold}"/>${lmLat(180, 74, .8)}
  <path d="M0 270 H360 V380 H0 Z" fill="#D9D1C3"/>${lmTree(50, 270)}${lmTree(320, 270, .9)}`;
}
function lmMatyas() {
  const tiles = Array.from({ length: 6 }, (_, i) => `<path d="M${130 + i * 17} 160 l8 -10 l8 10" stroke="#E9B730" stroke-width="2" fill="none"/>`).join("");
  return `${lmSun(80, 64)}<rect x="120" y="160" width="110" height="110" fill="#F4EEE2"/><path d="M116 160 L175 120 L234 160 Z" fill="#4E8F70"/>${tiles}${lmWin(165, 196, 22, 50, "#9FB6CF")}
  <rect x="240" y="80" width="40" height="190" fill="#F4EEE2"/>${lmWin(252, 110, 16, 34, "#9FB6CF")}${lmWin(252, 170, 16, 34, "#9FB6CF")}<path d="M236 80 L260 14 L284 80 Z" fill="#B65A3C"/>${lmLat(260, -2, .6)}
  <rect x="96" y="200" width="24" height="70" fill="#F4EEE2"/><path d="M94 200 L108 168 L122 200 Z" fill="#B65A3C"/>
  <path d="M0 270 H360 V380 H0 Z" fill="#D9D1C3"/><path d="M0 300 H360 M0 335 H360" stroke="#C9C0B0" stroke-width="2"/>`;
}

function landmarkSvg(i) {
  const lm = LANDMARKS[i % LANDMARKS.length];
  const clouds = [[60, 120, .9], [250, 40, .8], [150, 90, .6]].map(([x, y, sc]) => lmCloud(x + (i * 37) % 60, y, sc)).join("");
  return `<svg viewBox="0 0 360 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="lmsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FBEF5"/><stop offset="1" stop-color="#CDEBFB"/></linearGradient>
  <filter id="lmgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 0"/></filter></defs>
  <rect width="360" height="380" fill="url(#lmsky)"/>${clouds}${lm.draw()}
  <rect width="360" height="380" filter="url(#lmgrain)" opacity=".35"/></svg>`;
}

/* Gemalte Fassung (Gouache-Look) – wird einmalig zu JPEG-Bildern gerendert (tools/render-landmarks.sh). */
function landmarkPainted(i) {
  const lm = LANDMARKS[i % LANDMARKS.length];
  const clouds = [[60, 120, .9], [250, 40, .8], [150, 90, .6]].map(([x, y, sc]) => lmCloud(x + (i * 37) % 60, y, sc)).join("");
  return `<svg viewBox="0 0 360 380" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="psky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3FB4F2"/><stop offset=".55" stop-color="#7CCBF6"/><stop offset="1" stop-color="#D4EEFC"/></linearGradient>
    <radialGradient id="plight" cx=".25" cy=".15" r=".9"><stop offset="0" stop-color="#FFF6DA" stop-opacity=".45"/><stop offset=".6" stop-color="#FFF6DA" stop-opacity="0"/></radialGradient>
    <radialGradient id="pvig" cx=".5" cy=".45" r=".75"><stop offset=".65" stop-color="#1B2B4A" stop-opacity="0"/><stop offset="1" stop-color="#1B2B4A" stop-opacity=".22"/></radialGradient>
    <!-- leicht unruhige, handgemalte Kanten -->
    <filter id="pwob" x="-3%" y="-3%" width="106%" height="106%">
      <feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="${4 + i}" result="w"/>
      <feDisplacementMap in="SourceGraphic" in2="w" scale="3.2" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <!-- Pinselstruktur: helle und dunkle Schlieren -->
    <filter id="pbrushL" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".018 .07" numOctaves="3" seed="${11 + i}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 .98  0 0 0 0 .92  0 0 0 1.6 -.85"/></filter>
    <filter id="pbrushD" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02 .08" numOctaves="3" seed="${23 + i}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .15  0 0 0 1.5 -.9"/></filter>
    <!-- Papierkorn -->
    <filter id="pgrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" seed="${31 + i}" stitchTiles="stitch"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .4  0 0 0 0 .33  0 0 0 0 .25  0 0 0 .9 -.25"/></filter>
  </defs>
  <g filter="url(#pwob)">
    <rect x="-10" y="-10" width="380" height="400" fill="url(#psky)"/>${clouds}${lm.draw()}
  </g>
  <rect width="360" height="380" filter="url(#pbrushL)" opacity=".55"/>
  <rect width="360" height="380" filter="url(#pbrushD)" opacity=".35" style="mix-blend-mode:multiply"/>
  <rect width="360" height="380" fill="url(#plight)"/>
  <rect width="360" height="380" filter="url(#pgrain)" opacity=".5" style="mix-blend-mode:multiply"/>
  <rect width="360" height="380" fill="url(#pvig)"/>
</svg>`;
}
