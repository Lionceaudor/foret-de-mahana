// L'Atelier des Castors (CE1) : points et segments, angles, figures, solides, se repérer et programmer un robot.
// D'après le programme de mathématiques du cycle 2 (2024). Reprend des questions du Chantier des Castors.
import { pick, rand, shuffle } from '../cp/pics.js';
import { terrain } from '../cp/maths2.js';
import { b } from '../ce2/cases.js';
import { choix, parmi } from '../ce2/mesures.js';
import { cadrer, chemin, codeDroit, codesCotes, codesDroits, dessin, figure, ligne, milieu, n1, partie, point, texte, tire, touche } from '../ce2/dessins.js';
import * as G from '../ce2/geometrie.js';
import * as V from '../ce2/solides.js';
import { fiche, niveaux, quatre } from './outils.js';

export const CHAPTERS = [
  { id: 'points', emoji: '📍', title: 'Points et segments', subtitle: 'Droite, segment, milieu, angle' },
  { id: 'figures', emoji: '🔷', title: 'Les figures', subtitle: 'Carré, rectangle, triangle, cercle' },
  { id: 'solides', emoji: '🎲', title: 'Les solides', subtitle: 'Cube, pavé, pyramide, boule…' },
  { id: 'reperage', emoji: '🧭', title: 'Se repérer', subtitle: 'Gauche, droite, et un robot' },
  { id: 'bilan', emoji: '🏆', title: 'Le grand atelier', subtitle: 'Tout ce que tu sais faire' },
];

// ---------- Points, segments, figures ----------

// Trois points à côté de la ligne AB, et un seul bien dessus
function alignes() {
  const [a, c] = cadrer([[0, 0], [1, 0]], 300, 200, 34, rand(-28, 28)), u = [c[0] - a[0], c[1] - a[1]], l = Math.hypot(...u);
  const sur = (t, ecart) => [a[0] + u[0] * t - (u[1] / l) * ecart, a[1] + u[1] * t + (u[0] / l) * ecart];
  const bon = rand(0, 2), lettres = shuffle(['C', 'D', 'E']), places = [0.25, 0.5, 0.75].map((t, i) => sur(t, i === bon ? 0 : pick([-1, 1]) * rand(30, 42)));
  return {
    say: '', touch: true, answer: lettres[bon],
    goal: 'Quel point est <b>aligné</b> avec A et B ? Touche-le.',
    stage: dessin(300, 200, `<g class="geo-fin">${ligne(chemin([a, c], false), 'geo-axe')}</g>${[a, c].map((p, i) => point(p, 5) + texte([p[0], p[1] - 14], 'AB'[i])).join('')}`
      + places.map((p, i) => partie(lettres[i], `point ${lettres[i]}`, touche(p) + texte([p[0] + 20, p[1] + 5], lettres[i]))).join('')),
    good: { html: `A, ${lettres[bon]} et B sont <b>alignés</b> : un seul trait droit passe par les trois.` },
    hint: () => ({ html: 'Pose une règle dans ta tête, du point A au point B. Quel point est juste <b>sur</b> la règle ?' }),
  };
}

const COTES = { triangle: 3, 'quadrilatère': 4, pentagone: 5, hexagone: 6 };
function compterCotes() {
  const nom = pick(Object.keys(COTES)), n = COTES[nom], pts = cadrer(figure(nom)), mot = pick(['côtés', 'sommets']);
  const places = mot === 'sommets' ? pts : pts.map((p, i) => milieu(p, pts[(i + 1) % n]));
  return {
    say: '', answer: String(n), goal: `Combien de ${b(mot)} a cette figure ?`,
    stage: dessin(300, 200, ligne(chemin(pts), 'geo-plein') + `<g class="geo-fin">${places.map((p, i) => `<circle class="geo-numero" cx="${n1(p[0])}" cy="${n1(p[1])}" r="13"/>${texte([p[0], p[1] + 6], i + 1)}`).join('')}</g>`),
    options: [3, 4, 5, 6].map((k) => ({ key: String(k), html: String(k), correct: k === n })), layout: 'quatre',
    good: { html: `Elle a ${b(`${n} côtés`)}. Et donc aussi ${b(`${n} sommets`)} !` },
    hint: () => ({ html: mot === 'sommets' ? 'Un sommet, c\'est un <b>coin</b>. Compte les coins en faisant le tour.' : 'Un côté, c\'est un <b>trait</b> du bord. Pose un doigt sur le premier, puis fais le tour.' }),
  };
}

const PORTRAIT = { ...G.PORTRAIT, 'triangle rectangle': '3 côtés et un angle droit', disque: 'tout rond, sans côté' };
const NOMS = ['carré', 'rectangle', 'triangle', 'triangle rectangle', 'disque'];
function nommer() {
  const nom = pick(NOMS), pts = nom !== 'disque' && cadrer(figure(nom));
  return {
    say: '', answer: nom, layout: 'mots', goal: 'Quel est le nom le plus précis de cette figure ?',
    stage: dessin(300, 200, pts ? ligne(chemin(pts), 'geo-plein') + `<g class="geo-fin">${codesDroits(pts)}${/^(carré|rectangle)$/.test(nom) ? codesCotes(nom, pts) : ''}</g>`
      : `<circle class="geo-trait geo-plein" cx="${rand(110, 190)}" cy="100" r="${rand(50, 82)}"/>`),
    options: choix(nom, shuffle(NOMS.filter((n) => n !== nom)).slice(0, 3)),
    good: { html: `C'est un ${b(nom)} : ${PORTRAIT[nom]}.` },
    hint: (k) => ({ html: (nom === 'carré' && k === 'rectangle') || (nom === 'triangle rectangle' && k === 'triangle') ? `Oui, c'est aussi un ${k}. Mais il a un nom <b>plus précis</b> : regarde les côtés et les angles.` : `Un ${k}, c'est : ${PORTRAIT[k]}. Regarde bien les côtés et les angles.` }),
  };
}

const CERCLE = { centre: G.CERCLE.centre, cercle: G.CERCLE.cercle, disque: ['le disque', 'Le <b>disque</b>, c\'est toute la surface à l\'intérieur du cercle.'] };
function cercle() {
  const mot = pick(Object.keys(CERCLE)), R = rand(62, 86), O = [rand(100, 200), 103], rond = (cls) => `<circle class="${cls}" cx="${O[0]}" cy="${O[1]}" r="${R}"/>`;
  return {
    say: '', touch: true, answer: mot, goal: `Touche ${CERCLE[mot][0]}.`,
    stage: dessin(300, 206, partie('disque', 'surface', rond('geo-face')) + partie('cercle', 'trait rond', rond('geo-zone') + rond('geo-trait')) + partie('centre', 'point du milieu', touche(O))),
    good: { html: CERCLE[mot][1] }, hint: (k) => ({ html: `Ça, c'est ${CERCLE[k][0]}. ${CERCLE[mot][1]}` }),
  };
}

export const DEVINETTES = [
  ['J\'ai 4 côtés égaux et 4 angles droits.', 'carré', ['triangle', 'cercle', 'segment'], 'Compte mes côtés : 4, tous pareils.'],
  ['J\'ai 4 angles droits, 2 côtés longs et 2 côtés courts.', 'rectangle', ['carré', 'triangle', 'cercle'], 'Les 4 côtés du carré sont égaux. Pas les miens !'],
  ['J\'ai 3 côtés, et aucun autre.', 'triangle', ['carré', 'rectangle', 'cercle'], '« Tri » veut dire trois.'],
  ['J\'ai 3 côtés et un angle droit.', 'triangle rectangle', ['rectangle', 'carré', 'cercle'], 'Compte mes côtés : je n\'en ai que 3.'],
  ['Je suis un trait droit avec deux bouts.', 'segment', ['droite', 'point', 'cercle'], 'La droite ne s\'arrête jamais.'],
  ['Je suis un trait droit qui ne s\'arrête jamais.', 'droite', ['segment', 'point', 'cercle'], 'Le segment s\'arrête des deux côtés. Pas moi !'],
  ['Je suis juste entre les deux bouts d\'un segment.', 'milieu', ['sommet', 'angle', 'côté'], 'Je suis à la même distance des deux bouts.'],
  ['Je suis le coin où deux côtés se rencontrent.', 'sommet', ['milieu', 'centre', 'segment'], 'Un triangle en a 3, un carré en a 4.'],
  ['Je suis le point au milieu du cercle.', 'centre', ['sommet', 'côté', 'segment'], 'Le compas pique sur moi.'],
  ['Je suis un angle plus ouvert que l\'équerre.', 'angle obtus', ['angle aigu', 'angle droit'], 'L\'angle aigu est plus serré que l\'équerre.'],
  ['Je suis un angle plus serré que l\'équerre.', 'angle aigu', ['angle obtus', 'angle droit'], 'L\'angle obtus est plus ouvert que l\'équerre.'],
  ['Je suis toute la surface à l\'intérieur du cercle.', 'disque', ['centre', 'segment', 'carré'], 'Le cercle, c\'est le tour. Moi, je suis tout ce qu\'il y a dedans.'],
];

// ---------- Solides ----------

const OBJETS = [
  ['🥫', 'une boîte de conserve', 'cylindre'], ['🥁', 'un tambour', 'cylindre'], ['🕯️', 'une bougie', 'cylindre'], ['🔋', 'une pile', 'cylindre'],
  ['🎾', 'une balle de tennis', 'boule'], ['🌍', 'un globe', 'boule'], ['🍊', 'une orange', 'boule'], ['🏀', 'un ballon de basket', 'boule'],
  ['🎲', 'un dé', 'cube'], ['🧊', 'un glaçon carré', 'cube'], ['📕', 'un dictionnaire', 'pavé'], ['🧱', 'une brique', 'pavé'],
  ['🍦', 'le cornet de la glace', 'cône'], ['🥳', 'le chapeau de fête', 'cône'],
];
function objets(pioche = []) {
  const [e, nom, solide] = tire(pioche, OBJETS);
  return quatre('À quel solide cet objet ressemble-t-il ?', `<div class="cp-problem"><span class="cp-problem__e">${e}</span><p>${nom}</p></div>`, solide, shuffle(V.sansPiege(solide, V.NOMS)).slice(0, 3),
    (k) => `Pense à ${b(V.un(k))} : ${V.INDICES[k]}. Pas ici !`, `C'est ${b(V.un(solide))} : ${V.INDICES[solide]}.`, { layout: 'mots' });
}

// Des cubes empilés, plus hauts au fond : chaque pile montre toujours son cube du dessus
const [A, B, D] = [32, 18, 35];
function empiler(piles) {
  const cube = (l, c, h) => { const x = 150 + (c - l) * A, y = 96 + (c + l) * B - h * D, f = (d, i) => `<path class="geo-face geo-face--${i}" d="${d}"/>`;
    return `<g class="ce1-cube">${f(`M${x - A} ${y}L${x} ${y + B}V${y + B + D}L${x - A} ${y + D}Z`, 0)}${f(`M${x + A} ${y}L${x} ${y + B}V${y + B + D}L${x + A} ${y + D}Z`, 2)}${f(`M${x} ${y - B}L${x + A} ${y}L${x} ${y + B}L${x - A} ${y}Z`, 1)}</g>`; };
  return dessin(300, 210, piles.map((r, l) => r.map((n, c) => Array.from({ length: n }, (_, h) => cube(l, c, h)).join('')).join('')).join(''));
}
function cubes() {
  const P = [[], []];
  for (let l = 0; l < 2; l++) for (let c = 0; c < 3; c++) P[l][c] = rand(0, Math.min(3, l ? P[0][c] : 3, c ? P[l][c - 1] : 3));
  const n = P.flat().reduce((x, y) => x + y, 0), etages = [1, 2, 3].map((h) => P.flat().filter((x) => x >= h).length).filter(Boolean), piles = etages[0];
  if (n < 4 || n > 14 || etages.length < 2) return cubes();
  return quatre(`Combien de ${b('cubes')} faut-il pour construire cet assemblage ?`, empiler(P), n, [piles, n - 1, n + 1, n + 2].filter((x) => x !== n).slice(0, 3),
    `Un cube en l'air est toujours posé sur un autre, même <b>caché</b>. En bas, il y a ${etages[0]} cubes. Et au-dessus ?`, `Étage par étage : ${etages.join(' + ')} = ${b(n)}.`, { layout: 'quatre' });
}

// ---------- Se repérer ----------

const RANGES = [...'🍎⚽📕🧸🎩🌵🥁🚗🔔🎁🐚🪴'], ANIMAUX = [...'🐰🐻🦊🐸🐷🐱🐶🐵'];
const image = (e) => `<span class="ce1-emoji">${e}</span>`;
const objetsEn = (l, bon) => shuffle(l).map((e) => ({ key: e, html: image(e), correct: e === bon }));
const COTE = { 'à gauche': [0, -1], 'à droite': [0, 1], 'au-dessus': [-1, 0], 'en dessous': [1, 0] };
const OPPOSE = { 'à gauche': 'à droite', 'à droite': 'à gauche', 'au-dessus': 'en dessous', 'en dessous': 'au-dessus' };
function etagere() {
  const T = shuffle(RANGES).slice(0, 9), en = (l, c) => T[l * 3 + c], tous = Object.keys(COTE);
  if (Math.random() < 0.25) {
    const couche = Math.random() < 0.5, k = rand(0, 2), [x, y, z] = [0, 1, 2].map((i) => (couche ? en(k, i) : en(i, k)));
    return { say: '', layout: 'quatre', goal: `Quel objet est ${b('entre')} ${x} et ${z} ?`, stage: meuble(T), options: objetsEn([y, ...shuffle(T.filter((e) => ![x, y, z].includes(e))).slice(0, 3)], y), answer: y,
      good: { html: `${y} est bien <b>entre</b> ${x} et ${z}.` }, hint: () => ({ html: `Pose un doigt sur ${x} et un autre sur ${z}. Qu'y a-t-il au milieu ?` }) };
  }
  // Au milieu de l'étagère, on a un voisin de chaque côté
  const ou = pick(tous), voisin = (o) => en(1 + COTE[o][0], 1 + COTE[o][1]), bon = voisin(ou), centre = en(1, 1);
  return {
    say: '', layout: 'quatre', goal: `Quel objet est ${b(`juste <span class="colle">${ou}</span>`)} de ${centre} ?`, stage: meuble(T), options: objetsEn(tous.map(voisin), bon), answer: bon,
    good: { html: `${bon} est juste ${b(ou)} de ${centre}.` },
    hint: (k) => ({ html: `${k} est ${tous.find((o) => voisin(o) === k)} de ${centre}. Cherche de l'autre côté !`.replace('de l\'autre côté', voisin(OPPOSE[ou]) === k ? 'de l\'autre côté' : b(ou)) }),
  };
}
const meuble = (T) => `<div class="ce1-etagere">${T.map((e) => `<i>${e}</i>`).join('')}</div>`;
function queue() {
  const F = shuffle(ANIMAUX).slice(0, 5), droite = Math.random() < 0.5, i = rand(1, 3), devant = Math.random() < 0.5, bon = F[devant ? i - 1 : i + 1], rang = droite ? [...F].reverse() : F;
  return {
    say: '', layout: 'quatre', goal: `Ils attendent devant la porte. Qui est ${b(`juste ${devant ? 'devant' : 'derrière'}`)} ${F[i]} ?`,
    stage: `<div class="ce1-queue">${droite ? '' : '<b>🚪</b>'}${rang.map((e) => `<i>${e}</i>`).join('')}${droite ? '<b>🚪</b>' : ''}</div>`,
    options: objetsEn(F.filter((_, k) => k !== i), bon), answer: bon,
    good: { html: `${bon} est juste ${b(devant ? 'devant' : 'derrière')} ${F[i]}.` },
    hint: () => ({ html: `Le premier est à côté de la porte. <b>Devant</b> ${F[i]}, c'est plus <b>près</b> de la porte. <b>Derrière</b>, c'est plus <b>loin</b>.` }),
  };
}

// Le robot : [ligne, colonne, sens], 0 vers le haut, puis dans le sens de l'horloge. Un programme : un nombre avance, 'd' et 'g' pivotent
const PAS = [[-1, 0], [0, 1], [1, 0], [0, -1]];
const suivre = (etat, prog) => prog.reduce((c, x) => { const [l, k, s] = c.at(-1);
  return typeof x === 'number' ? [...c, ...Array.from({ length: x }, (_, i) => [l + PAS[s][0] * (i + 1), k + PAS[s][1] * (i + 1), s])] : [...c, [l, k, (s + (x === 'd' ? 1 : 3)) % 4]]; }, [etat]);
const place = ([l, k]) => `${l},${k}`;
const robot = (s) => `<svg class="ce1-robot" viewBox="0 0 40 40" role="img" aria-label="Le robot regarde ${['en haut', 'à droite', 'en bas', 'à gauche'][s]}" style="transform:rotate(${s * 90}deg)"><path d="M20 1l9 10H11z" fill="#c0392b"/><rect x="7" y="11" width="26" height="25" rx="7" fill="#3f78c4" stroke="#23466f" stroke-width="2"/><circle cx="14" cy="18" r="4" fill="#fff"/><circle cx="26" cy="18" r="4" fill="#fff"/><circle cx="14" cy="17" r="2" fill="#1d2a38"/><circle cx="26" cy="17" r="2" fill="#1d2a38"/></svg>`;
const fleche = (x) => `<svg viewBox="0 0 34 34" aria-hidden="true"><path ${x === 'g' ? 'transform="matrix(-1 0 0 1 34 0)"' : ''} d="${typeof x === 'number' ? 'M17 29V6M9 14l8-8 8 8' : 'M9 29V13H27M20 6l7 7-7 7'}"/></svg>`;
const lire = (x) => (typeof x === 'number' ? `avance de ${x}` : `pivote à ${x === 'd' ? 'droite' : 'gauche'}`);
const code = (prog, mots) => `<span class="ce1-code"${mots ? '' : ` role="img" aria-label="${prog.map(lire).join(', ')}"`}>${prog.map((x) => `<i>${fleche(x)}${mots ? lire(x) : typeof x === 'number' ? x : ''}</i>`).join('')}</span>`;
function programme(etat) {
  for (;;) {
    const p = [rand(1, 3), pick(['d', 'g']), rand(1, 3), ...(Math.random() < 0.5 ? [pick(['d', 'g']), rand(1, 2)] : [])], c = suivre(etat, p);
    if (c.every(([l, k]) => l >= 0 && l < 4 && k >= 0 && k < 4) && new Set(c.map(place)).size === 1 + p.reduce((x, y) => x + (+y || 0), 0)) return p; // il ne repasse nulle part
  }
}
const depart = () => { for (;;) { const e = [rand(0, 3), rand(0, 3), rand(0, 3)], [l, k] = suivre(e, [1]).at(-1); if (l >= 0 && l < 4 && k >= 0 && k < 4) return e; } };
const SUIS = 'Suis le robot avec ton doigt. Sa flèche rouge montre où il va. Quand il <b>pivote</b>, il reste sur sa case.';
function arrivee() {
  const e = depart(), p = programme(e), fin = place(suivre(e, p).at(-1));
  return {
    say: '', touch: true, options: [], goal: 'Où le robot arrive-t-il ? Touche la case.', answer: fin,
    stage: code(p, true) + terrain((l, k) => (place([l, k]) === place(e) ? `<i>${robot(e[2])}</i>` : `<button data-part="${l},${k}" aria-label="Ligne ${l + 1}, colonne ${k + 1}"></button>`)),
    good: { html: `Le robot ${p.map(lire).join(', ')}. Bien suivi !` }, hint: () => ({ html: SUIS }),
  };
}
function programmer() {
  const e = depart(), p = programme(e), fin = place(suivre(e, p).at(-1)), l3 = [p];
  for (let i = 0; i < 60 && l3.length < 3; i++) { const x = programme(e); if (!suivre(e, x).some((c) => place(c) === fin) && !l3.some((y) => y.join() === x.join())) l3.push(x); }
  if (l3.length < 3) return programmer(); // dans un coin, presque tous les chemins passent par la prise
  return {
    say: '', layout: 'one', goal: 'Quel programme mène le robot à la prise ?', answer: p.join(' '),
    stage: terrain((l, k) => `<i>${place([l, k]) === place(e) ? robot(e[2]) : place([l, k]) === fin ? '🔌' : ''}</i>`),
    options: shuffle(l3).map((x) => ({ key: x.join(' '), html: code(x), correct: x === p })),
    good: { html: `Le robot ${p.map(lire).join(', ')}.` }, hint: () => ({ html: SUIS }),
  };
}

// ---------- Bilan ----------

export const VRAI_FAUX = [
  ...G.VRAI_FAUX.filter((x) => !/losange|axes|pentagone|hexagone|diamètre|polygone|cylindre/.test(x.join())),
  ['Un rectangle a 4 angles droits.', true, 'Et ses côtés en face l\'un de l\'autre ont la même longueur.', 'rectangle'],
  ['Ce n\'est pas un rectangle, car il n\'a pas 4 côtés.', true, 'Il n\'en a que 3 : c\'est un triangle.', 'triangle'],
  ['Un segment ne s\'arrête jamais.', false, 'C\'est la droite qui ne s\'arrête jamais. Un segment a deux bouts.'],
  ['Le milieu est à la même distance des deux bouts du segment.', true, 'Il coupe le segment en deux parties égales.'],
  ['Un angle aigu est plus petit qu\'un angle droit.', true, 'Il est plus serré que l\'équerre.'],
  ['Un cube a 6 faces, 8 sommets et 12 arêtes.', true, 'Comme le pavé !'],
  ['Une pyramide a des faces en triangle.', true, 'Ses faces en triangle se rejoignent à la pointe.'],
  ['Un cône peut rouler.', true, 'Sa surface est ronde. Il tourne autour de sa pointe.'],
];
const figureOuPoint = () => G.sommetManquant(['carré', 'rectangle']);
const melange = (pioche = []) => tire(pioche, [alignes, G.sorteAngle, G.compterDroits, nommer, G.memeLongueur, figureOuPoint, cercle, V.nommer, V.compter, cubes, etagere, arrivee])();

const modele = (nom) => [G.figureCodee(nom), nom];
const L = niveaux('ce1-ge');
export const LEVELS = [
  L('traits', 'points', '✏️', 'Point, droite, segment', 'et le milieu', parmi(G.traits, G.leMilieu), 'Un <b>segment</b> a deux bouts. Une <b>droite</b> ne s\'arrête jamais. Le <b>milieu</b> est juste entre les deux bouts.',
    G.vignettes([ligne('M50 35l20 20m0 -20l-20 20'), 'point'], [ligne('M0 60L120 30'), 'droite'], [ligne('M20 45H100M20 36v18M100 36v18'), 'segment'])),
  L('alignes', 'points', '📏', 'Points alignés', 'tous sur la même droite', alignes, 'Des points sont <b>alignés</b> si un seul trait droit passe par eux tous. Pense à ta règle !'),
  L('mots', 'points', '👆', 'Côté, sommet, angle', 'les mots de la figure', () => G.vocabulaire(true), 'Chaque partie d\'une figure a un nom. Tu vas la <b>toucher</b> avec ton doigt.', fiche(...['côté', 'sommet', 'angle'].map((m) => G.MOTS[m][1]))),
  L('droit', 'points', '📐', 'L\'angle droit', 'comme le coin d\'une feuille', G.angleDroit, 'L\'<b>angle droit</b>, c\'est le coin d\'une feuille. L\'<b>équerre</b> rentre pile dedans, même s\'il est penché.', G.vignettes([G.exempleAngle(90) + codeDroit([[34, 18], [34, 74], [90, 74]], 1), 'angle droit'])),
  L('sorte', 'points', '🦀', 'Aigu, droit ou obtus', 'plus serré ou plus ouvert', G.sorteAngle, 'Un angle <b>aigu</b> est plus serré que l\'équerre. Un angle <b>obtus</b> est plus ouvert.', G.vignettes([G.exempleAngle(45), 'aigu'], [G.exempleAngle(90), 'droit'], [G.exempleAngle(135), 'obtus'])),

  L('cotes', 'figures', '🔢', 'Compter les côtés', 'et les sommets', compterCotes, 'Un <b>côté</b>, c\'est un trait du bord. Un <b>sommet</b>, c\'est un coin. Compte en faisant le tour.'),
  L('nommer', 'figures', '🟦', 'Le nom des figures', 'carré, rectangle, triangle…', nommer, 'Le <b>carré</b> a 4 côtés égaux et 4 angles droits. Le <b>rectangle</b> aussi a 4 angles droits, mais 2 côtés sont plus longs.', G.vignettes(...['carré', 'rectangle', 'triangle rectangle'].map(modele))),
  L('triangle', 'figures', '🔺', 'Le triangle rectangle', 'celui qui a un angle droit', G.triangleRectangle, 'Un <b>triangle rectangle</b> a un <b>angle droit</b>. Cherche le coin où l\'équerre rentre pile.', G.vignettes(modele('triangle rectangle'))),
  L('codes', 'figures', '🔴', 'Les petits codes', 'angle droit, côtés égaux', parmi(G.lireCode, G.memeLongueur), 'Un <b>petit carré</b> dans un coin veut dire « angle droit ». Les côtés avec les <b>mêmes petits traits</b> ont la même longueur.', G.vignettes(modele('rectangle'))),
  L('chasse', 'figures', '🕵️', 'La chasse aux angles droits', 'combien dans la figure ?', G.compterDroits, 'Regarde les coins un par un. Compte ceux où l\'équerre rentre <b>pile</b>.'),
  L('sommet', 'figures', '📌', 'Le sommet qui manque', 'finir un carré ou un rectangle', figureOuPoint, 'Trois sommets sont déjà là. <b>Touche le point</b> où il faut mettre le quatrième. La figure est parfois penchée !'),
  L('cercle', 'figures', '⭕', 'Le cercle et le disque', 'le tour, le dedans, le centre', cercle, 'Le <b>cercle</b>, c\'est le tour. Le <b>disque</b>, c\'est tout l\'intérieur. Le <b>centre</b> est au milieu.'),
  L('devinettes', 'figures', '❓', 'Qui suis-je ?', 'les devinettes des castors', G.quiSuisJe(DEVINETTES), 'Lis bien la devinette : <b>chaque mot</b> compte !'),

  L('solides', 'solides', '🎲', 'Le nom des solides', 'cube, pavé, pyramide, boule…', parmi(V.nommer, V.trouver), 'Les castors rangent leurs solides. Chacun a un nom !', G.vignettes(...V.NOMS.map((n) => [V.mini(n), n]))),
  L('objets', 'solides', '🥫', 'Les solides autour de nous', 'à quoi ressemble une brique ?', objets, 'Une boîte de conserve a la forme d\'un <b>cylindre</b>. Et les autres objets ?'),
  L('parties', 'solides', '👉', 'Face, arête, sommet', 'à toucher sur le solide', V.parties, 'Tu vas <b>toucher</b> une partie du solide.', fiche(...Object.values(V.PARTIES).map(([, d]) => d))),
  L('compter-solides', 'solides', '🔎', 'Compter ce qui est caché', 'faces, arêtes, sommets', V.compter, 'Les <b>pointillés</b> montrent ce qui est caché derrière. Il faut les compter aussi !'),
  L('faces', 'solides', '🟨', 'Quelles faces ?', 'des carrés, des triangles…', V.faces, 'Un <b>cube</b> a 6 faces carrées. Une <b>pyramide</b> posée sur un carré a 1 carré et 4 triangles.'),
  L('cubes', 'solides', '🧱', 'Les cubes empilés', 'combien en faut-il ?', cubes, 'Compte <b>étage par étage</b>. Attention aux cubes cachés dessous !', empiler([[2, 1]])),

  L('etagere', 'reperage', '🧸', 'Sur l\'étagère', 'à gauche, à droite, au-dessus…', etagere, 'Regarde bien où sont les objets : <b>à gauche</b>, <b>à droite</b>, <b>au-dessus</b>, <b>en dessous</b>, ou <b>entre</b> deux autres.'),
  L('queue', 'reperage', '🚪', 'Devant ou derrière', 'dans la file', queue, 'Le premier est tout près de la porte. Les autres sont <b>derrière</b> lui.'),
  L('robot', 'reperage', '🤖', 'Le robot du chantier', 'avancer et pivoter', arrivee, 'La <b>flèche rouge</b> montre où le robot va avancer. Quand il <b>pivote</b>, il tourne sur place, sans changer de case.', code([2, 'd', 1], true)),
  L('programme', 'reperage', '🔌', 'Programmer le robot', 'choisir le bon code', programmer, 'Le robot veut aller à la prise. Suis chaque programme avec ton doigt, et trouve <b>le bon</b>.', code([2, 'd', 1, 'g'], true)),

  L('vrai-faux', 'bilan', '⚖️', 'Vrai ou faux ?', 'lire et vérifier', G.vraiFaux(VRAI_FAUX), 'Lis la phrase. Vérifie sur le dessin ou dans ta tête, puis réponds.'),
  L('melange', 'bilan', '🏆', 'Le grand atelier', 'tout mélangé', melange, 'Des figures, des solides, un robot : il y a de tout. À toi de jouer !'),
];
