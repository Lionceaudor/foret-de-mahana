// Les solides, au Chantier des Castors (CE2) : les nommer, compter leurs faces, leurs arêtes et leurs sommets, le patron du cube.
import { pick, rand, shuffle } from '../cp/pics.js';
import { choix } from './mesures.js';
import { chemin, dessin, ligne, milieu, n1, partie, texte, tire, touche, uneOption, zone } from './dessins.js';

const [W, H] = [300, 210];
export const NOMS = ['cube', 'pavé', 'pyramide', 'boule', 'cylindre', 'cône'];
const le = (nom) => (/^(boule|pyramide)$/.test(nom) ? 'la ' : 'le ') + nom;
export const un = (nom) => (/^(boule|pyramide)$/.test(nom) ? 'une ' : 'un ') + nom;

// ---------- Les dessins ----------

// Une boîte vue de coin : largeur, hauteur, et le décalage de la face de derrière
function boite(w, h, dx, dy) {
  const x = (W - w - dx) / 2, y = (H - h + dy) / 2, avant = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  return { sommets: [...avant, ...avant.map(([a, b]) => [a + dx, b - dy])], cache: 7, // les sommets 0 à 3 devant, 4 à 7 derrière ; le 7 est caché
    aretes: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [4, 5], [5, 6], [6, 7], [7, 4], [7, 3]], faces: [[0, 1, 2, 3], [0, 1, 5, 4], [1, 5, 6, 2]] };
}
const POLYEDRES = {
  cube: () => { const c = rand(100, 116); return boite(c, c, c * 0.45, c * 0.38); },
  'pavé': () => { const [w, h, d] = pick([[170, 70, 60], [80, 140, 50], [150, 100, 40], [180, 90, 50]]); return boite(w, h, d, d * 0.8); },
  pyramide: () => { const s = rand(-12, 12); return { sommets: [[150 + s, 16], [52, 160], [178, 194], [252, 140], [126, 106]], cache: 4,
    aretes: [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [0, 4], [1, 4], [3, 4]], faces: [[0, 1, 2], [0, 2, 3]] }; },
};
const forme = (d, i) => `<path class="geo-face geo-face--${i}" d="${d}"/>`;
const bord = ({ sommets, cache }, [a, b]) => ligne(chemin([sommets[a], sommets[b]], false), a === cache || b === cache ? 'geo-cache' : '');
const polyedre = (s) => s.faces.map((f, i) => forme(chemin(f.map((k) => s.sommets[k])), i)).join('') + s.aretes.map((a) => bord(s, a)).join('');
const RONDS = {
  boule: () => `${forme('M70 105a80 80 0 1 0 160 0a80 80 0 1 0 -160 0Z', 0)}${ligne('M70 105a80 80 0 1 0 160 0a80 80 0 1 0 -160 0Z')}${ligne('M70 105A80 24 0 0 0 230 105')}${ligne('M70 105A80 24 0 0 1 230 105', 'geo-cache')}`,
  cylindre: () => { const r = rand(48, 70), h = rand(90, 120), [x, X, y, Y] = [150 - r, 150 + r, 105 - h / 2, 105 + h / 2];
    return forme(`M${x} ${y}V${Y}A${r} 22 0 0 0 ${X} ${Y}V${y}Z`, 0) + forme(`M${x} ${y}A${r} 22 0 1 0 ${X} ${y}A${r} 22 0 1 0 ${x} ${y}Z`, 1)
      + ligne(`M${x} ${y}A${r} 22 0 1 0 ${X} ${y}A${r} 22 0 1 0 ${x} ${y}V${Y}A${r} 22 0 0 0 ${X} ${Y}V${y}`) + ligne(`M${x} ${Y}A${r} 22 0 0 1 ${X} ${Y}`, 'geo-cache'); },
  'cône': () => { const r = rand(54, 76), [x, X] = [150 - r, 150 + r];
    return forme(`M150 16L${x} 168A${r} 22 0 0 0 ${X} 168Z`, 0) + ligne(`M${x} 168L150 16L${X} 168A${r} 22 0 0 1 ${x} 168`) + ligne(`M${x} 168A${r} 22 0 0 1 ${X} 168`, 'geo-cache'); },
};
const solide = (nom) => (POLYEDRES[nom] ? polyedre(POLYEDRES[nom]()) : RONDS[nom]());
export const mini = (nom) => `<g class="geo-petit" transform="translate(0 3) scale(.4)">${solide(nom)}</g>`;
const images = (noms, bon) => shuffle(noms).map((k) => uneOption(k, mini(k), k === bon));

// ---------- Les nommer ----------

export const INDICES = {
  cube: 'toutes ses faces sont des carrés, comme un dé', 'pavé': 'il ressemble à une boîte à chaussures', pyramide: 'elle a une pointe et des faces en triangle',
  boule: 'elle est toute ronde, comme un ballon', cylindre: 'il ressemble à une boîte de conserve', 'cône': 'il a une pointe, et un disque en dessous',
};
const trois = (nom) => shuffle(NOMS.filter((n) => n !== nom)).slice(0, 3);
export function nommer() {
  const nom = pick(NOMS);
  return {
    say: '', layout: 'mots', answer: nom,
    goal: 'Comment s\'appelle ce solide ?',
    stage: dessin(W, H, solide(nom)),
    options: choix(nom, trois(nom)),
    good: { html: `C'est <b>${un(nom)}</b> : ${INDICES[nom]}.` },
    hint: (k) => ({ html: `Pense ${`à ${le(k)}`.replace('à le ', 'au ')} : ${INDICES[k]}. Pas ici !` }),
  };
}
export function trouver() {
  const nom = pick(NOMS);
  return {
    say: '', layout: 'pics', stage: '', answer: nom, variante: Math.random(),
    goal: `Où est ${le(nom)} ?`,
    options: images([nom, ...trois(nom)], nom),
    good: { html: `Voilà <b>${le(nom)}</b> : ${INDICES[nom]}.` },
    hint: (k) => ({ html: `Ça, c'est ${un(k)}. Cherche ${le(nom)} : ${INDICES[nom]}.` }),
  };
}

// ---------- Face, arête, sommet ----------

export const PARTIES = {
  face: ['une face', 'Une <b>face</b> est un côté plat du solide.'],
  'arête': ['une arête', 'Une <b>arête</b> est le bord où deux faces se touchent.'],
  sommet: ['un sommet', 'Un <b>sommet</b> est une pointe, un coin du solide.'],
};
export function parties() {
  const mot = pick(Object.keys(PARTIES)), nom = pick(Object.keys(POLYEDRES)), s = POLYEDRES[nom](), vus = s.aretes.filter((a) => !a.includes(s.cache));
  return {
    say: '', touch: true, answer: mot,
    goal: `Touche ${PARTIES[mot][0]} ${nom === 'pyramide' ? 'de la pyramide' : `du ${nom}`}.`,
    stage: dessin(W, H, s.faces.map((f, i) => partie('face', `surface ${i + 1}`, forme(chemin(f.map((k) => s.sommets[k])), i))).join('')
      + vus.map((a, i) => partie('arête', `trait ${i + 1}`, zone(chemin(a.map((k) => s.sommets[k]), false)) + bord(s, a))).join('')
      + s.sommets.map((p, i) => (i === s.cache ? '' : partie('sommet', `coin ${i + 1}`, touche(p)))).join('')),
    good: { html: PARTIES[mot][1] },
    hint: (k) => ({ html: `Ça, c'est ${PARTIES[k][0]}. ${PARTIES[mot][1]}` }),
  };
}

// [en tout, ce qu'on voit, comment les compter]
const BOITE = { faces: [6, 3, 'devant et derrière, dessus et dessous, à gauche et à droite'], 'arêtes': [12, 9, '9 que l\'on voit et 3 cachées'], sommets: [8, 7, '4 devant et 4 derrière'] };
export const COMPTES = {
  cube: BOITE, 'pavé': BOITE,
  pyramide: { faces: [5, 2, 'le carré du dessous et 4 triangles'], 'arêtes': [8, 5, '5 que l\'on voit et 3 cachées'], sommets: [5, 4, '4 en bas, et la pointe'] },
};
export function compter(pioche = []) {
  const [nom, quoi] = tire(pioche, Object.keys(COMPTES).flatMap((n) => Object.keys(BOITE).map((q) => [n, q]))), [n, vus, comment] = COMPTES[nom][quoi], s = POLYEDRES[nom]();
  const pastilles = quoi === 'faces' ? [] : quoi === 'sommets' ? s.sommets : s.aretes.map(([a, b]) => milieu(s.sommets[a], s.sommets[b]));
  return {
    say: '', layout: 'quatre', answer: String(n),
    goal: `Combien ${quoi === 'arêtes' ? 'd\'arêtes' : `de ${quoi}`} a ${nom === 'pyramide' ? 'cette' : 'ce'} ${nom} ?`,
    stage: dessin(W, H, polyedre(s) + `<g class="geo-fin geo-pastilles">${pastilles.map((p, i) => `<circle class="geo-numero" cx="${n1(p[0])}" cy="${n1(p[1])}" r="11"/>${texte([p[0], p[1] + 5], i + 1)}`).join('')}</g>`),
    options: [n, vus, n + 2, n - 2].sort((a, b) => a - b).map((k) => ({ key: String(k), html: String(k), correct: k === n })),
    good: { html: `${un(nom)[0].toUpperCase()}${un(nom).slice(1)} a <b>${n} ${quoi}</b> : ${comment}.` },
    hint: () => ({ html: `Compte aussi ${quoi === 'faces' ? 'les faces que l\'on ne voit pas : derrière et dessous' : 'ce qui est <b>caché</b> : suis les pointillés'}.` }),
  };
}

// Un cube a aussi 6 faces « rectangles » : les deux ne sont jamais proposés ensemble pour lui
const FACES = { cube: '6 carrés', 'pavé': '6 rectangles', pyramide: '1 carré et 4 triangles', cylindre: '2 disques et une surface courbe', 'cône': '1 disque et une surface courbe' };
const CHERCHE = { cube: 'a 6 faces carrées', 'pavé': 'a 6 faces rectangles', pyramide: 'a des faces en triangle', cylindre: 'a 2 faces en disque', 'cône': 'a une seule face en disque', boule: 'n\'a aucune face plate' };
export const sansPiege = (nom, noms) => noms.filter((n) => n !== nom && !(/^(cube|pavé)$/.test(n) && /^(cube|pavé)$/.test(nom)));
export function faces(pioche = []) {
  const [nom, image] = tire(pioche, [...Object.keys(FACES).map((n) => [n, false]), ...NOMS.map((n) => [n, true])]);
  const pieges = shuffle(sansPiege(nom, Object.keys(image ? CHERCHE : FACES)));
  if (image) return {
    say: '', layout: 'pics', stage: '', answer: nom, variante: Math.random(),
    goal: `Quel solide ${CHERCHE[nom]} ?`,
    options: images([nom, ...pieges.slice(0, 3)], nom),
    good: { html: `C'est <b>${le(nom)}</b> : ${INDICES[nom]}.` },
    hint: (k) => ({ html: `Ça, c'est ${un(k)}. ${k === 'boule' ? 'Elle est toute ronde' : `Ses faces : ${FACES[k]}`}.` }),
  };
  return {
    say: '', layout: 'one', answer: nom,
    goal: `Quelles sont les faces ${nom === 'pyramide' ? 'de cette pyramide' : `de ce ${nom}`} ?`,
    stage: dessin(W, H, solide(nom)),
    options: shuffle([nom, ...pieges.slice(0, 2)]).map((k) => ({ key: k, html: FACES[k], correct: k === nom })),
    good: { html: `Les faces : <b>${FACES[nom]}</b>.` },
    hint: (k) => ({ html: `${FACES[k][0].toUpperCase()}${FACES[k].slice(1)}, c'est pour ${le(k)}. Regarde bien chaque face, même cachée.` }),
  };
}

// ---------- Le patron du cube ----------

// Les 11 patrons du cube, puis des assemblages de 6 carrés qui n'en sont pas
export const PATRONS = ['X.../XXXX/X...', 'X.../XXXX/.X..', 'X.../XXXX/..X.', 'X.../XXXX/...X', '.X../XXXX/.X..', '.X../XXXX/..X.', 'XX../.XXX/.X..', 'XX../.XXX/..X.', 'XX../.XXX/...X', 'XX../.XX./..XX', 'XXX../..XXX'];
export const PAS_PATRONS = ['X..X/XXXX', 'X.X./XXXX', 'XX../XXXX', '.XX./XXXX', 'XXX/XXX', 'XXXXX/X....', 'XXXXX/..X..', 'XXX/X../XX.', 'X.X/XXX/.X.'];
const COTES = { droite: [1, 0], gauche: [-1, 0], bas: [0, 1], haut: [0, -1] };
export function patron() {
  const oui = Math.random() < 0.5, [miroir, transpose] = [Math.random() < 0.5, Math.random() < 0.4];
  let cases = pick(oui ? PATRONS : PAS_PATRONS).split('/').flatMap((l, y) => [...l].flatMap((c, x) => (c === 'X' ? [[x, y]] : [])));
  if (miroir) { const m = Math.max(...cases.map(([x]) => x)); cases = cases.map(([x, y]) => [m - x, y]); }
  if (transpose) cases = cases.map(([x, y]) => [y, x]);
  const [cols, lignes] = [0, 1].map((i) => Math.max(...cases.map((c) => c[i])) + 1), t = Math.min(58, Math.floor(196 / lignes), Math.floor(280 / cols));
  const reste = new Set(cases.map(String)), voisins = ([x, y]) => Object.entries(COTES).map(([cote, [a, b]]) => [cote, [x + a, y + b]]).filter(([, c]) => reste.has(String(c)));
  // Le carré qui a le plus de voisins reste à plat ; les autres se plient autour de lui, chacun tenu par son bord
  const base = [...cases].sort((a, b) => voisins(b).length - voisins(a).length)[0];
  const carre = (cote, c) => { const v = voisins(c); v.forEach(([, d]) => reste.delete(String(d))); return `<div class="carre carre--${cote}">${v.map(([k, d]) => carre(k, d)).join('')}</div>`; };
  reste.delete(String(base));
  const [x, y] = [(W - cols * t) / 2 + base[0] * t, (H - lignes * t) / 2 + base[1] * t];
  return {
    say: '', layout: 'two', answer: oui ? 'Oui' : 'Non',
    goal: 'Peut-on plier ces 6 carrés pour faire un cube ?',
    stage: `<div class="patron"><div class="patron__objet" style="--t:${t}px;left:${x}px;top:${y}px;--dx:${(W - t) / 2 - x}px;--dy:${(H - t) / 2 - y}px;--k:${n1(92 / t)}">${carre('base', base)}</div></div>`,
    options: ['Oui', 'Non'].map((k) => ({ key: k, html: k, correct: (k === 'Oui') === oui })),
    good: { html: oui ? 'Chaque carré trouve sa place : c\'est un <b>patron du cube</b>.' : 'Des carrés se posent au même endroit : le cube reste <b>ouvert</b>.' },
    hint: () => ({ html: 'Plie les carrés un par un dans ta tête.' }),
  };
}

// [devinette, réponse, pièges, indice]
export const DEVINETTES = [
  ['J\'ai 6 faces, et ce sont toutes des carrés.', 'cube', ['pyramide', 'boule', 'cylindre'], 'Pense à un dé.'],
  ['J\'ai 12 arêtes, toutes de la même longueur.', 'cube', ['pyramide', 'cylindre', 'cône'], 'Je ressemble à un dé.'],
  ['On lance un dé : c\'est moi !', 'cube', ['pavé', 'cylindre', 'cône'], 'Toutes mes faces sont pareilles.'],
  ['J\'ai 6 faces en rectangle, comme une boîte à chaussures.', 'pavé', ['pyramide', 'cylindre', 'cône'], 'Le cylindre et le cône ont des disques. Pas moi !'],
  ['J\'ai 8 sommets. Une brique me ressemble.', 'pavé', ['pyramide', 'cylindre', 'boule'], 'La pyramide n\'a que 5 sommets.'],
  ['J\'ai 5 faces : un carré et 4 triangles.', 'pyramide', ['cube', 'pavé', 'cône'], 'Le cône a une pointe, mais pas de triangle.'],
  ['J\'ai 5 sommets : 4 en bas et 1 en haut.', 'pyramide', ['cube', 'pavé', 'cylindre'], 'Le cube et le pavé ont 8 sommets.'],
  ['En Égypte, je suis très grande et très vieille.', 'pyramide', ['cône', 'cube', 'cylindre'], 'Mes faces sont des triangles.'],
  ['Je n\'ai ni face plate, ni arête, ni sommet.', 'boule', ['cylindre', 'cône', 'cube'], 'Je roule dans tous les sens.'],
  ['Je suis toute ronde, comme une bille.', 'boule', ['cylindre', 'cône', 'pavé'], 'Je roule dans tous les sens.'],
  ['J\'ai 2 faces en forme de disque.', 'cylindre', ['cône', 'boule', 'cube'], 'Le cône n\'a qu\'un seul disque.'],
  ['Je roule si on me couche. Un rondin me ressemble.', 'cylindre', ['cube', 'pavé', 'pyramide'], 'J\'ai un disque à chaque bout.'],
  ['J\'ai une pointe et un seul disque.', 'cône', ['pyramide', 'cylindre', 'boule'], 'La pyramide a une pointe, mais pas de disque.'],
  ['Je ressemble à un chapeau de fée.', 'cône', ['cylindre', 'cube', 'boule'], 'J\'ai une pointe tout en haut.'],
];
