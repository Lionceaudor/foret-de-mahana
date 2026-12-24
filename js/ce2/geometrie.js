// Le Chantier des Castors (CE2) : points et polygones, angles, figures.
// D'après le programme de mathématiques du cycle 2 (2024). Le périmètre est dans la Rivière des Mesures.
// Les figures sont tirées au hasard et tournées dans tous les sens. Deux réponses ne sont jamais justes : un carré
// est aussi un rectangle et un losange, alors on demande « le nom le plus précis ». Moteur : cp/game.js.
import { pick, rand, shuffle } from '../cp/pics.js';
import { choix, parmi } from './mesures.js';

export const CHAPTERS = [
  { id: 'polygones', emoji: '📍', title: 'Points et polygones', subtitle: 'Segment, côté, sommet…' },
  { id: 'angles', emoji: '📐', title: 'Les angles', subtitle: 'Aigu, droit ou obtus' },
  { id: 'figures', emoji: '🔷', title: 'Les figures', subtitle: 'Carré, rectangle, losange, cercle…' },
];

// ---------- Outils de dessin ----------

const RAD = Math.PI / 180;
const polaire = (r, deg, [x, y] = [0, 0]) => [x + r * Math.cos(deg * RAD), y + r * Math.sin(deg * RAD)];
const n1 = (n) => Math.round(n * 10) / 10;
const xy = (p) => p.map(n1).join(' ');
const chemin = (pts, ferme = true) => `M${pts.map(xy).join('L')}${ferme ? 'Z' : ''}`;
const milieu = ([a, b], [c, d]) => [(a + c) / 2, (b + d) / 2];
const ligne = (d, cls = '') => `<path class="geo-trait ${cls}" d="${d}"/>`;
const point = (p, r = 7) => `<circle class="geo-point" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}"/>`;
const texte = (p, t) => `<text x="${n1(p[0])}" y="${n1(p[1])}">${t}</text>`;
const dessin = (w, h, corps) => `<svg class="geo" viewBox="0 0 ${w} ${h}" width="${w}">${corps}</svg>`;
// Une partie du dessin que l'enfant peut toucher ; zone : la forme invisible, plus large que le trait
const partie = (id, nom, corps) => `<g data-part="${id}" role="button" tabindex="0" aria-label="${nom}">${corps}</g>`;
const zone = (d) => `<path class="geo-zone" d="${d}"/>`;
const touche = (p) => `<circle class="geo-zone-point" cx="${n1(p[0])}" cy="${n1(p[1])}" r="20"/>${point(p)}`;

// Tourne la figure, puis l'agrandit pour remplir le cadre
function cadrer(pts, W = 300, H = 200, marge = 26, tour = rand(0, 359)) {
  const t = pts.map(([x, y]) => [x * Math.cos(tour * RAD) - y * Math.sin(tour * RAD), x * Math.sin(tour * RAD) + y * Math.cos(tour * RAD)]);
  const [X, Y] = [0, 1].map((i) => t.map((p) => p[i]));
  const [x0, x1, y0, y1] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)];
  const k = Math.min((W - 2 * marge) / (x1 - x0), (H - 2 * marge) / (y1 - y0));
  return t.map(([x, y]) => [W / 2 + (x - (x0 + x1) / 2) * k, H / 2 + (y - (y0 + y1) / 2) * k]);
}

// L'angle au sommet i, en degrés
export function angleEn(pts, i) {
  const n = pts.length, s = pts[i], [a, b] = [pts[(i + n - 1) % n], pts[(i + 1) % n]].map((p) => Math.atan2(p[1] - s[1], p[0] - s[0]) / RAD);
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
}
const droit = (a) => Math.abs(a - 90) < 1;
const net = (a) => droit(a) || Math.abs(a - 90) > 14; // ni droit ni presque droit : on ne pose pas de question douteuse
// Le petit carré qui code un angle droit
const codeDroit = (pts, i, cls = '') => {
  const n = pts.length, s = pts[i], cote = (p) => { const l = Math.hypot(p[0] - s[0], p[1] - s[1]); return [(p[0] - s[0]) / l * 15, (p[1] - s[1]) / l * 15]; };
  const a = cote(pts[(i + n - 1) % n]), b = cote(pts[(i + 1) % n]);
  return ligne(`M${xy([s[0] + a[0], s[1] + a[1]])}L${xy([s[0] + a[0] + b[0], s[1] + a[1] + b[1]])}L${xy([s[0] + b[0], s[1] + b[1]])}`, `geo-code ${cls}`);
};
const codesDroits = (pts, cls) => pts.map((_, i) => (droit(angleEn(pts, i)) ? codeDroit(pts, i, cls) : '')).join('');
// n petits traits au milieu d'un côté : les côtés qui en ont autant sont égaux
const codeEgal = (a, b, n, cls = '') => {
  const m = milieu(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  return Array.from({ length: n }, (_, i) => { const d = (i - (n - 1) / 2) * 7, c = [m[0] + u[0] * d, m[1] + u[1] * d];
    return ligne(`M${xy([c[0] - u[1] * 9, c[1] + u[0] * 9])}L${xy([c[0] + u[1] * 9, c[1] - u[0] * 9])}`, `geo-code ${cls}`); }).join('');
};

// ---------- Les figures ----------

// n sommets sur un ovale, à des distances inégales
const irregulier = (n) => Array.from({ length: n }, (_, i) => polaire(1, (i * 360 + rand(-70, 70)) / n)).map(([x, y]) => [x * 1.3, y]);
const FIGURES = {
  'carré': () => [[0, 0], [1, 0], [1, 1], [0, 1]],
  rectangle: () => { const h = rand(40, 65) / 100; return [[0, 0], [1, 0], [1, h], [0, h]]; },
  losange: () => { const h = rand(45, 65) / 100; return [[-1, 0], [0, -h], [1, 0], [0, h]]; },
  triangle: () => irregulier(3),
  'triangle rectangle': () => [[0, 0], [1, 0], [0, rand(55, 100) / 100]],
  'quadrilatère': () => irregulier(4),
  pentagone: () => irregulier(5),
  hexagone: () => irregulier(6),
};
// Un modèle dont tous les angles sont nets, et les autres que droits si la figure n'en a pas
function figure(nom) {
  for (;;) {
    const f = FIGURES[nom]();
    const a = f.map((_, i) => angleEn(f, i));
    if (a.every(net) && (!/^(triangle|quadrilatère)$/.test(nom) || !a.some(droit)) && Math.min(...a) > 25 && Math.max(...a) < 165) return f;
  }
}
const uneOption = (key, corps, correct) => ({ key, correct, html: `<span class="opt-pic"><svg class="geo-mini" viewBox="0 0 120 90" role="img" aria-label="Figure">${corps}</svg></span>` });
const petite = (f) => cadrer(f, 120, 90, 9);

// ---------- Points et polygones ----------

const TRAITS = {
  point: ['le point', 'Un <b>point</b> montre juste un endroit. On le dessine avec une petite croix.'],
  droite: ['la droite', 'Une <b>droite</b> ne s\'arrête jamais : elle traverse toute la feuille.'],
  segment: ['le segment', 'Un <b>segment</b> s\'arrête des deux côtés : il a deux bouts.'],
};
function dessinTrait(nom, y) {
  const bout = (p, a) => ligne(`M${xy(polaire(9, a + 90, p))}L${xy(polaire(9, a - 90, p))}`);
  if (nom === 'point') { const p = [rand(60, 240), y]; return [zone(`M${xy([p[0] - 12, y])}h24`), ligne([-9, 9].map((d) => chemin([[p[0] - 9, y - d], [p[0] + 9, y + d]], false)).join(''))]; }
  const pente = rand(-10, 10), a = nom === 'droite' ? [0, y - pente] : [rand(35, 70), y - pente], b = nom === 'droite' ? [300, y + pente] : [rand(200, 265), y + pente];
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]) / RAD, d = chemin([a, b], false);
  return [zone(d), ligne(d) + (nom === 'segment' ? bout(a, angle) + bout(b, angle) : '')];
}
function traits() {
  const nom = pick(Object.keys(TRAITS));
  return {
    say: '', touch: true, answer: nom,
    goal: `Touche ${TRAITS[nom][0]}.`,
    stage: dessin(300, 200, shuffle(Object.keys(TRAITS)).map((t, i) => partie(t, `dessin ${i + 1}`, dessinTrait(t, 38 + i * 62).join(''))).join('')),
    good: { html: TRAITS[nom][1] },
    hint: (t) => ({ html: `Ça, c'est ${TRAITS[t][0]}. ${TRAITS[t][1]}` }),
  };
}
function leMilieu() {
  // peu penché : le segment reste long, et les points assez écartés pour le doigt
  const [a, b] = cadrer([[0, 0], [1, 0]], 300, 200, 34, rand(-25, 25)), sur = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const places = [[rand(20, 30) / 100, 0], [0.5, 1], [rand(70, 80) / 100, 0]];
  const lettres = shuffle(['C', 'D', 'E', 'M']);
  const bon = lettres[1];
  return {
    say: '', touch: true, answer: bon,
    goal: 'Touche le milieu du segment.',
    stage: dessin(300, 200, ligne(chemin([a, b], false)) + [a, b].map((p) => point(p, 5)).join('')
      + places.map(([t], i) => partie(lettres[i], `point ${lettres[i]}`, touche(sur(t)) + texte([sur(t)[0], sur(t)[1] - 16], lettres[i]))).join('')
      + `<g class="geo-fin">${codeEgal(a, sur(0.5), 2)}${codeEgal(sur(0.5), b, 2)}</g>`),
    good: { html: `Le point ${bon} est le <b>milieu</b> : il est à la même distance des deux bouts.` },
    hint: (l) => ({ html: `Le point ${l} est plus près d'un bout que de l'autre. Le <b>milieu</b> est à la même distance des deux bouts.` }),
  };
}

// Des formes qui ne sont pas des polygones : [dessin, pourquoi]
const PAS_POLYGONES = {
  rond: [() => `<ellipse class="geo-trait geo-plein" cx="60" cy="45" rx="${rand(32, 48)}" ry="${rand(26, 36)}"/>`, 'elle est toute ronde, sans côté droit'],
  courbe: [() => { const [a, b, c, d] = petite(FIGURES.rectangle()); return ligne(`M${xy(a)}L${xy(b)}L${xy(c)}Q${xy([60, 45])} ${xy(d)}Z`, 'geo-plein'); }, 'elle a un bord arrondi'],
  ouverte: [() => ligne(chemin(petite(figure(pick(['quadrilatère', 'pentagone', 'hexagone']))), false)), 'elle n\'est pas fermée'],
};
const POLYGONES = ['triangle', 'quadrilatère', 'pentagone', 'hexagone'];
const plein = (nom) => ligne(chemin(petite(figure(nom))), 'geo-plein');
function polygone() {
  const envers = Math.random() < 0.4, non = Object.keys(PAS_POLYGONES);
  const seul = envers ? pick(non) : pick(POLYGONES), autres = envers ? shuffle(POLYGONES).slice(0, 3) : non;
  return {
    say: '', answer: seul, layout: 'pics', stage: '',
    goal: envers ? 'Quelle figure n\'est <b>pas</b> un polygone ?' : 'Quelle figure est un polygone ?',
    variante: Math.random(), // les dessins changent à chaque fois
    options: shuffle([seul, ...autres]).map((k) => uneOption(k, PAS_POLYGONES[k] ? PAS_POLYGONES[k][0]() : plein(k), k === seul)),
    good: { html: envers ? `Cette figure n'est pas un polygone : ${PAS_POLYGONES[seul][1]}.` : 'Un <b>polygone</b> est fermé, et tous ses côtés sont droits.' },
    hint: (k) => ({ html: envers ? 'Celle-ci est bien un polygone : elle est fermée et ses côtés sont droits. Cherche l\'autre !' : `Pas celle-ci : ${PAS_POLYGONES[k][1]}. Un polygone est fermé, avec des côtés droits.` }),
  };
}

const COTES = { triangle: 3, 'quadrilatère': 4, pentagone: 5, hexagone: 6 };
const LISTE_COTES = '3 côtés : <b>triangle</b><br>4 côtés : <b>quadrilatère</b><br>5 côtés : <b>pentagone</b><br>6 côtés : <b>hexagone</b>';
function nommer() {
  const nom = pick(POLYGONES), pts = cadrer(figure(nom));
  return {
    say: '', answer: nom, layout: 'mots',
    goal: 'Comment s\'appelle ce polygone ?',
    stage: dessin(300, 200, ligne(chemin(pts), 'geo-plein') + `<g class="geo-fin">${pts.map((p, i) => { const m = milieu(p, pts[(i + 1) % pts.length]); return `<circle class="geo-numero" cx="${n1(m[0])}" cy="${n1(m[1])}" r="13"/>${texte([m[0], m[1] + 6], i + 1)}`; }).join('')}</g>`),
    options: choix(nom, POLYGONES),
    good: { html: `Il a ${COTES[nom]} côtés : c'est un <b>${nom}</b>.` },
    hint: (k) => ({ html: `Compte les côtés. Un ${k} en a ${COTES[k]}.` }),
  };
}

// Toucher un côté, un sommet, une diagonale ou un angle
const MOTS = {
  'côté': ['un côté', 'Un <b>côté</b> est un trait du bord de la figure.'],
  sommet: ['un sommet', 'Un <b>sommet</b> est un coin, là où deux côtés se rencontrent.'],
  diagonale: ['une diagonale', 'Une <b>diagonale</b> passe à l\'intérieur et relie deux sommets en face l\'un de l\'autre.'],
  angle: ['un angle', 'Un <b>angle</b> est l\'ouverture entre deux côtés.'],
};
function vocabulaire() {
  const avecAngles = Math.random() < 0.4, mot = pick(avecAngles ? ['angle', 'angle', 'sommet', 'côté'] : ['diagonale', 'diagonale', 'sommet', 'côté']);
  const pts = cadrer(figure(avecAngles ? pick(['triangle', 'quadrilatère']) : 'quadrilatère')), n = pts.length;
  const seg = (a, b) => { const d = chemin([a, b], false); return zone(d) + ligne(d); };
  const secteur = (i) => { const voisins = [pts[(i + n - 1) % n], pts[(i + 1) % n]], r = n1(Math.min(48, ...voisins.map((p) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]) * 0.42))); // sans toucher l'angle d'à côté
    const [u, v] = voisins.map((p) => polaire(r, Math.atan2(p[1] - pts[i][1], p[0] - pts[i][0]) / RAD, pts[i])); return `<path class="geo-secteur" d="M${xy(pts[i])}L${xy(u)}A${r} ${r} 0 0 0 ${xy(v)}Z"/>`; };
  return {
    say: '', touch: true, answer: mot,
    goal: `Touche ${MOTS[mot][0]} de la figure.`,
    stage: dessin(300, 200, (avecAngles ? '' : [0, 1].map((i) => partie('diagonale', `trait intérieur ${i + 1}`, seg(pts[i], pts[i + 2]))).join(''))
      + pts.map((p, i) => partie('côté', `trait du bord ${i + 1}`, seg(p, pts[(i + 1) % n]))).join('')
      + (avecAngles ? pts.map((_, i) => partie('angle', `ouverture ${i + 1}`, secteur(i))).join('') : '')
      + pts.map((p, i) => partie('sommet', `coin ${i + 1}`, touche(p))).join('')),
    good: { html: MOTS[mot][1] },
    hint: (k) => ({ html: `Ça, c'est ${MOTS[k][0]}. ${MOTS[mot][1]}` }),
  };
}

// ---------- Les angles ----------

const ANGLES = { aigu: [28, 62], droit: [90, 90], obtus: [118, 152] };
const SENS = {
  aigu: 'Un angle <b>aigu</b> est plus serré que l\'équerre.',
  droit: 'L\'équerre rentre pile dans le coin : c\'est un angle <b>droit</b>.',
  obtus: 'Un angle <b>obtus</b> est plus ouvert que l\'équerre.',
};
const EQUERRE = 'M0 0H92L0 -70ZM14 -14V-42L52 -14Z';
// L'équerre attend dans un coin ; elle se pose dans l'angle dès la première réponse (.is-vu, css)
const equerre = (s, tour, attente) => `<g class="geo-equerre" style="--attente:${attente};--pose:translate(${n1(s[0])}px,${n1(s[1])}px) rotate(${tour}deg)"><path fill-rule="evenodd" d="${EQUERRE}"/></g>`;
const deuxTraits = (s, r, tour, a) => ligne(`M${xy(polaire(r, tour, s))}L${xy(s)}L${xy(polaire(r, tour - a, s))}`);

function angleDroit() {
  const sorte = shuffle(['droit', 'aigu', 'obtus', pick(['aigu', 'obtus'])]);
  const vus = {};
  return {
    say: '', layout: 'pics', stage: '', answer: 'droit',
    goal: 'Quel angle est droit ?', variante: Math.random(),
    options: sorte.map((t) => {
      const tour = rand(0, 359), a = rand(...ANGLES[t]), pts = [polaire(1, tour), [0, 0], polaire(1, tour - a)];
      // centré dans son cadre, sans changer sa taille
      const R = 44, X = pts.map((p) => p[0] * R), Y = pts.map((p) => p[1] * R);
      const s = [60 - (Math.max(...X) + Math.min(...X)) / 2, 45 - (Math.max(...Y) + Math.min(...Y)) / 2];
      const key = vus[t] ? `${t} 2` : t; vus[t] = true;
      return uneOption(key, `${deuxTraits(s, R, tour, a)}<g class="geo-pose" transform="translate(${xy(s)}) rotate(${tour}) scale(.42)"><path fill-rule="evenodd" d="${EQUERRE}"/></g>`, t === 'droit');
    }),
    good: { html: `${SENS.droit} Même penché !` },
    hint: (k) => ({ html: `Regarde l'équerre : cet angle est plus ${/aigu/.test(k) ? 'serré' : 'ouvert'} qu'elle. Cherche celui où elle rentre pile.` }),
  };
}
function sorteAngle() {
  const nom = pick(Object.keys(ANGLES)), tour = rand(0, 359), s = [190, 105];
  return {
    say: '', layout: 'three', answer: nom,
    goal: 'Cet angle est-il aigu, droit ou obtus ?',
    stage: dessin(300, 210, deuxTraits(s, 95, tour, rand(...ANGLES[nom])) + equerre(s, tour, 'translate(14px,196px) scale(.66)')),
    options: ['aigu', 'droit', 'obtus'].map((k) => ({ key: k, html: k, correct: k === nom })),
    good: { html: SENS[nom] },
    hint: () => ({ html: 'Regarde : l\'équerre se pose dans le coin. L\'angle est-il plus serré ou plus ouvert qu\'elle ?' }),
  };
}
const A_COMPTER = [
  () => figure('rectangle'), () => figure('carré'), () => figure('triangle rectangle'), () => figure('losange'), () => figure('quadrilatère'),
  () => { const b = rand(50, 65) / 100; return [[0, 0], [1, 0], [b, 0.6], [0, 0.6]]; }, // deux angles droits, à côté
  () => [[0, 0], [1, 0], [1, 0.55], [0.5, 0.55 + rand(20, 30) / 100], [0, 0.55]], // une maison
];
function compterDroits() {
  const pts = cadrer(pick(A_COMPTER)()), n = pts.filter((_, i) => droit(angleEn(pts, i))).length;
  return {
    say: '', layout: 'quatre', answer: String(n),
    goal: 'Combien d\'angles droits a cette figure ?',
    stage: dessin(300, 200, ligne(chemin(pts), 'geo-plein') + codesDroits(pts, 'geo-fin')),
    options: [0, 1, 2, 4].map((k) => ({ key: String(k), html: String(k), correct: k === n })),
    good: { html: n ? `Cette figure a <b>${n} angle${n > 1 ? 's droits' : ' droit'}</b>, marqué${n > 1 ? 's' : ''} d'un petit carré.` : 'Aucun coin ne va avec l\'équerre : <b>0 angle droit</b>.' },
    hint: () => ({ html: 'Regarde chaque coin, l\'un après l\'autre : est-ce que l\'équerre rentrerait pile dedans ? Penche la tête si la figure est penchée.' }),
  };
}

// ---------- Les figures ----------

const PORTRAIT = {
  'carré': '4 côtés égaux et 4 angles droits', rectangle: '4 angles droits, 2 côtés longs et 2 côtés courts',
  losange: '4 côtés égaux, mais pas d\'angle droit', triangle: '3 côtés',
};
const FAMILLE = Object.keys(PORTRAIT);
// Les côtés égaux, codés par le même nombre de petits traits
const codesCotes = (nom, pts) => pts.map((p, i) => codeEgal(p, pts[(i + 1) % 4], nom === 'rectangle' ? 1 + (i % 2) : 1)).join('');
function reconnaitre() {
  const nom = pick(['carré', 'rectangle', 'losange']), pts = cadrer(figure(nom));
  return {
    say: '', answer: nom, layout: 'mots',
    goal: 'Quel est le nom le plus précis de cette figure ?',
    stage: dessin(300, 200, ligne(chemin(pts), 'geo-plein') + `<g class="geo-fin">${codesDroits(pts)}${codesCotes(nom, pts)}</g>`),
    options: choix(nom, FAMILLE),
    good: { html: `C'est un <b>${nom}</b> : ${PORTRAIT[nom]}.` },
    hint: (k) => ({ html: nom === 'carré' && k !== 'triangle' ? `Oui, c'est aussi un ${k}, mais un ${k} spécial. Compare les côtés et les angles : il a un nom plus précis !`
      : `Regarde bien les côtés et les angles. Un ${k}, c'est ${PORTRAIT[k]}.` }),
  };
}
function triangleRectangle() {
  const sorte = shuffle(['rectangle', 'a', 'b', 'c']);
  return {
    say: '', layout: 'pics', stage: '', answer: 'rectangle', variante: Math.random(),
    goal: 'Quel triangle est un triangle rectangle ?',
    options: sorte.map((k) => { const pts = petite(figure(k === 'rectangle' ? 'triangle rectangle' : 'triangle')); return uneOption(k, ligne(chemin(pts), 'geo-plein') + codesDroits(pts, 'geo-fin'), k === 'rectangle'); }),
    good: { html: 'Un <b>triangle rectangle</b> a un angle droit. Le petit carré le montre.' },
    hint: () => ({ html: 'Celui-ci n\'a pas d\'angle droit. Cherche un coin où l\'équerre rentrerait pile.' }),
  };
}

const CODES = {
  droit: ['un angle droit', 'Le petit carré veut dire : <b>angle droit</b>.'],
  egal: ['des côtés de même longueur', 'Les côtés qui ont les mêmes petits traits ont la <b>même longueur</b>.'],
};
function lireCode() {
  const code = pick(['droit', 'egal']), nom = pick(code === 'droit' ? ['rectangle', 'carré'] : ['rectangle', 'carré', 'losange']), pts = cadrer(figure(nom));
  return {
    say: '', layout: 'one', answer: code,
    goal: 'Que veut dire le code rouge ?',
    stage: dessin(300, 200, ligne(chemin(pts), 'geo-plein') + (code === 'droit' ? codesDroits(pts) : [0, 2].map((i) => codeEgal(pts[i], pts[i + 1], 2)).join(''))),
    options: shuffle([...Object.keys(CODES), 'milieu']).map((k) => ({ key: k, html: k === 'milieu' ? 'le milieu de la figure' : CODES[k][0], correct: k === code })),
    good: { html: CODES[code][1] },
    hint: () => ({ html: code === 'droit' ? 'Regarde où est ce petit carré : dans les coins.' : 'Regarde où sont ces petits traits : sur les côtés, et il y en a autant.' }),
  };
}
// Toucher le côté qui a la même longueur que le côté rouge
const EGAUX = { // pour chaque côté, son nombre de petits traits (0 : rien)
  rectangle: [() => figure('rectangle'), [1, 2, 1, 2]],
  'cerf-volant': [() => [[0, 0], [0.5, -0.45], [1.6, 0], [0.5, 0.45]], [1, 2, 2, 1]],
  isocele: [() => [[0, 0], [0.4, 1.1], [-0.4, 1.1]], [1, 0, 1]],
};
function memeLongueur() {
  const [f, traits] = EGAUX[pick(Object.keys(EGAUX))], pts = cadrer(f()), n = pts.length;
  const rouge = pick(traits.flatMap((t, i) => (t ? [i] : []))), bon = traits.findIndex((t, i) => i !== rouge && t === traits[rouge]);
  const cote = (i) => chemin([pts[i], pts[(i + 1) % n]], false);
  return {
    say: '', touch: true, answer: `côté ${bon}`,
    goal: 'Touche le côté qui a la même longueur que le côté rouge.',
    stage: dessin(300, 200, `<path class="geo-fond" d="${chemin(pts)}"/>` + pts.map((_, i) => (i === rouge ? ligne(cote(i), 'geo-rouge') : partie(`côté ${i}`, `côté ${i + 1}`, zone(cote(i)) + ligne(cote(i))))).join('')
      + traits.map((t, i) => (t ? codeEgal(pts[i], pts[(i + 1) % n], t, 'geo-noir') : '')).join('')),
    good: { html: `Ces deux côtés ont ${traits[rouge] > 1 ? 'les mêmes petits traits' : 'le même petit trait'} : ils ont la <b>même longueur</b>.` },
    hint: () => ({ html: `Le côté rouge a <b>${traits[rouge]} petit${traits[rouge] > 1 ? 's' : ''} trait${traits[rouge] > 1 ? 's' : ''}</b>. Cherche un autre côté qui en a autant.` }),
  };
}

// Le sommet qui manque, sur un quadrillage de 6 × 5 points
const [COLS, LIGNES] = [6, 5];
const POINTS = Array.from({ length: COLS * LIGNES }, (_, i) => [i % COLS, Math.floor(i / COLS)]);
// Toutes les figures qui tiennent sur le quadrillage : A, puis les côtés u et v
export const SUR_POINTS = { 'carré': [], rectangle: [], losange: [] };
for (const [x, y] of POINTS) {
  for (let a = 1; a < COLS; a++) for (let b = 1 - LIGNES; b < LIGNES; b++) for (let c = 1 - COLS; c < COLS; c++) for (let d = 1; d < LIGNES; d++) {
    const u2 = a * a + b * b, v2 = c * c + d * d, uv = a * c + b * d, f = [[x, y], [x + a, y + b], [x + a + c, y + b + d], [x + c, y + d]];
    if (f.some(([X, Y]) => X < 0 || Y < 0 || X >= COLS || Y >= LIGNES) || u2 < 4 || v2 < 4) continue;
    if (!uv) SUR_POINTS[u2 === v2 ? 'carré' : 'rectangle'].push(f);
    else if (u2 === v2 && Math.abs(uv) / u2 < 0.85) SUR_POINTS.losange.push(f);
  }
}
const PAS = 48, place = ([x, y]) => [24 + x * PAS, 24 + y * PAS];
function sommetManquant() {
  const nom = pick(Object.keys(SUR_POINTS)), f = pick(SUR_POINTS[nom]), k = rand(0, 3);
  const [a, b, c, manque] = [0, 1, 2, 3].map((i) => f[(i + k) % 4]), trois = [a, b, c];
  return {
    say: '', touch: true, answer: manque.join(),
    goal: `Touche le point qui manque pour faire un ${nom}.`,
    // Chaque point porte la figure qu'il ferait : elle apparaît quand on le touche (css)
    stage: dessin(COLS * PAS, LIGNES * PAS, ligne(chemin(trois.map(place), false)) + POINTS.filter((p) => !trois.some((t) => t.join() === p.join()))
      .map((p) => partie(p.join(), `ligne ${p[1] + 1}, colonne ${p[0] + 1}`, `<path class="geo-essai" d="${chemin([...trois, p].map(place))}"/><rect class="geo-case" x="${p[0] * PAS}" y="${p[1] * PAS}" width="${PAS}" height="${PAS}"/>${point(place(p), 4.5)}`)).join('')
      + trois.map((p) => point(place(p), 9)).join('')),
    good: { html: `C'est un <b>${nom}</b> : ${PORTRAIT[nom]}.` },
    hint: () => ({ html: `Regarde la figure obtenue : ce n'est pas un ${nom}. Il faut ${PORTRAIT[nom]}.` }),
  };
}

const CERCLE = {
  centre: ['le centre', 'Le <b>centre</b> est le point au milieu du cercle.'],
  rayon: ['le rayon', 'Le <b>rayon</b> va du centre jusqu\'au cercle.'],
  'diamètre': ['le diamètre', 'Le <b>diamètre</b> traverse le cercle en passant par le centre.'],
  cercle: ['le cercle', 'Le <b>cercle</b>, c\'est le tour, le trait rond.'],
};
function cercle() {
  const mot = pick(Object.keys(CERCLE)), O = [150, 103], R = 86, d = rand(0, 179), r = d + pick([0, 180]) + rand(50, 130);
  const seg = (a, b) => zone(chemin([a, b], false)) + ligne(chemin([a, b], false));
  const rond = (cls) => `<circle class="${cls}" cx="${O[0]}" cy="${O[1]}" r="${R}"/>`;
  return {
    say: '', touch: true, answer: mot,
    goal: `Touche ${CERCLE[mot][0]}.`,
    stage: dessin(300, 206, partie('cercle', 'trait rond', rond('geo-zone') + rond('geo-trait')) + partie('diamètre', 'grand trait', seg(polaire(R, d, O), polaire(R, d + 180, O)))
      + partie('rayon', 'petit trait', seg(O, polaire(R, r, O))) + partie('centre', 'point du milieu', touche(O))),
    good: { html: CERCLE[mot][1] },
    hint: (k) => ({ html: `Ça, c'est ${CERCLE[k][0]}. ${CERCLE[mot][1]}` }),
  };
}
function rayonDiametre() {
  const r = rand(2, 12), versD = Math.random() < 0.5, [donne, cherche] = versD ? ['rayon', 'diamètre'] : ['diamètre', 'rayon'], [x, bon] = versD ? [r, 2 * r] : [2 * r, r];
  const cm = (n) => `${n}\u00a0cm`;
  return {
    say: '', answer: cm(bon),
    goal: `Le ${donne} mesure ${cm(x)}. Combien mesure le ${cherche} ?`,
    stage: dessin(300, 170, `<circle class="geo-trait geo-plein" cx="150" cy="85" r="74"/>${ligne(versD ? 'M150 85H224' : 'M76 85H224', 'geo-rouge')}${point([150, 85])}${texte([versD ? 187 : 150, 70], cm(x))}`),
    options: choix(cm(bon), shuffle([x, x + 2, bon + 1, bon + 2, versD ? r + 10 : 4 * r].filter((n) => n !== bon)).map(cm)),
    good: { html: versD ? `Le diamètre, c'est <b>2 rayons</b> : ${r} + ${r} = <b>${cm(bon)}</b>.` : `Le rayon, c'est la <b>moitié</b> du diamètre : la moitié de ${x}, c'est <b>${cm(bon)}</b>.` },
    hint: () => ({ html: versD ? 'Le diamètre traverse tout le cercle : il est aussi long que <b>2 rayons</b>.' : 'Le rayon s\'arrête au centre : il est <b>2 fois plus petit</b> que le diamètre.' }),
  };
}

// [devinette, réponse, pièges, indice]
export const DEVINETTES = [
  ['J\'ai 4 côtés égaux et 4 angles droits.', 'carré', ['triangle', 'losange', 'cercle'], 'Un losange peut avoir des coins pointus. Ici, tous les angles sont droits.'],
  ['J\'ai 4 côtés égaux, mais aucun angle droit.', 'losange', ['carré', 'rectangle', 'triangle'], 'Le carré et le rectangle ont des angles droits. Pas moi !'],
  ['J\'ai 4 angles droits, 2 côtés longs et 2 côtés courts.', 'rectangle', ['carré', 'losange', 'triangle'], 'Les 4 côtés du carré et du losange sont égaux. Pas les miens !'],
  ['J\'ai 3 côtés et un angle droit.', 'triangle rectangle', ['rectangle', 'carré', 'losange'], 'Compte mes côtés : je n\'en ai que 3.'],
  ['J\'ai 3 sommets.', 'triangle', ['carré', 'pentagone', 'cercle'], 'Avec 3 sommets, on a aussi 3 côtés.'],
  ['Je suis un polygone à 4 côtés.', 'quadrilatère', ['triangle', 'pentagone', 'hexagone'], '« Quadri » veut dire quatre.'],
  ['Je suis un polygone à 5 côtés.', 'pentagone', ['hexagone', 'quadrilatère', 'triangle'], 'Un hexagone a 6 côtés, un quadrilatère en a 4.'],
  ['J\'ai 6 côtés, comme une alvéole d\'abeille.', 'hexagone', ['pentagone', 'quadrilatère', 'triangle'], 'Un pentagone a 5 côtés : il en manque un !'],
  ['Je suis fermé et tous mes côtés sont droits.', 'polygone', ['cercle', 'segment', 'droite'], 'Le cercle est rond. Le segment et la droite ne sont pas fermés.'],
  ['Dans un quadrilatère, je relie deux sommets en face l\'un de l\'autre.', 'diagonale', ['côté', 'rayon', 'angle'], 'Un côté reste sur le bord. Moi, je passe à l\'intérieur.'],
  ['Je vais du centre jusqu\'au cercle.', 'rayon', ['diamètre', 'côté', 'diagonale'], 'Le diamètre traverse tout le cercle. Moi, je m\'arrête au centre.'],
  ['Je traverse le cercle en passant par le centre.', 'diamètre', ['rayon', 'côté', 'diagonale'], 'Le rayon s\'arrête au centre. Moi, je continue jusqu\'à l\'autre bord.'],
  ['Je suis un angle plus ouvert que l\'équerre.', 'angle obtus', ['angle aigu', 'angle droit'], 'L\'angle aigu est plus serré que l\'équerre.'],
  ['Je suis un angle plus serré que l\'équerre.', 'angle aigu', ['angle obtus', 'angle droit'], 'L\'angle obtus est plus ouvert que l\'équerre.'],
  ['Je suis un trait droit avec deux bouts.', 'segment', ['droite', 'point', 'cercle'], 'La droite ne s\'arrête jamais : elle n\'a pas de bout.'],
  ['Je suis un trait droit qui ne s\'arrête jamais.', 'droite', ['segment', 'point', 'cercle'], 'Le segment s\'arrête des deux côtés. Pas moi !'],
  ['Je suis le point à égale distance des deux bouts d\'un segment.', 'milieu', ['sommet', 'angle', 'côté'], 'Je suis juste entre les deux bouts.'],
  ['Je suis le coin où deux côtés se rencontrent.', 'sommet', ['milieu', 'centre', 'diagonale'], 'Un triangle en a 3, un carré en a 4.'],
];
function quiSuisJe() {
  const [texteD, bon, pieges, indice] = pick(DEVINETTES);
  return {
    say: '', answer: bon, layout: 'mots',
    goal: 'Qui suis-je ?',
    stage: `<div class="cp-problem"><span class="cp-problem__e">🦫</span><p>${texteD}</p></div>`,
    options: choix(bon, pieges),
    good: { html: `C'est ${/^[aeiouh]/.test(bon) ? 'l\'' : /^(diagonale|droite)$/.test(bon) ? 'la ' : 'le '}<b>${bon}</b> !` },
    hint: () => ({ html: indice }),
  };
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({ id: `ce2-ge-${id}`, chapter, emoji, title, subtitle, make, intro, example });
const fiche = (...lignes) => `<div class="ce2-fiche">${lignes.map((x) => `<span>${x}</span>`).join('')}</div>`;
const modele = (nom) => cadrer(FIGURES[nom](), 120, 90, 9, 0);
const vignettes = (...L) => `<div class="cp-examples">${L.map(([corps, nom]) => `<span><svg class="geo-mini" viewBox="0 0 120 90" aria-hidden="true">${corps}</svg><b>${nom}</b></span>`).join('')}</div>`;
const figureCodee = (nom) => { const pts = modele(nom); return ligne(chemin(pts), 'geo-plein') + codesDroits(pts) + (nom === 'triangle rectangle' ? '' : codesCotes(nom, pts)); };
const exempleAngle = (a) => deuxTraits([a > 90 ? 62 : 34, 74], 56, 0, a);

export const LEVELS = [
  L('traits', 'polygones', '✏️', 'Point, droite, segment', 'et milieu d\'un segment', parmi(traits, leMilieu),
    'Les castors tracent leur plan. Un <b>segment</b> a deux bouts. Une <b>droite</b> ne s\'arrête jamais. Le <b>milieu</b> est juste entre les deux bouts d\'un segment.',
    vignettes([ligne('M50 35l20 20m0 -20l-20 20'), 'point'], [ligne('M0 60L120 30'), 'droite'], [ligne('M20 45H100M20 36v18M100 36v18'), 'segment'])),
  L('polygone', 'polygones', '🔶', 'Polygone ou pas ?', 'fermé, avec des côtés droits', polygone,
    'Un <b>polygone</b> est une figure <b>fermée</b>, et tous ses côtés sont <b>droits</b>. Un rond n\'est pas un polygone !', vignettes([ligne(chemin(modele('losange')), 'geo-plein'), 'polygone'], [PAS_POLYGONES.rond[0](), 'pas un polygone'])),
  L('nommer', 'polygones', '🔢', 'Compter les côtés', 'triangle, quadrilatère, pentagone, hexagone', nommer,
    'Le nom d\'un polygone dépend de son nombre de côtés. Compte-les en faisant le tour !', fiche(LISTE_COTES)),
  L('mots', 'polygones', '👆', 'Les mots de la figure', 'côté, sommet, angle, diagonale', vocabulaire,
    'Chaque partie d\'une figure a son nom. Tu vas la <b>toucher</b> avec ton doigt sur le dessin.', fiche(...Object.values(MOTS).map(([, d]) => d))),

  L('droit', 'angles', '📐', 'L\'angle droit', 'avec l\'équerre', angleDroit,
    'L\'<b>angle droit</b>, c\'est le coin d\'une feuille de papier. Pour vérifier, on pose l\'<b>équerre</b> : elle doit rentrer pile dans le coin.', vignettes([exempleAngle(90) + codeDroit([[34, 18], [34, 74], [90, 74]], 1), 'angle droit'])),
  L('sorte', 'angles', '🦀', 'Aigu, droit ou obtus', 'plus serré ou plus ouvert', sorteAngle,
    'Un angle <b>aigu</b> est plus serré que l\'équerre. Un angle <b>obtus</b> est plus ouvert.', vignettes([exempleAngle(45), 'aigu'], [exempleAngle(90), 'droit'], [exempleAngle(135), 'obtus'])),
  L('compter', 'angles', '🕵️', 'La chasse aux angles droits', 'combien dans la figure ?', compterDroits,
    'Regarde tous les coins de la figure, l\'un après l\'autre, et compte ceux où l\'équerre rentrerait pile. Un petit carré marque les angles droits.', vignettes([figureCodee('triangle rectangle'), '1 angle droit'])),

  L('reconnaitre', 'figures', '🟦', 'Quel est son nom ?', 'carré, rectangle ou losange', reconnaitre,
    'Le carré est une figure très forte : il a les 4 angles droits du rectangle <b>et</b> les 4 côtés égaux du losange !', vignettes(...['carré', 'rectangle', 'losange'].map((n) => [figureCodee(n), n]))),
  L('triangle', 'figures', '🔺', 'Le triangle rectangle', 'celui qui a un angle droit', triangleRectangle,
    'Un <b>triangle rectangle</b> a un <b>angle droit</b>. Il peut être penché : cherche le coin qui va avec l\'équerre.', vignettes([figureCodee('triangle rectangle'), 'triangle rectangle'])),
  L('codes', 'figures', '🔴', 'Les petits codes', 'angle droit et côtés égaux', parmi(lireCode, memeLongueur),
    'Sur un plan, un <b>petit carré</b> veut dire « angle droit ». Les côtés avec les <b>mêmes petits traits</b> ont la même longueur.', vignettes([figureCodee('rectangle'), 'rectangle codé'])),
  L('sommet', 'figures', '📌', 'Le sommet qui manque', 'finir la figure sur les points', sommetManquant,
    'Trois sommets sont déjà placés. <b>Touche le point</b> où il faut mettre le quatrième. Attention, la figure peut être penchée !'),
  L('cercle', 'figures', '⭕', 'Le cercle', 'centre, rayon et diamètre', cercle,
    'Le <b>centre</b> est au milieu du cercle. Tu vas <b>toucher</b> chaque partie sur le dessin.', fiche(...Object.values(CERCLE).map(([, d]) => d))),
  L('diametre', 'figures', '🛞', 'Du rayon au diamètre', 'le double ou la moitié', rayonDiametre,
    'Le diamètre est aussi long que <b>2 rayons</b>. Si le rayon mesure 3\u00a0cm, le diamètre mesure <b>6\u00a0cm</b>.'),
  L('devinettes', 'figures', '❓', 'Qui suis-je ?', 'les devinettes des castors', quiSuisJe,
    'Les castors te posent des devinettes. Lis bien tous les mots : chaque détail compte !'),
];
