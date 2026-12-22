// Des enfants dessinés en SVG, dans le style « peluche » de Mahana (dessin.js), de face et de dos :
// chaque partie du corps peut être entourée ou touchée. L'enfant change d'une question à l'autre.
import { brush, mix, eyes, mouth } from '../dessin.js';

// Filles et garçons, couleurs de peau et coiffures variées
export const CHARACTERS = [
  { skin: '#f7cba9', skinD: '#e9ad87', hair: '#4a3226', style: 'short', shirt: '#2bb3a3', bottom: 'shorts', bottomC: '#3f5bb5', bottomD: '#334a96' },
  { skin: '#d9a27a', skinD: '#c4875d', hair: '#2b1d17', style: 'puffs', shirt: '#ef7a85', bottom: 'skirt', bottomC: '#7e57c2' },
  { skin: '#8d5a3b', skinD: '#764a2f', hair: '#1e1512', style: 'crop', shirt: '#e85d5d', bottom: 'shorts', bottomC: '#4a6fa5', bottomD: '#3d5c8a' },
  { skin: '#fbd8bf', skinD: '#efb995', hair: '#d9a441', style: 'long', shirt: '#9c6ade', bottom: 'shorts', bottomC: '#2bb3a3', bottomD: '#1f968a' },
  { skin: '#eec39a', skinD: '#dba77b', hair: '#1e1a1a', style: 'straight', shirt: '#3f8fe0', bottom: 'shorts', bottomC: '#6d6d6d', bottomD: '#585858' },
  { skin: '#6e4128', skinD: '#5a3420', hair: '#1a1210', style: 'pigtails', shirt: '#4caf50', bottom: 'skirt', bottomC: '#3f5bb5' },
  { skin: '#f2c4a0', skinD: '#e2a57c', hair: '#8a4b2a', style: 'long', shirt: '#5c6bc0', bottom: 'shorts', bottomC: '#8d6e63', bottomD: '#76594f' },
  { skin: '#c68863', skinD: '#ad714e', hair: '#2b1d17', style: 'crop', clip: true, shirt: '#f06292', bottom: 'jeans', bottomC: '#4a6fa5', bottomD: '#3d5c8a' },
];

let current = CHARACTERS[0], last = 0;
// Choisit un autre enfant (jamais deux fois le même de suite)
export function nextCharacter() {
  // Un seul tirage : le reste de la question ne dépend pas de l'enfant d'avant (js/shell.js, roundOf)
  last = (last + 1 + Math.floor(Math.random() * (CHARACTERS.length - 1))) % CHARACTERS.length;
  current = CHARACTERS[last];
  return current;
}

// Un dessin est une liste de morceaux : { part, side, idx, at (transform), draw(k), hit (zone de toucher [x, y, r]) }
const both = (fn) => ['l', 'r'].flatMap(fn);
const flip = (side) => (side === 'l' ? '' : 'translate(240 0) scale(-1 1) ');

// Membre arrondi, d'un rayon r1 à un rayon r2
function limb(x1, y1, x2, y2, r1, r2 = r1) {
  const d = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / d, ny = (x1 - x2) / d;
  const P = (x, y, r) => `${(x + nx * r).toFixed(1)} ${(y + ny * r).toFixed(1)}`;
  return `M${P(x1, y1, r1)} L${P(x2, y2, r2)} A${r2} ${r2} 0 0 1 ${P(x2, y2, -r2)} L${P(x1, y1, -r1)} A${r1} ${r1} 0 0 1 ${P(x1, y1, r1)}Z`;
}
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const nail = (C, k, x, y, rx, ry, a = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})" fill="${mix(mix(C.skin, '#ffe3e6', 0.6), '#ffffff', k.pale)}"/>`;

// La main, vue du dessus : poignet en 0 0, doigts vers le bas, pouce à droite
const FINGERS = [[15, 20, 38, 42, 8.5, 7], [14, 40, 23, 74, 7.5, 6.5], [4, 42, 5, 82, 7.8, 6.8], [-7, 41, -13, 76, 7.4, 6.4], [-16, 35, -30, 61, 6.6, 5.6]];
const hand = (C, side, at) => [
  ...FINGERS.map(([x1, y1, x2, y2, r1, r2], idx) => ({
    part: 'finger', side, idx, at, hit: [x2, y2, 11],
    draw: (k) => path(limb(x1, y1, x2, y2, r1, r2), k(C.skin)) + nail(C, k, x2, y2, r2 * 0.58, r2 * 0.72, (Math.atan2(x1 - x2, y2 - y1) * 180) / Math.PI),
  })).reverse(), // l'index passe devant le majeur : son contour reste entier
  { part: 'hand', side, at, draw: (k) => path('M-10 -4 C-12 8 -23 14 -23 30 C-23 46 -12 50 2 50 C16 50 23 44 23 30 C23 14 12 8 10 -4Z', k(C.skin)) },
];

// Le pied, vu du dessus : cheville en 0 0, gros orteil à droite
const TOES = [[19, 45, 11], [3, 49, 8.2], [-10.5, 48, 7.4], [-21.5, 44, 6.6], [-30.5, 38, 5.8]];
const foot = (C, side, at) => [
  { part: 'foot', side, at, draw: (k) => path('M-14 -8 C-14 12 -35 18 -35 36 C-34 50 28 56 30 38 C31 20 14 12 14 -8Z', k(C.skin)) },
  ...TOES.map(([x, y, r], idx) => ({
    part: 'toe', side, idx, at, hit: [x, y + 3, r + 2],
    draw: (k) => path(limb(x, y - r * 0.4, x, y + r * 0.3, r), k(C.skin)) + nail(C, k, x, y + r * 0.45, r * 0.55, r * 0.48),
  })).reverse(),
];

// ---------- La tête, dans le même cadre 200 × 200 que Mahana ----------
const HEAD = 'M100 34 C146 34 172 62 178 100 C184 146 146 171 100 171 C54 171 16 146 22 100 C28 62 54 34 100 34 Z';
const CAP = 'M18 106 C8 46 54 20 100 20 C146 20 192 46 182 106 C174 82 146 64 100 64 C54 64 26 82 18 106Z';
const FRINGE = {
  short: 'M18 108 C4 44 54 14 104 16 C158 18 194 52 182 108 C178 92 168 78 152 70 C146 66 142 62 138 56 C118 76 78 84 46 78 C32 84 24 94 18 108Z',
  long: 'M14 114 C2 44 56 16 100 16 C146 16 198 44 186 114 C180 90 160 70 130 52 C110 74 66 82 38 82 C26 90 18 102 14 114Z',
  straight: 'M12 120 C0 44 56 14 100 14 C144 14 200 44 188 120 C186 127 175 127 173 118 C171 98 168 86 162 78 C120 70 80 70 38 78 C32 86 29 98 27 118 C25 127 14 127 12 120Z',
};
const CURLS = [[24, 92], [176, 92], [34, 70], [166, 70], [50, 52], [150, 52], [70, 40], [130, 40], [90, 48], [112, 48], [58, 28], [142, 28], [84, 20], [116, 20]];
const mirror = (dots, k, c) => dots.map(([x, y, r]) => dot(x, y, r, k(c)) + dot(200 - x, y, r, k(c))).join('');

function hairBehind(C, k) {
  if (C.style === 'long') return path('M10 100 C4 30 60 12 100 12 C140 12 196 30 190 100 C194 146 202 184 194 216 C160 232 40 232 6 216 C-2 184 6 146 10 100Z', k(C.hair));
  if (C.style === 'puffs') return mirror([[32, 34, 33]], k, C.hair);
  return '';
}

function hair(C, k, back) {
  const curly = C.style === 'crop';
  return path(back ? 'M14 104 C6 40 56 16 100 16 C144 16 194 40 186 104 C184 146 146 172 100 172 C54 172 16 146 14 104Z' : FRINGE[C.style] || CAP, k(C.hair))
    + (curly ? CURLS.map(([x, y]) => dot(x, y, 16, k(C.hair))).join('') : `<path d="M44 58 Q62 36 92 32" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity="${k.pale ? 0.5 : 0.25}"/>`)
    + (C.style === 'short' ? path('M94 20 C96 2 118 -6 128 4 C116 4 110 10 110 20Z', k(C.hair)) : '')
    + (C.style === 'puffs' ? mirror([[50, 50, 7]], k, '#ffd166') : '')
    + (C.style === 'pigtails' ? mirror([[14, 128, 15], [10, 150, 14], [8, 171, 13], [8, 204, 10]], k, C.hair) + mirror([[8, 189, 8]], k, '#ff8fab') : '')
    + (C.clip ? [0, 72, 144, 216, 288].map((r) => `<g transform="rotate(${r} 152 48)">${dot(152, 38, 8, k('#ffb3c7'))}</g>`).join('') + dot(152, 48, 5.5, k('#ffc107')) : '');
}

const face = (C, k) => `${path(HEAD, k(C.skin))}<g opacity="${k.pale ? 0.35 : 1}">
  <g fill="#ff6f7f" opacity=".38"><ellipse cx="46" cy="128" rx="14" ry="9"/><ellipse cx="154" cy="128" rx="14" ry="9"/></g>
  <ellipse cx="100" cy="118" rx="7" ry="5" fill="${C.skinD}"/>${eyes('happy', { y: 104 })}${mouth('cheer', 130, 11)}</g>`;

// ---------- L'enfant entier, dans un cadre de 240 × 360 ----------
const HEAD_AT = 'translate(54 8) scale(.66)';

function kid(C, back = false) {
  const jeans = C.bottom === 'jeans', legC = jeans ? C.bottomC : C.skin;
  const behind = { part: 'hair', at: HEAD_AT, draw: (k) => hairBehind(C, k) };
  return [
    { draw: () => '<ellipse cx="120" cy="354" rx="66" ry="7" fill="#3b5a2a" opacity=".14"/>' },
    ...(back ? [] : [behind]),
    ...both((side) => [
      ...foot(C, side, `${flip(side)}translate(98 322) scale(.54)`),
      { part: 'leg', side, at: flip(side), draw: (k) => path(limb(100, 240, 98, 316, 16, jeans ? 14 : 11), k(legC)) },
    ]),
    { draw: (k) => path(C.bottom === 'skirt' ? 'M78 214 H162 L176 258 Q120 274 64 258Z'
      : 'M76 214 H164 C166 230 168 242 168 250 Q168 257 161 257 H131 Q126 257 125 252 L120 242 L115 252 Q114 257 109 257 H79 Q72 257 72 250 C72 242 74 230 76 214Z', k(C.bottomC)) },
    ...both((side) => [
      ...hand(C, side, `${flip(side)}translate(47 211) rotate(32) scale(.46)`),
      { part: 'arm', side, at: flip(side), draw: (k) => path(limb(85, 156, 48, 212, 12, 8.5), k(C.skin)) },
      { at: flip(side), draw: (k) => path(limb(88, 153, 73, 177, 15, 16), k(C.shirt)) },
    ]),
    { part: 'neck', draw: (k) => path('M107 108 H133 V132 Q136 138 146 139 Q120 168 94 139 Q104 138 107 132Z', k(C.skinD)) },
    { part: back ? 'back' : null, draw: (k) => path(`M97 137 Q120 ${back ? 143 : 160} 143 137 C160 138 168 148 167 164 L169 218 Q169 230 157 230 H83 Q71 230 71 218 L73 164 C72 148 80 138 97 137Z`, k(C.shirt))
      + (back ? '' : path('M146 172 q11 -12 5 -21 q-11 6 -5 21z', k('#c8f07a'))) },
    ...(back ? [behind] : [{ part: 'stomach', draw: (k) => `<ellipse cx="120" cy="198" rx="33" ry="25" fill="${k(C.shirt)}"/>` }]),
    { part: 'head', at: HEAD_AT, draw: (k) => mirror([[20, 112, 15]], k, C.skinD) + (back ? '' : face(C, k)) + hair(C, k, back) },
  ];
}

// Gros plans : une main levée ou un pied, avec un bout de manche ou de pantalon
const oneHand = (C, side = 'l', at = '') => [
  { at, draw: (k) => path(limb(0, 0, 0, -30, 11, 13), k(C.skin)) + path('M-19 -22 Q0 -16 19 -22 L24 -56 Q0 -66 -24 -56Z', k(C.shirt)) },
  ...hand(C, side, at),
];
const oneFoot = (C, side = 'l', at = '') => [
  ...foot(C, side, at),
  { at, draw: (k) => path(limb(0, -8, 0, -26, 14.5, 15), k(C.skin)) + path('M-21 -22 Q0 -15 21 -22 L25 -50 Q0 -60 -25 -50Z', k(C.bottomC)) },
];
const pair = (one, dx) => (C) => [...one(C, 'l', `translate(${-dx} 0)`), ...one(C, 'r', `translate(${dx} 0) scale(-1 1)`)];
const hands = pair(oneHand, 52), feet = pair(oneFoot, 44);

// Les morceaux entourés gardent leurs couleurs ; pale éclaircit tout le reste
function render(items, hi, { pale = 0, touch = false } = {}) {
  const k = brush(), dim = brush(pale);
  const on = (it) => hi.some((h) => h.part === it.part && (h.side == null || h.side === it.side) && (h.idx == null || h.idx === it.idx));
  const body = items.map((it, i) => {
    const lit = on(it) || (it.part === 'hair' && hi.some((h) => h.part === 'head'));
    const g = (x, attrs = '') => `<g ${x.at ? `transform="${x.at}"` : ''} ${attrs}>${x.draw(lit ? k : dim)}${touch && x.hit ? `<circle cx="${x.hit[0]}" cy="${x.hit[1]}" r="${x.hit[2]}" fill="transparent"/>` : ''}</g>`;
    // Le contour passe derrière tous les morceaux entourés qui se suivent (la paume et ses doigts)
    const run = on(it) && !(i && on(items[i - 1])) ? items.slice(i, [...items, {}].findIndex((x, j) => j > i && !on(x))) : [];
    const data = touch && it.part && it.part !== 'hair' ? `data-part="${it.part}"${it.side ? ` data-side="${it.side}"` : ''}` : '';
    return (run.length ? `<g class="halo">${run.map((x) => g({ ...x, hit: null })).join('')}</g>` : '') + g(it, `${data}${on(it) ? ' class="hi"' : ''}`);
  }).join('');
  return k.defs() + dim.defs() + body;
}

// Images de chaque mot : cadrage, dessin, parties entourées, et bord fondu (haut / bas) quand le corps est coupé
const L = 'l';
const back = (C) => kid(C, true);
const VIEWS = {
  head: { v: [40, 0, 160, 166], of: kid, hi: [{ part: 'head' }], fade: 'b' },
  neck: { v: [40, 76, 160, 104], of: kid, hi: [{ part: 'neck' }], fade: 'tb' },
  stomach: { v: [10, 112, 220, 154], of: kid, hi: [{ part: 'stomach' }], fade: 'tb' },
  back: { v: [8, 56, 224, 206], of: back, hi: [{ part: 'back' }], fade: 'b' },
  arm: { v: [4, 100, 232, 158], of: kid, hi: [{ part: 'arm', side: L }], fade: 'tb' },
  arms: { v: [4, 100, 232, 158], of: kid, hi: [{ part: 'arm' }], fade: 'tb' },
  leg: { v: [63, 204, 114, 160], of: kid, hi: [{ part: 'leg', side: L }], fade: 't' },
  legs: { v: [63, 204, 114, 160], of: kid, hi: [{ part: 'leg' }], fade: 't' },
  hand: { v: [-50, -66, 106, 164], of: oneHand, hi: [{ part: 'hand' }, { part: 'finger' }], up: true },
  hands: { v: [-98, -66, 196, 164], of: hands, hi: [{ part: 'hand' }, { part: 'finger' }], up: true },
  finger: { v: [-50, -66, 106, 164], of: oneHand, hi: [{ part: 'finger', idx: 1 }], up: true },
  fingers: { v: [-50, -66, 106, 164], of: oneHand, hi: [{ part: 'finger' }], up: true },
  foot: { v: [-46, -62, 86, 130], of: oneFoot, hi: [{ part: 'foot' }, { part: 'toe' }] },
  feet: { v: [-90, -62, 180, 130], of: feet, hi: [{ part: 'foot' }, { part: 'toe' }] },
  toe: { v: [-46, -62, 86, 130], of: oneFoot, hi: [{ part: 'toe', idx: 0 }] },
  toes: { v: [-46, -62, 86, 130], of: oneFoot, hi: [{ part: 'toe' }] },
};

let uid = 0;
// Image d'un mot (« hand », « hands »…) avec l'enfant du moment
export function bodyPic(key, C = current) {
  const { v: [x, y, w, h], of, hi, fade = '', up } = VIEWS[key];
  const id = `kid-${uid++}`, stop = (at, o) => `<stop offset="${at}" stop-color="#fff" stop-opacity="${o}"/>`;
  return `<svg class="kid" viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">
    <linearGradient id="${id}g" x2="0" y2="1">${stop(0, fade.includes('t') ? 0 : 1)}${stop(0.2, 1)}${stop(0.8, 1)}${stop(1, fade.includes('b') ? 0 : 1)}</linearGradient>
    <mask id="${id}" maskUnits="userSpaceOnUse" x="${x}" y="${y}" width="${w}" height="${h}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}g)"/></mask>
    <g mask="url(#${id})"><g ${up ? `transform="rotate(180 0 ${y + h / 2})"` : ''}>${render(of(C), hi, { pale: 0.6 })}</g></g></svg>`;
}

// Grand dessin à toucher : l'enfant de face (le dos est travaillé dans les autres jeux, avec son image)
export function bodyBoard(hi = [], C = current) {
  return `<svg class="kid kid--board" viewBox="2 2 236 362">${render(kid(C), hi, { touch: true })}</svg>`;
}
