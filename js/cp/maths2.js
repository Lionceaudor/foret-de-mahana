// Les maths du CP, la suite : la ligne des nombres, les enquêtes, le calcul posé et par étapes, les prix, les points et les chemins.
// Ici, la fabrication des questions ; les niveaux sont rangés dans maths.js.
import { rand, pick, shuffle, blocks, collection, forme, solide, diagramme, COULEURS, num, big, numOptions, cap, avec, tas, somme } from './pics.js';
import { argent } from '../argent.js';
import { chemin, dessin, ligne as trait, partie, point, tire, touche } from '../ce2/dessins.js';

const b = (x) => `<b>${x}</b>`;
const zeroA = (n) => Array.from({ length: n }, (_, k) => k);
const strip = (html) => html.replace(/<br>/g, ' ').replace(/<[^>]*>/g, '');
// Ce que la voix lit : les signes en toutes lettres, et une coupure autour des nombres (un fichier audio par morceau, pas par calcul)
const dit = (html) => strip(html).replace(/ \+ /g, ' plus ').replace(/ − /g, ' moins ').replace(/ = /g, ' égale ')
  .replace(/(\d+(?: euros)?),? (?=(?:plus|moins|égale|et|à|pour|il|donc) |c'est|\d)/g, '$1| ').replace(/(coûte|partir de|que|jusqu'à) (?=\d)/g, '$1| ').replace(/(droite|gauche|haut|bas), (?=à|en)/g, '$1| ');
const lu = (html) => ({ html, say: dit(html) });
const tirer = (n, a, z) => { const s = new Set(); while (s.size < n) s.add(rand(a, z)); return [...s]; }; // n nombres différents, de a à z

// Des cases <b></b> à remplir dans l'ordre avec les étiquettes ; aides : un indice par case
const remplir = (goal, stage, order, faux, aides, good) => ({
  say: dit(goal), goal, stage, layout: 'tiles', order: order.map(String), answer: order.join(' '),
  options: shuffle([...order, ...faux.filter((x) => !order.includes(x))]).map((x) => ({ key: String(x), html: num(x) })),
  good: lu(good), hint: (_, i = 0) => lu(aides[i]),
});

const droite = (nom, c) => forme(nom, c).replace(/rotate\([^)]*\)/, ''); // une forme qui ne penche pas

// ---------- La ligne des nombres ----------

// 11 traits ; sur(k) : ce qui est posé sur le trait k. Seuls le premier et le dernier nombre sont écrits
export const ligne = (debut, pas, sur) => `<div class="cp-ligne">${zeroA(11).map((k) => `<span>${sur(k) || ''}<small>${k % 10 ? '' : debut + k * pas}</small></span>`).join('')}</div>`;

export function surLaLigne() {
  const pas = pick([1, 1, 1, 10]), debut = pas > 1 ? 0 : 10 * rand(0, 9), k = rand(1, 9), n = debut + k * pas;
  const aide = `Pars de ${b(debut)}, et compte les traits ${pas > 1 ? `de ${b('10 en 10')}` : 'un par un'}.`;
  if (Math.random() < 0.5) {
    return {
      say: 'Sur quel nombre est la coccinelle ?', goal: 'Sur quel nombre est la coccinelle ?', stage: ligne(debut, pas, (i) => (i === k ? '<i>🐞</i>' : '')),
      options: numOptions(n, [n + pas, n - pas, debut + (10 - k) * pas]), answer: String(n), // 10 − k : compté depuis le mauvais bout
      good: lu(`La coccinelle est sur ${b(n)}.`), hint: () => lu(aide),
    };
  }
  const fleurs = shuffle(zeroA(11)).reduce((l, i) => (l.some((x) => Math.abs(x - i) < 2) ? l : [...l, i]), [k]).slice(0, 4); // assez loin pour le doigt
  return {
    say: `Touche la fleur qui est sur| ${n}.`, goal: `Touche la fleur qui est sur ${b(n)}`, options: [], touch: true, consigne: 'Touche une fleur.',
    stage: ligne(debut, pas, (i) => (fleurs.includes(i) ? `<button data-part="${debut + i * pas}" aria-label="Fleur">🌸</button>` : '')), answer: String(n),
    good: { html: `Cette fleur est sur ${b(n)}.`, say: `Cette fleur est sur| ${n}.` },
    hint: (x) => ({ html: `Cette fleur est sur ${b(x)}.<br>${aide}`, say: `Cette fleur est sur| ${x}. ${dit(aide)}` }),
  };
}

export function rebours() {
  const debut = Math.random() < 0.5 ? 10 * rand(1, 9) + rand(0, 2) : rand(5, 100), S = zeroA(5).map((k) => debut - k); // la moitié du temps, on change de dizaine
  const aide = (x) => `Juste avant ${b(x)}, il y a ${b('un de moins')}.${x % 10 ? '' : '<br>On passe à la dizaine d\'avant !'}`;
  if (Math.random() < 0.5) {
    return remplir(`Compte à l'envers, à partir de ${b(debut)}`,
      `<div class="cp-cases cp-cases--mots cp-fusee" role="group" aria-label="Le compte à rebours">🚀${num(debut)}${'<b></b>'.repeat(4)}</div>`, S.slice(1), [debut + 1],
      S.slice(0, 4).map(aide), S.map(b).join(', '));
  }
  const i = rand(1, 3), n = S[i];
  return {
    say: 'On compte à l\'envers. Quel nombre manque ?', goal: 'On compte <b>à l\'envers</b>. Quel nombre manque ?',
    stage: `<div class="cp-band">${S.slice(0, 4).map((x, k) => (k === i ? '<span class="blank">?</span>' : num(x))).join('')}</div>`,
    options: numOptions(n, [n + 10, n - 10, n + 2]), answer: String(n), fill: n,
    good: lu(S.slice(0, 4).map(b).join(', ')), hint: () => lu(aide(S[i - 1])),
  };
}

const RANGS = ['', 'premier', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième', 'septième', 'huitième', 'neuvième', 'dixième', 'onzième', 'douzième', 'treizième',
  'quatorzième', 'quinzième', 'seizième', 'dix-septième', 'dix-huitième', 'dix-neuvième', 'vingtième'];
const rang = (r) => `${r}<sup>${r > 1 ? 'e' : 'er'}</sup>`;
export const paniers = (cellule) => `<div class="cp-paniers">${zeroA(20).map((k) => cellule(k + 1)).join('')}</div>`;

export function rangs() {
  const r = rand(3, 20), aide = 'Chaque ligne a <b>5</b> paniers : le dernier de chaque ligne est le 5<sup>e</sup>, le 10<sup>e</sup>, le 15<sup>e</sup>, le 20<sup>e</sup>.';
  const say = 'Chaque ligne a 5 paniers. Le dernier de chaque ligne est le cinquième, le dixième, le quinzième, le vingtième.';
  if (Math.random() < 0.5) {
    return {
      say: `Touche le ${RANGS[r]} panier.`, goal: `Touche le ${b(rang(r))} panier`, options: [], touch: true, consigne: 'Le premier est en haut, à gauche.',
      stage: paniers((k) => `<button data-part="${k}" aria-label="Panier">🧺</button>`), answer: String(r),
      good: { html: `C'est le ${b(rang(r))} panier.`, say: `C'est le ${RANGS[r]} panier.` },
      hint: (x) => ({ html: `Celui-là, c'est le ${b(rang(+x))}.<br>${aide}`, say: `Celui-là, c'est le ${RANGS[x]}. ${say}` }),
    };
  }
  return {
    say: 'À quelle place est le lapin ?', goal: 'À quelle place est le lapin ?', stage: paniers((k) => `<i>${k === r ? '🐰' : '🧺'}</i>`),
    options: numOptions(r, [r + 1, r - 1, r + 5, r - 5], 1, 20).map((o) => ({ ...o, html: num(rang(+o.key)) })), answer: String(r),
    good: { html: `Le lapin est à la ${b(rang(r))} place.`, say: `Le lapin est à la ${RANGS[r]} place.` }, hint: () => ({ html: aide, say }),
  };
}

const MOTIFS = [[0, 1], [0, 1, 2], [0, 1, 2], [0, 1, 2, 3], [0, 0, 1], [0, 1, 1]];
export function suites() {
  const motif = pick(MOTIFS), L = motif.length, noms = shuffle(['disque', 'carré', 'rectangle', 'triangle']).slice(0, Math.max(...motif) + 1), c = shuffle(COULEURS);
  const F = noms.map((n, i) => droite(n, c[i])), at = (k) => motif[k % L], vues = 2 * L + rand(1, L); // au moins deux fois le motif
  const loin = Math.random() < 0.5, r = loin ? rand(Math.max(11, vues + 1), 20) : vues + 1, ok = noms[at(r - 1)];
  const bon = `La ${rang(r)} forme`, say = `la ${RANGS[r]} forme`;
  return {
    say: loin ? `Quelle est ${say} ?` : 'Quelle forme vient après ?', goal: loin ? `Quelle est ${b(bon.toLowerCase())} ?` : 'Quelle forme vient <b>après</b> ?',
    stage: `<div class="cp-motifs">${zeroA(vues).map((k) => `<span>${F[at(k)]}<small>${k + 1}</small></span>`).join('')}${loin ? '<span>…</span>' : '<span class="blank">?</span>'}</div>`,
    layout: 'pics', options: shuffle(noms).map((n) => ({ key: n, html: `<span class="opt-pic">${F[noms.indexOf(n)]}</span>`, correct: n === ok })), answer: ok,
    fill: loin ? undefined : F[noms.indexOf(ok)],
    good: { html: `${bon}, c'est ${b(`le ${ok}`)}.`, say: `${cap(say)}, c'est le ${ok}.` },
    hint: () => lu(`Après ${b(L)} formes, ça recommence. Continue la suite avec ton doigt${loin ? ' !' : '.'}`),
  };
}

// ---------- J'enquête ----------

const ENQUETES = [
  [['🍊', 'l\'orange'], ['🍓', 'la fraise'], ['🍌', 'la banane'], ['🍇', 'le raisin']],
  [['🐶', 'le chien'], ['🐱', 'le chat'], ['🐰', 'le lapin'], ['🐴', 'le cheval']],
  [['⚽', 'le ballon'], ['🧩', 'le puzzle'], ['🚂', 'le train'], ['🤖', 'le robot']],
  [['🍪', 'le biscuit'], ['🥐', 'le croissant'], ['🍫', 'le chocolat'], ['🍎', 'la pomme']],
];
const sansArticle = (n) => n.replace(/^(l'|le |la )/, '');
const enfants = (n, quoi) => `${b(n)} enfants ont choisi ${quoi}.`;
// Des bâtons, par paquets de 5
export const batons = (n) => `<span class="cp-batons" role="img" aria-label="${n} bâtons">${zeroA(Math.ceil(n / 5)).map((k) => `<i style="--n:${Math.min(5, n - 5 * k)}"></i>`).join('')}</span>`;
const releve = (lignes) => `<table class="cp-releve cp-cases">${lignes.map((l) => `<tr>${l.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
export const exempleReleve = () => releve([['🍊', batons(4), num(4)], ['🍓', batons(12), num(12)]]);

export function compterReponses() {
  const nuage = Math.random() < 0.5, choix = shuffle(pick(ENQUETES)).slice(0, nuage ? 3 : 4), V = nuage ? tirer(3, 3, 7) : tirer(4, 2, 14), i = rand(0, choix.length - 1), [e, nom] = choix[i];
  return {
    say: `Combien d'enfants ont choisi ${nom} ?`, goal: `Combien d'enfants ont choisi ${b(nom)} ${e} ?`,
    stage: nuage ? `<div class="cp-nuage">${shuffle(choix.flatMap(([x], k) => Array(V[k]).fill(`<i>${x}</i>`))).join('')}</div>` : releve(choix.map(([x], k) => [x, batons(V[k])])),
    options: numOptions(V[i], V, 1, 20), answer: String(V[i]), good: lu(enfants(V[i], nom)),
    hint: () => lu(nuage ? `Compte seulement ${b(nom)}, avec ton doigt.` : 'Un paquet, c\'est <b>5</b> bâtons. Compte les paquets, puis les bâtons qui restent.'),
  };
}

const TEINTES = { rouge: COULEURS[0], bleu: COULEURS[1], violet: COULEURS[3], vert: COULEURS[4] };
export function tableau() {
  if (Math.random() < 0.6) {
    const choix = shuffle(pick(ENQUETES)), V = tirer(4, 2, 13);
    return remplir('Compte les bâtons, et remplis le tableau', releve(choix.map(([e], k) => [e, batons(V[k]), '<b></b>'])), V, [],
      V.map((n, k) => `Compte les bâtons de la ligne : ${b(choix[k][1])}.<br>Un paquet, c'est 5 !`), 'Le tableau est rempli : on lit tout de suite les nombres.');
  }
  // Un tableau à double entrée : la forme et la couleur
  const [f, f2] = shuffle(['carré', 'disque', 'triangle']), C = shuffle(Object.keys(TEINTES)).slice(0, 3), i = rand(0, 1), j = rand(0, 2), formes = [f, f2], ok = `${formes[i]} ${C[j]}`;
  const opt = (n, c) => ({ key: `${n} ${c}`, html: `<span class="opt-pic">${forme(n, TEINTES[c])}</span>`, correct: `${n} ${c}` === ok, say: `le ${n} ${c}` });
  return {
    say: 'Qu\'est-ce qui va dans la case vide ?', goal: 'Qu\'est-ce qui va dans la case vide ?',
    stage: `<table class="cp-releve cp-double-entree"><tr><td></td>${C.map((c) => `<th scope="col"><i style="background:${TEINTES[c]}"></i>${c}</th>`).join('')}</tr>${formes
      .map((n, l) => `<tr><th scope="row">${n}</th>${C.map((c, k) => `<td>${l === i && k === j ? '<span class="blank">?</span>' : forme(n, TEINTES[c])}</td>`).join('')}</tr>`).join('')}</table>`,
    layout: 'pics', optSay: true, options: shuffle([opt(formes[i], C[j]), opt(formes[1 - i], C[j]), opt(formes[i], C[(j + 1) % 3]), opt(formes[1 - i], C[(j + 2) % 3])]), answer: ok,
    fill: forme(formes[i], TEINTES[C[j]]), good: lu(`C'est le ${b(ok)}.`),
    hint: () => lu(`Suis la ligne avec ton doigt : ${b(formes[i])}. Puis la colonne : ${b(C[j])}.`),
  };
}

const HAUT = 8; // le nombre de cubes de la plus grande barre
const cubes = (choix, V) => diagramme(1, HAUT, choix.map(([e], k) => [e, V[k]]));
export const exempleCubes = () => diagramme(1, 5, [['🍊', 2], ['🍓', 5], ['🍌', 3]]);

export function lireBarres() {
  const choix = shuffle(pick(ENQUETES)), V = tirer(4, 1, HAUT), stage = cubes(choix, V), kind = pick(['combien', 'combien', 'extreme', 'ecart']);
  if (kind === 'extreme') {
    const plus = Math.random() < 0.5, [e, nom] = choix[V.indexOf(Math[plus ? 'max' : 'min'](...V))], mot = plus ? 'le plus' : 'le moins';
    return {
      say: `Qu'est-ce que les enfants ont choisi ${mot} ?`, goal: `Qu'est-ce que les enfants ont choisi ${b(mot)} ?`, stage, layout: 'pics',
      options: choix.map(([x, n]) => ({ key: sansArticle(n), html: `<span class="opt-pic"><span class="pic-emoji">${x}</span></span>`, correct: x === e })), answer: sansArticle(nom),
      good: lu(`La barre la plus ${plus ? 'haute' : 'basse'}, c'est ${b(nom)}.`), hint: () => lu(`Cherche la barre la plus ${b(plus ? 'haute' : 'basse')}.`),
    };
  }
  if (kind === 'ecart') {
    const [i, j] = shuffle(zeroA(4)), [x, y] = V[i] > V[j] ? [i, j] : [j, i], d = V[x] - V[y];
    return {
      say: `Combien de cubes de plus pour ${choix[x][1]} que pour ${choix[y][1]} ?`, goal: `Combien de cubes ${b('de plus')} pour ${choix[x][1]} ${choix[x][0]} que pour ${choix[y][1]} ${choix[y][0]} ?`, stage,
      options: numOptions(d, [V[x], V[y], d + 1, d - 1], 1, 16), answer: String(d),
      good: lu(`${V[x]} − ${V[y]} = ${b(d)}`), hint: () => lu('Regarde les deux barres : compte seulement les cubes qui <b>dépassent</b>.'),
    };
  }
  const k = rand(0, 3), n = V[k], [e, nom] = choix[k];
  return {
    say: `Combien d'enfants ont choisi ${nom} ?`, goal: `Combien d'enfants ont choisi ${b(nom)} ${e} ?`, stage,
    options: numOptions(n, V, 1, HAUT), answer: String(n), good: lu(n > 1 ? enfants(n, nom) : `${b('1 seul')} enfant a choisi ${nom}.`),
    hint: () => lu('Un cube, c\'est <b>un enfant</b>. Compte les cubes de la barre, ou lis le nombre à gauche.'),
  };
}

export function monterBarres() {
  const choix = shuffle(pick(ENQUETES)).slice(0, 3), V = tirer(3, 1, HAUT);
  return {
    say: 'Fais monter les barres : un cube pour chaque enfant.', goal: 'Fais monter les barres : <b>un cube</b> pour chaque enfant', options: [],
    stage: diagramme(1, HAUT, choix.map(([e], k) => [`${e}${b(V[k])}`, [k]])), order: V.map(String), answer: V.join(' '), monter: { max: HAUT, pas: 1 },
    good: lu('Chaque enfant a son cube !'), hint: (_, i = 0) => lu(`Regarde le nombre sous la barre : il faut ${b(`${V[i]} cube${V[i] > 1 ? 's' : ''}`)}.`),
  };
}

// ---------- Calculer ----------

const PARTS = [['🍪', 'biscuits', 'un biscuit'], ['🍓', 'fraises', 'une fraise'], ['🎈', 'ballons', 'un ballon'], ['🥕', 'carottes', 'une carotte']];
export function part() {
  const [e, quoi, un] = pick(PARTS), parts = rand(2, 5), each = rand(2, Math.min(6, Math.floor(20 / parts))), n = parts * each;
  return {
    say: `Il y a ${n} ${quoi}. On les partage entre ${parts} enfants. Combien pour chacun ?`, goal: `${b(n)} ${quoi} pour ${b(parts)} enfants. Combien pour chacun ?`,
    stage: `<div class="cp-part">${collection(n, e)}<span>${'🧒'.repeat(parts)}</span></div>`,
    options: numOptions(each, [parts, n - parts, n], 1, 30), answer: String(each),
    good: { html: `${b(each)} ${quoi} pour chacun !<div class="cp-double">${`<span>${e.repeat(each)}</span>`.repeat(parts)}</div>`, say: `${each} ${quoi} pour chacun.` },
    hint: () => lu(`Donne ${b(un)} à chaque enfant. Puis recommence, jusqu'au bout !`),
  };
}

export function passer() {
  const u = rand(2, 9), c = rand(11 - u, 9), n = 10 * rand(1, 8) + u, x = 10 - u, y = c - x, rond = n + x;
  if (x === y) return passer();
  return remplir(`${b(`${n} + ${c}`)} : passe par ${b(rond)}`,
    `<div class="cp-cases cp-sauts" role="group" aria-label="${n} plus ${c}"><span>${n}</span><i>+<b></b></i><span>${rond}</span><i>+<b></b></i><b></b></div>`, [x, y, n + c], [rond + c],
    [`Combien faut-il ajouter à ${b(n)} pour aller à ${b(rond)} ?`, `Il fallait ajouter ${b(c)}. Tu as déjà ajouté ${b(x)}. Combien reste-t-il ?`, `${rond} + ${y}, c'est facile !`],
    `${n} + ${x} = ${rond}, et ${rond} + ${y} = ${b(n + c)}`);
}

export function casser() {
  const d = rand(2, 10), u = rand(1, 9), n = 10 * d, ans = n - u;
  return {
    say: `${n}| moins ${u} ?`, goal: 'Casse une dizaine pour enlever les unités',
    stage: `<div class="cp-calc">${num(n)}<span class="cp-op">−</span>${num(u)}<span class="cp-op">=</span><span class="blank">?</span></div>${d < 7 ? blocks(d - 1, 10, 'blocks--small') : ''}`,
    options: numOptions(ans, [n - 10 + u, ans + 10, ans - 10, n + u]), answer: String(ans), fill: ans,
    good: lu(`${n}, c'est ${n - 10} et 10.<br>10 − ${u} = ${10 - u}, donc ${n} − ${u} = ${b(ans)}`),
    hint: () => lu(`${n}, c'est ${b(`${n - 10} et 10`)}. Enlève ${b(u)} à la dizaine que tu as cassée.`),
  };
}

export function grandeMoitie() {
  const d = 20 * rand(1, 4), u = 2 * rand(1, 4), n = d + u;
  return remplir(`La moitié de ${b(n)} ?`,
    `<div class="cp-cases cp-moitie" role="group" aria-label="La moitié de ${n}"><span>${n}</span><p><span>${d}</span>↓<b></b></p><p><span>${u}</span>↓<b></b></p><p><small>en tout</small><b></b></p></div>`, [d / 2, u / 2, n / 2], [d / 2 + u],
    [`Coupe ${b(n)} en ${d} et ${u}. La moitié de ${b(d)}, c'est combien ?`, `La moitié de ${b(u)}, c'est combien ?`, `Ajoute les deux moitiés : ${b(`${d / 2} + ${u / 2}`)}`],
    `La moitié de ${n}, c'est ${b(n / 2)}.`);
}

// Le dessin d'une addition posée ; plein : déjà remplie, pour la leçon
export function addition(x, y, plein) {
  const [d, u] = [Math.floor(x / 10), x % 10], [e, v] = [Math.floor(y / 10), y % 10], ret = u + v > 9, s = x + y;
  const kase = (cls, i, n) => `<b class="${cls}" data-i="${i}">${plein ? n : ''}</b>`;
  const colonne = (aide, a, c, res) => `<span><span>${aide}</span><span>${a}</span><span>${c}</span>${res}</span>`;
  return `<div class="cp-cases ce2-posee" role="group" aria-label="${x} plus ${y}"><span>+</span>${colonne(ret ? kase('is-haut', 1, 1) : '', d, e || '', kase('is-res', ret ? 2 : 1, Math.floor(s / 10)))}${colonne('', u, v, kase('is-res', 0, s % 10))}</div>`;
}
export function posee() {
  const x = rand(11, 78), y = Math.random() < 0.25 ? rand(2, 9) : rand(11, 78), u = (x % 10) + (y % 10), s = x + y, ret = u > 9, d = Math.floor(x / 10), e = Math.floor(y / 10);
  if (s > 99 || !(x % 10) || !(y % 10) || (!ret && Math.random() < 0.5)) return posee(); // plus souvent avec une retenue
  const order = [s % 10, ...(ret ? [1] : []), Math.floor(s / 10)].map(String);
  return {
    say: `Calcule ${x}| plus ${y}. Commence par les unités.`, short: `${x}| plus ${y}.`, goal: 'Commence par les <b>unités</b>, à droite', stage: addition(x, y),
    layout: 'chiffres', order, options: zeroA(10).map((k) => ({ key: String(k), html: num(k) })), answer: String(s),
    good: lu(`${x} + ${y} = ${b(s)}`),
    hint: (_, i = 0) => lu([
      `Les unités : ${b(`${x % 10} + ${y % 10}`)}.${ret ? `<br>Ça fait ${u} : écris les unités, ${b(u - 10)}.` : ''}`,
      ...(ret ? [`${u}, c'est 1 dizaine et ${u - 10} unités. Écris ${b(1)} en haut des dizaines.`] : []),
      `Les dizaines : ${b(`${ret ? '1 + ' : ''}${d}${e ? ` + ${e}` : ''}`)}.`,
    ][i]),
  };
}

// ---------- Mesurer ----------

const UNITES = { cm: 'centimètres', m: 'mètres' };
const TAILLES = [
  ['🖍️', 'le crayon', 10, 'cm'], ['🐞', 'la coccinelle', 1, 'cm'], ['🍌', 'la banane', 20, 'cm'], ['🥕', 'la carotte', 15, 'cm'], ['🐭', 'la souris', 8, 'cm'], ['🎒', 'le sac', 40, 'cm'], ['👶', 'le bébé', 50, 'cm'],
  ['🚌', 'le bus', 10, 'm'], ['🦒', 'la girafe', 5, 'm'], ['🌳', 'l\'arbre', 8, 'm'], ['🚗', 'la voiture', 4, 'm'], ['🏠', 'la maison', 7, 'm'], ['🛏️', 'le lit', 2, 'm'], ['🐳', 'la baleine', 20, 'm'],
];
export function metre() {
  const [e, nom, n, u] = pick(TAILLES), autre = u === 'm' ? 'cm' : 'm', dire = (k, x) => `${k} ${k > 1 ? UNITES[x] : UNITES[x].slice(0, -1)}`;
  const base = {
    layout: 'mots', optSay: true, stage: `<div class="cp-pic"><span class="pic-emoji">${e}</span></div>`,
    good: lu(`${cap(nom)} mesure ${b(dire(n, u))}.`),
    hint: () => lu('Un <b>centimètre</b>, c\'est petit, comme la largeur de ton doigt.<br>Un <b>mètre</b>, c\'est grand, comme un très grand pas.'),
  };
  if (Math.random() < 0.5) {
    return { ...base, say: `${cap(nom)} mesure ${n}…| centimètres, ou mètres ?`, goal: `${cap(nom)} mesure ${b(`${n}…`)}`,
      options: ['cm', 'm'].map((x) => ({ key: UNITES[x], html: num(x), correct: x === u, say: UNITES[x] })), answer: UNITES[u] };
  }
  const opt = (k, x) => ({ key: `${k} ${x}`, html: `<span class="cp-unite">${num(k)} ${x}</span>`, correct: k === n && x === u, say: dire(k, x) });
  return { ...base, say: `Combien mesure ${nom} ?`, goal: `Combien mesure ${b(nom)} ?`, options: shuffle([opt(n, u), opt(n, autre), opt(n < 10 ? 90 : 1, u)]), answer: `${n} ${u}` };
}

// Un objet et ses prix possibles, en euros
const ARTICLES = [['⚽', 'le ballon', 6, 20], ['📖', 'le livre', 5, 20], ['🧩', 'le puzzle', 8, 30], ['🤖', 'le robot', 15, 60], ['🚂', 'le train', 20, 80], ['🎒', 'le sac', 15, 60],
  ['🧣', 'l\'écharpe', 8, 30], ['🎨', 'la peinture', 5, 25], ['🚲', 'le vélo', 60, 99], ['👕', 'le tee-shirt', 6, 25], ['🥁', 'le tambour', 12, 50]];
const etiquette = (e, prix) => `<span class="cp-saison cp-prix">${e}<b>${prix} €</b></span>`;
export const exemplePrix = () => `<div class="cp-examples">${etiquette('📖', 9)}${etiquette('🤖', 34)}</div>`;
export function prix() {
  const A = shuffle(ARTICLES).slice(0, 4).map(([e, nom, a, z]) => ({ e, nom, p: rand(a, z) })).sort((x, y) => x.p - y.p);
  if (new Set(A.map((x) => x.p)).size < 4) return prix();
  const plus = Math.random() < 0.5, mot = plus ? 'plus' : 'moins', ref = Math.random() < 0.5 ? A[plus ? 2 : 1] : null, ok = A[plus ? 3 : 0];
  const options = shuffle(A.filter((x) => x !== ref)).map((x) => ({ key: sansArticle(x.nom), html: `<span class="opt-pic">${etiquette(x.e, x.p)}</span>`, correct: x === ok }));
  const base = { layout: 'pics', options, answer: sansArticle(ok.nom) };
  if (!ref) {
    return { ...base, say: `Touche l'objet le ${mot} cher.`, goal: `Touche l'objet le ${b(`${mot} cher`)}`, stage: '',
      good: lu(`${b(`${ok.p} euros`)}, c'est le prix le plus ${plus ? 'grand' : 'petit'}.`), hint: () => lu(`Cherche le ${plus ? 'plus grand' : 'plus petit'} nombre. Regarde d'abord les dizaines !`) };
  }
  return { ...base, say: `Qu'est-ce qui coûte ${mot} cher que ${ref.nom} ?`, goal: `Qu'est-ce qui coûte ${b(`${mot} cher`)} que ${ref.nom} ?`, stage: `<div class="cp-big">${etiquette(ref.e, ref.p)}</div>`,
    good: lu(`${b(`${ok.p} euros`)}, c'est ${mot} que ${b(`${ref.p} euros`)}.`), hint: () => lu(`${cap(ref.nom)} coûte ${b(`${ref.p} euros`)}. Cherche un nombre plus ${plus ? 'grand' : 'petit'}.`) };
}

export function payer() {
  const total = rand(6, 39), bon = [];
  let reste = total;
  for (const v of [10, 5, 2, 1]) for (; reste >= v; reste -= v) bon.push(v);
  if (bon.length < 2) return payer();
  const l = [...bon.map((v) => [v, 'data-ok']), ...zeroA(3).map(() => [pick([10, 5, 2, 1]), ''])].sort((x, y) => y[0] - x[0]);
  return {
    say: `Prépare| ${total} euros.`, short: `${total} euros.`, goal: 'Prépare cette somme', stage: big(avec('€', [{ html: num(total) }])[0].html), options: [], answer: String(total),
    tray: l.map(([v, ok]) => `<button class="poser" data-v="${v}" ${ok} aria-pressed="false">${argent(100 * v)}</button>`).join(''),
    good: { html: `${bon.join(' + ')} = ${b(total)} euros`, say: `Ça fait| ${total} euros.` },
    hint: (x) => ({ html: `Tu as pris ${b(`${x} euros`)} : ${+x < total ? 'ce n\'est pas assez' : 'c\'est trop'}.<br>Prends d'abord les billets de 10.`,
      say: `Tu as pris| ${x} euros.| ${+x < total ? 'Ce n\'est pas assez' : 'C\'est trop'}. Prends d'abord les billets de 10.` }),
  };
}

export function rendre() {
  const billet = pick([5, 10, 10, 20, 20]), r = rand(1, billet > 10 ? 9 : billet - 1), p = billet - r, [e, nom] = pick([['🥕', 'les carottes'], ['🍓', 'les fraises'], ['🌻', 'les fleurs'], ['🍅', 'les tomates']]);
  return {
    say: `${cap(nom)} coûtent ${p} euros. Tu donnes un billet de ${billet} euros. Combien te rend-on ?`, goal: 'Combien te rend-on ?',
    stage: `<div class="cp-achat">${etiquette(e, p)}<span><small>tu donnes</small>${tas([billet])}</span></div>`,
    options: avec('€', numOptions(r, [p, billet, r + 1, r - 1], 1, 20)), answer: String(r),
    good: { html: `${p} + ${b(r)} = ${billet} : on te rend ${b(`${r} euros`.replace(/^1 euros/, '1 euro'))}.`, say: `${p}| plus ${r}| égale ${billet}. On te rend| ${r} euro${r > 1 ? 's' : ''}.` },
    hint: () => lu(`Pars de ${b(p)} et avance jusqu'à ${b(billet)}. De combien as-tu avancé ?`),
  };
}

// ---------- Formes et places ----------

const FACES = { cube: 'carré', 'pavé': 'rectangle' };
const nFormes = (n, f, c = COULEURS[1]) => `<span class="cp-faces">${droite(f, c).repeat(n)}</span>`;
const JEU_FACES = Object.keys(FACES).flatMap((s) => [['nombre', s], ['forme', s], ['pieces', s], ['quel', s], ...[1, 2, 3, 4, 5].map((k) => ['manque', s, k])]);
export function faces(pioche = []) {
  const [kind, s, k] = tire(pioche, JEU_FACES), f = FACES[s], pic = `<div class="cp-pic">${solide(s)}</div>`;
  const good = lu(`Un ${s} a ${b('6 faces')} : ${s === 'cube' ? 'ce sont des carrés' : 'ce sont des rectangles'}.`);
  const compte = () => lu('Compte bien : dessus, dessous, devant, derrière, et les deux côtés.');
  const dessins = (l, layout = 'pics') => ({ layout, options: shuffle(l).map(([key, html]) => ({ key, html: `<span class="opt-pic">${html}</span>`, correct: key === l[0][0] })), answer: l[0][0] });
  if (kind === 'nombre') return { say: `Combien de faces a un ${s} ?`, goal: `Combien de ${b('faces')} a un ${s} ?`, stage: pic, options: numOptions(6, [3, 4, 8], 1, 9), answer: '6', good, hint: compte };
  if (kind === 'manque') {
    return { say: `On fabrique un ${s}. On a déjà ${k} face${k > 1 ? 's' : ''}. Combien de faces manque-t-il ?`, goal: `On fabrique un ${s}. Combien de faces ${b('manque-t-il')} ?`, stage: big(nFormes(k, f)),
      options: numOptions(6 - k, [k, 4 - k, 8 - k], 1, 9), answer: String(6 - k), good: lu(`Il faut 6 faces : ${k} + ${b(6 - k)} = 6`), hint: () => lu(`Un ${s} a ${b('6 faces')} en tout.`) };
  }
  const autres = ['disque', 'triangle', f === 'carré' ? 'rectangle' : 'carré'];
  if (kind === 'forme') {
    return { say: `Quelle forme ont les faces du ${s} ?`, goal: `Quelle forme ont les ${b('faces')} du ${s} ?`, stage: pic, good, ...dessins([f, ...autres].map((n) => [n, nFormes(1, n)])),
      hint: () => lu(s === 'cube' ? 'Pense à un dé : tous les côtés sont pareils.' : 'Pense à une boîte à chaussures : elle est plus longue que haute.') };
  }
  if (kind === 'pieces') {
    return { say: `Avec quelles pièces fabrique-t-on un ${s} ?`, goal: `Avec quelles pièces fabrique-t-on un ${s} ?`, stage: pic, good, ...dessins([[6, f], [4, f], [6, autres[2]], [6, 'triangle']].map(([n, x]) => [`${n} ${x}s`, nFormes(n, x)])), hint: compte };
  }
  return { say: `J'ai 6 faces : ce sont des ${f}s. Qui suis-je ?`, goal: `J'ai 6 faces : ce sont des ${b(`${f}s`)}. Qui suis-je ?`, stage: big(nFormes(6, f)), good, ...dessins([s, s === 'cube' ? 'pavé' : 'cube', 'boule', 'cône'].map((n) => [n, solide(n)])),
    hint: (x) => lu(/boule|cône/.test(x) ? 'Celui-là a un côté tout rond : il roule !' : `Regarde bien ses faces : est-ce que ce sont des ${f}s ?`) };
}

const PAS = 50, au = ([x, y]) => [25 + PAS * x, 25 + PAS * y]; // les points d'un quadrillage
const grille = (w, h) => trait(zeroA(w).map((x) => `M${au([x, 0])}L${au([x, h - 1])}`).join('') + zeroA(h).map((y) => `M${au([0, y])}L${au([w - 1, y])}`).join(''), 'geo-grille');
const surLigne = ([a, z, m]) => (z[0] - a[0]) * (m[1] - a[1]) === (z[1] - a[1]) * (m[0] - a[0]);
export const troisPoints = (l) => dessin(150, 150, `${surLigne(l) ? trait(`M${au(l[0])}L${au(l[1])}`, 'geo-axe geo-vu') : ''}${l.map((p) => point(au(p), 10)).join('')}`);

export function points() {
  if (Math.random() < 0.5) { // trois points alignés, et trois dessins où celui du milieu est bien à côté
    const bouts = shuffle([[[0, 0], [2, 2]], [[0, 2], [2, 0]], [[0, 1], [2, 1]], [[1, 0], [1, 2]]]), cote = [[1, 0], [0, 1], [2, 1], [1, 2]];
    const dessins = bouts.map((l, i) => [...l, i ? pick(cote.filter((p) => !surLigne([...l, p]) && !l.some((q) => q[0] === p[0] && q[1] === p[1]))) : [1, 1]]);
    return {
      say: 'Touche le dessin où les trois points sont alignés.', goal: 'Touche le dessin où les 3 points sont <b>alignés</b>', stage: '', layout: 'pics',
      options: shuffle(dessins.map((l, i) => ({ key: 'abcd'[i], html: `<span class="opt-pic">${troisPoints(l)}</span>`, correct: !i }))), answer: 'a', variante: JSON.stringify(dessins),
      good: lu('Ces trois points sont <b>alignés</b> : on peut les relier d\'un seul trait droit.'), hint: () => lu('Imagine une règle : est-ce qu\'elle passe par les trois points ?'),
    };
  }
  const W = 5, H = 4, w = rand(1, 3), h = rand(1, 3), x = rand(0, W - 1 - w), y = rand(0, H - 1 - h), nom = w === h ? 'carré' : 'rectangle';
  const tour = rand(0, 3), coins = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], [p, q, r, ok] = [...coins.slice(tour), ...coins.slice(0, tour)];
  const loin = (c) => Math.abs(c[0] - ok[0]) + Math.abs(c[1] - ok[1]);
  const faux = shuffle(zeroA(W * H).map((k) => [k % W, Math.floor(k / W)]).filter((c) => loin(c) && loin(c) < 3 && !surLigne([p, q, c]) && !surLigne([q, r, c]))).slice(0, 3);
  return {
    say: `Touche le point qui termine le ${nom}.`, goal: `Touche le point qui termine le ${b(nom)}`, options: [], touch: true, consigne: 'Touche un point orange.', answer: ok.join('-'),
    stage: `<div class="cp-quadrillage">${dessin(PAS * W, PAS * H, `${grille(W, H)}${shuffle([ok, ...faux]).map((c) => partie(c.join('-'), 'Point', `<path class="geo-essai" d="${chemin([p, q, r, c].map(au))}"/>${touche(au(c))}`)).join('')}${trait(chemin([p, q, r].map(au), false))}${[p, q, r].map((c) => point(au(c), 5)).join('')}`)}</div>`,
    good: lu(`Le ${b(nom)} est fermé : il a 4 côtés.`), hint: () => lu('Suis les lignes du quadrillage : les côtés vont tout droit.'),
  };
}

const FLECHES = { '→': [0, 1, 'à droite'], '←': [0, -1, 'à gauche'], '↓': [1, 0, 'en bas'], '↑': [-1, 0, 'en haut'] }, COTE = 4;
const arrivee = (depart, code) => code.reduce(([l, c], f) => [l + FLECHES[f][0], c + FLECHES[f][1]], depart);
const dedans = (depart, code) => code.every((_, i) => arrivee(depart, code.slice(0, i + 1)).every((x) => x >= 0 && x < COTE));
export const fleches = (code) => `<span class="cp-fleches" role="img" aria-label="${code.map((f) => FLECHES[f][2]).join(', ')}">${code.map((f) => `<i>${f}</i>`).join('')}</span>`;
// Deux ou trois lignes droites, sans revenir en arrière
function codeAuHasard(depart) {
  for (;;) {
    const [v, h] = [pick(['↑', '↓']), pick(['←', '→'])], [s, t] = shuffle([v, h]), code = [...Array(rand(1, 2)).fill(s), ...Array(rand(1, 3)).fill(t), ...(Math.random() < 0.3 ? [s] : [])];
    if (code.length > 2 && code.length < 6 && dedans(depart, code)) return code;
  }
}
export const terrain = (cellule) => `<div class="cp-terrain">${zeroA(COTE * COTE).map((k) => cellule(Math.floor(k / COTE), k % COTE)).join('')}</div>`;

export function deplacement() {
  const depart = [rand(0, COTE - 1), rand(0, COTE - 1)], code = codeAuHasard(depart), fin = String(arrivee(depart, code)), ici = (l, c, x) => String([l, c]) === String(x);
  const mots = code.map((f) => FLECHES[f][2]).join(', '), good = { html: `Une case à chaque flèche : ${mots}.`, say: `Une case à chaque flèche :| ${dit(mots)}.` };
  if (Math.random() < 0.5) {
    return {
      say: 'Le lapin suit les flèches. Touche la case où il arrive.', short: 'Où arrive le lapin ?', goal: 'Touche la case où arrive le lapin', options: [], touch: true, consigne: 'Une flèche, c\'est une case.', answer: fin,
      stage: fleches(code) + terrain((l, c) => (ici(l, c, depart) ? '<i>🐰</i>' : `<button data-part="${l},${c}" aria-label="Ligne ${l + 1}, colonne ${c + 1}"></button>`)),
      good, hint: () => ({ html: `Pose ton doigt sur le lapin, et avance d'une case à chaque flèche : ${mots}.`, say: `Pose ton doigt sur le lapin, et avance d'une case à chaque flèche :| ${dit(mots)}.` }),
    };
  }
  const codes = [code], passe = (c) => c.some((_, i) => String(arrivee(depart, c.slice(0, i + 1))) === fin); // un faux chemin ne passe pas du tout par la carotte
  while (codes.length < 3) { const c = codeAuHasard(depart); if (!passe(c) && !codes.some((x) => x.join() === c.join())) codes.push(c); }
  return {
    say: 'Quel chemin mène le lapin à la carotte ?', goal: 'Quel chemin mène le lapin à la carotte ?', layout: 'one',
    stage: terrain((l, c) => `<i>${ici(l, c, depart) ? '🐰' : ici(l, c, fin) ? '🥕' : ''}</i>`),
    options: shuffle(codes).map((c) => ({ key: c.join(''), html: fleches(c), correct: c === code })), answer: code.join(''),
    good, hint: (x) => { const va = [...x].map((f) => FLECHES[f][2]).join(', '), suite = 'Essaie-le avec ton doigt : il n\'arrive pas à la carotte !';
      return { html: `Ce chemin va ${va}.<br>${suite}`, say: `Ce chemin va| ${dit(va)}. ${suite}` }; },
  };
}
