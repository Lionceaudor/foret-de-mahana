// Le Port des Centaines (CE1) : les nombres jusqu'à 1 000, leur ordre, les rangs et la parité.
// D'après le programme de mathématiques du cycle 2 (2024). Reprend les dessins de la Montagne des Nombres.
import { enLettres, pick, rand, shuffle } from '../cp/pics.js';
import { b, blocs, calc, chiffres, grand, ligne, liste, plural, somme, valeurs } from '../ce2/nombres.js';
import { LECTURE, SIGNES } from '../ce2/mesures.js';
import { kase, question, reponses } from '../ce2/cases.js';
import { carte, fiche, niveaux, quatre } from './outils.js';

export const CHAPTERS = [
  { id: 'cent', emoji: '📦', title: 'Cent, dix, un', subtitle: 'Charger les caisses du bateau' },
  { id: 'ordre', emoji: '🧭', title: 'Du plus petit au plus grand', subtitle: 'Comparer, ranger, placer' },
  { id: 'rang', emoji: '🛶', title: 'Chacun son rang', subtitle: 'Premier, vingtième, pair, impair' },
];

const RANGS = ['unité', 'dizaine', 'centaine'];
const mot = (n) => `<span class="cp-word cp-word--opt">${n}</span>`;

// Un nombre à 3 chiffres, avec un zéro une fois sur trois : c'est lui, le piège
function nombre3() {
  const c = [rand(1, 9), rand(1, 9), rand(1, 9)];
  if (Math.random() < 0.35) c[rand(0, 1)] = 0;
  return c[0] + 10 * c[1] + 100 * c[2];
}
// Deux chiffres échangés, un zéro oublié, puis les voisins
function pieges(n) {
  const [u, d, c] = chiffres(n);
  return [...shuffle([[c, u, d], [d, c, u], [u, d, c]].map(([x, y, z]) => 100 * x + 10 * y + z)), Number(String(n).replace('0', '')), n + 10, n - 10, n + 100, n - 1].filter((x) => x > 9 && x < 1000);
}

// ---------- Cent, dix, un ----------

const VAUT = 'Une plaque vaut <b>100</b>, une barre <b>10</b>, un petit cube <b>1</b>.';
function compter() {
  const c = [rand(1, 9), rand(1, 6), rand(1, 5)];
  if (Math.random() < 0.4) c[rand(0, 1)] = 0;
  const n = c[0] + 10 * c[1] + 100 * c[2];
  return quatre('Quel est ce nombre ?', blocs(n), n, pieges(n), `${VAUT}${c.includes(0) ? '<br>S\'il manque une sorte, écris un <b>0</b> à sa place.' : ''}`, `${somme(n)} = ${b(n)}`);
}

// 17 unités, 8 dizaines et 2 centaines : une sorte dépasse dix
function echanger() {
  const i = rand(0, 1), c = [rand(1, 9), rand(1, 8), rand(1, 7)];
  c[i] = rand(11, i ? 16 : 19);
  const n = c[0] + 10 * c[1] + 100 * c[2], trop = plural(c[i], RANGS[i]);
  return quatre('Quel est ce nombre ?', carte(mot(liste(shuffle(c.map((x, k) => plural(x, RANGS[k])))))), n, shuffle([n - 10 ** (i + 1), n + 10 ** (i + 1), n - 10 * 10 ** (1 - i), n + 10, n + 100]).filter((x) => x > 0 && x < 1000),
    `10 ${RANGS[i]}s, c'est <b>1 ${RANGS[i + 1]}</b>. Alors ${trop}, c'est <b>1 ${RANGS[i + 1]}</b> et ${plural(c[i] - 10, RANGS[i])}.`, `${[2, 1, 0].map((k) => c[k] * 10 ** k).join(' + ')} = ${b(n)}`);
}

function lettres() {
  const n = nombre3(), good = `${b(n)} s'écrit <b>${enLettres(n)}</b>.`;
  if (Math.random() < 0.5) return quatre('Écris ce nombre en chiffres.', carte(mot(enLettres(n))), n, pieges(n), 'Cherche les <b>centaines</b>. Puis lis la suite : il faut <b>3 chiffres</b>.', good);
  const q = quatre('Lis ce nombre.', grand(`<span class="cp-num">${n}</span>`), n, pieges(n).filter((x) => x > 99), `Le premier chiffre, ce sont les centaines : <b>${enLettres(n - (n % 100))}</b>…`, good, { layout: 'words' });
  return { ...q, options: q.options.map((o) => ({ ...o, html: mot(enLettres(Number(o.key))) })) };
}

function place() {
  const n = Number(shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).join('')), c = chiffres(n), i = rand(0, 2), stage = grand(`<span class="cp-num">${n}</span>`), v = c[i] * 10 ** i;
  const good = `Dans ${b(n)}, le ${c[i]} est le chiffre des ${RANGS[i]}s : il vaut ${b(v)}.`, hint = 'De droite à gauche : les <b>unités</b>, les <b>dizaines</b>, puis les <b>centaines</b>.';
  const type = pick(['chiffre', 'valeur', 'combien']);
  if (type === 'chiffre') return quatre(`Quel est le chiffre des <b>${RANGS[i]}s</b> ?`, stage, c[i], [c[0], c[1], c[2], (c[i] % 9) + 1, ((c[i] + 1) % 9) + 1, ((c[i] + 2) % 9) + 1], hint, good);
  if (type === 'valeur') return quatre(`Combien vaut le chiffre <b>${c[i]}</b> ?`, stage, v, [1, 10, 100].map((x) => c[i] * x).concat(n), hint, good);
  const r = Math.floor(n / 10);
  return quatre('Combien de <b>dizaines</b> en tout dans ce nombre ?', stage, r, [c[1], c[2], n % 100, r + 10], 'Compte <b>toutes</b> les dizaines : dans 1 centaine, il y en a déjà 10.', `${b(n)}, c'est <b>${r} dizaines</b> et ${plural(c[0], 'unité')}.`);
}

const plus = (xs) => xs.flatMap((x, i) => (i ? ['+', x] : [x]));
function decomposer() {
  const n = nombre3(), parts = valeurs(n), type = pick(['somme', 'trou', 'fois']);
  if (type === 'somme') return quatre('Quel est ce nombre ?', calc(...plus(shuffle(parts)), '=', '?'), n, pieges(n), 'Range d\'abord : centaines, dizaines, unités. S\'il en manque, écris <b>0</b>.', `${somme(n)} = ${b(n)}`, { fill: n });
  if (type === 'trou') {
    const i = rand(0, parts.length - 1), v = parts[i], c = Number(String(v)[0]);
    return quatre('Trouve ce qui manque.', calc(n, '=', ...plus(parts.map((x, j) => (j === i ? '?' : x)))), v, [c, c * 10, c * 100, v + 10, v + 1], `Lis ${b(n)} chiffre par chiffre. Lequel n'est pas encore compté ? Combien vaut-il ?`, `${b(n)} = ${somme(n)}`, { fill: v });
  }
  const facteurs = parts.map((v) => `(${String(v)[0]} × ${10 ** (String(v).length - 1)})`).join(' + ');
  return quatre('Quel est ce nombre ?', carte(mot(facteurs)), n, pieges(n), `Calcule chaque parenthèse : ${somme(n)}.`, `${facteurs} = ${b(n)}`);
}

// ---------- Du plus petit au plus grand ----------

const voisins = (n) => [...new Set(pieges(n).filter((x) => x > 99 && x !== n))];

function comparer() {
  const n = nombre3(), autre = Math.random() < 0.15 ? n : pick([...voisins(n), rand(50, 99)]);
  const g = Math.random() < 0.3 ? [n, somme(n)] : [n, String(n)], [x, y] = shuffle([g, [autre, String(autre)]]), s = String(Math.sign(x[0] - y[0]));
  return {
    ...quatre('Mets le bon signe.', `<div class="cp-calc"><span class="ce2-mesure">${x[1]}</span><span class="blank blank--sign">?</span><span class="ce2-mesure">${y[1]}</span></div>`, s, [],
      `${g[1].includes('+') ? `${g[1]} = ${b(n)}. ` : ''}Compare d'abord les <b>centaines</b>. Si elles sont pareilles, compare les dizaines, puis les unités.`, `${x[1]} est <b>${LECTURE[s]}</b> ${y[1]}.`),
    options: ['-1', '0', '1'].map((k) => ({ key: k, html: `<span class="cp-sign">${SIGNES[k]}</span>`, correct: k === s })), layout: 'three', fill: SIGNES[s],
  };
}

// Cinq nombres à ranger, comme 234, 243, 239, 300 et 229
function ranger() {
  const n = nombre3(), croissant = Math.random() < 0.6, ns = [n];
  for (const x of [...voisins(n), n + 1, n + 20, n - 2, n - 20, n + 2]) if (ns.length < 5 && x > 99 && x < 1000 && !ns.includes(x)) ns.push(x);
  const order = ns.sort((x, y) => (croissant ? x - y : y - x)).map(String), melanges = shuffle(order);
  return {
    say: '', goal: croissant ? 'Range du plus <b>petit</b> au plus <b>grand</b>.' : 'Range du plus <b>grand</b> au plus <b>petit</b>.', order, answer: order.join(' '), layout: 'tiles',
    stage: `<div class="cp-cases cp-cases--mots" role="group" aria-label="À ranger : ${liste(melanges)}" aria-live="polite">${order.map((_, i) => kase(i)).join('')}</div>`,
    options: melanges.map((x) => ({ key: x, html: mot(x) })), good: { html: `<b>${order.join(croissant ? ' &lt; ' : ' &gt; ')}</b>` },
    hint: () => ({ html: `Cherche le plus <b>${croissant ? 'petit' : 'grand'}</b> de ceux qui restent. Regarde d'abord les centaines.` }),
  };
}

// Une bande de nombres, avec deux trous à la suite : on passe souvent une dizaine ou une centaine
function bandeNombres() {
  const pas = pick([1, 1, 10, 100]), i = rand(1, 3), pivot = 100 * rand(pas === 100 ? 5 : 2, 9), de = pas === 100 ? rand(1, 4) * 100 + rand(0, 9) * 10 + rand(0, 9) : (pas === 1 && Math.random() < 0.5 ? pivot - 10 * rand(1, 9) : pivot + (pas === 10 ? rand(0, 9) : 0)) - pas * (i + 1);
  const ns = Array.from({ length: 6 }, (_, k) => de + k * pas), order = [ns[i], ns[i + 1]];
  return question(`Complète. On avance de <b>${pas}</b> en <b>${pas}</b>.`, `<ol class="ce1-bande cp-cases">${ns.map((x, k) => `<li>${k === i || k === i + 1 ? kase(k - i) : x}</li>`).join('')}</ol>`,
    order, reponses(order, [order[1] + 10 * pas, order[0] - 10 * pas, order[1] + (pas === 1 ? 10 : 1), order[0] - 1].filter((x) => x < 1000)), [`Juste après ${ns[i - 1]} : ajoute ${b(pas)}.`, `Encore ${b(pas)} de plus.`], `${ns.slice(i - 1, i + 3).join(', ')} : on ajoute ${b(pas)} à chaque pas.`);
}

function graduee() {
  const pas = pick([1, 10, 100]), de = pas === 100 ? 0 : 10 * pas * rand(1, pas === 10 ? 8 : 98), k = rand(1, 9), n = de + k * pas;
  return quatre('Quel nombre montre la flèche ?', ligne(de, pas, k), n, shuffle([n + pas, n - pas, n + 2 * pas, n - 2 * pas, de + k]).filter((x) => x >= de && x <= de + 10 * pas),
    `De ${de} à ${de + 10 * pas}, il y a <b>10 pas</b> : chaque pas vaut ${b(pas)}.`, `De ${pas} en ${pas}, on arrive à ${b(n)}.`);
}

function encadrer() {
  const r = pick([10, 100]), n = r * rand(100 / r, 990 / r - 1) + rand(1, r - 1), bas = n - (n % r), entre = (x) => `${x} et ${x + r}`;
  return quatre(`Entre quelles <b>${r === 10 ? 'dizaines' : 'centaines'}</b> est ce nombre ?`, grand(`<span class="cp-num">${n}</span>`), entre(bas), [bas - r, bas + r, bas + 2 * r].map((x) => entre(Math.max(0, x))),
    `Compte de ${r} en ${r}, et arrête-toi juste <b>avant</b> ${n}.`, `${b(n)} est compris entre <b>${entre(bas)}</b>.`, { layout: 'words' });
}

// ---------- Chacun son rang ----------

export const rangEnLettres = (n) => { // vingt-et-unième, quatre-vingtième, neuvième
  const l = enLettres(n);
  return n === 1 ? 'premier' : `${l.replace(/cinq$/, 'cinqu').replace(/neuf$/, 'neuv').replace(/(e|s)$/, (x) => (n === 80 || x === 'e' ? '' : x))}ième`.replace('troiième', 'troisième').replace('siième', 'sixième');
};
const e = (n) => (n === 1 ? '1er' : `${n}<sup>e</sup>`);
const COURSES = [['🚴', 'cyclistes'], ['🏃', 'coureurs'], ['⛵', 'bateaux'], ['🏊', 'nageurs']];
function rang() {
  const [em, noms] = pick(COURSES), n = rand(12, 98), tout = rand(100, 180), course = (t) => carte(`<span class="ce1-grand">${em}</span><p>${t}</p>`), type = rand(1, 4);
  if (type === 1) return quatre('Lis, puis réponds.', course(`${tout} ${noms} font la course. Combien arrivent <b>avant</b> le ${rangEnLettres(n)} ?`), n - 1, [n, n + 1, tout - n], 'Avant le <b>3<sup>e</sup></b>, il y en a 2 : le 1er et le 2<sup>e</sup>.', `Avant le ${e(n)}, il y en a ${b(n - 1)}.`);
  if (type === 2) return quatre('Lis, puis réponds.', course(`${n} ${noms} sont déjà arrivés. À quel <b>rang</b> arrive le suivant ?`), `${n + 1}e`, [`${n}e`, `${n - 1}e`, `${n + 10}e`], 'S\'il y en a 2 devant toi, tu es le <b>3<sup>e</sup></b>.', `Il y en a ${n} devant : il est ${b(n + 1)}<sup>e</sup>.`);
  if (type === 3) return quatre('Lis, puis réponds.', course(`Qui est juste <b>entre</b> le ${e(n)} et le ${e(n + 2)} ?`), `le ${n + 1}e`, [`le ${n - 1}e`, `le ${n + 3}e`, `le ${n + 11}e`], `Compte : ${n}<sup>e</sup>, puis…`, `${n}<sup>e</sup>, <b>${n + 1}<sup>e</sup></b>, ${n + 2}<sup>e</sup>.`);
  return quatre('Quel rang est écrit en lettres ?', course(`<b>${rangEnLettres(n)}</b>`), `${n}e`, [...new Set([n % 10 && n % 10 !== Math.floor(n / 10) ? Number([...String(n)].reverse().join('')) : n + 5, n + 10, n - 1, n + 1])].map((x) => `${x}e`), 'Cache la fin « ième » : quel nombre lis-tu ?', `${b(rangEnLettres(n))}, c'est le ${e(n)}.`);
}

const MOTIFS = [['🔺', '🟦', '🟡'], ['A', 'B'], ['🔴', '🔴', '🟢'], ['A', 'B', 'G', 'F'], ['⭐', '🌙'], ['🐟', '🐚', '🦀', '⚓'], ['🟩', '🟨', '🟨', '🟥', '🟦']];
function suite() {
  const m = pick(MOTIFS), k = m.length, n = rand(12, 60), bon = m[(n - 1) % k], tous = [...new Set(m)], tours = Math.floor(n / k) * k, sur = (n % k) || k;
  return {
    ...quatre(`Quel est le ${b(n)}<sup>e</sup> signe ?`, `<ol class="ce1-motif">${Array.from({ length: 10 }, (_, i) => `<li>${m[i % k]}</li>`).join('')}<li>…</li></ol>`, bon, tous,
      `Le motif a <b>${k} signes</b>. Compte de ${k} en ${k} pour t'approcher de ${n}.`, n % k ? `${tours / k} motifs, cela fait ${tours} signes. Le ${n}<sup>e</sup> est donc le <b>${e(sur)}</b> du motif : ${bon}` : `${n / k} motifs font juste ${n} signes. Le ${n}<sup>e</sup> est donc le <b>dernier</b> du motif : ${bon}`),
    layout: tous.length === 3 ? 'three' : undefined,
  };
}

const PAIR = 'Un nombre <b>pair</b> finit par 0, 2, 4, 6 ou 8.';
function parite() {
  const pair = Math.random() < 0.5, nom = pair ? 'pair' : 'impair', tire = (p) => { const n = rand(11, 999); return (n % 2 === 0) === p ? n : tire(p); };
  if (Math.random() < 0.7) { const n = tire(pair), l = new Set(); while (l.size < 3) l.add(tire(!pair)); return quatre(`Trouve le nombre <b>${nom}</b>.`, '<p class="ce1-pairs">0 · 2 · 4 · 6 · 8</p>', n, [...l], (k) => `${k} finit par ${k % 10}. ${PAIR}`, `${b(n)} finit par <b>${n % 10}</b> : il est ${nom}.`); }
  const de = tire(pair) % 900 + 10, ns = [0, 2, 4, 6, 8].map((x) => de + x), i = rand(1, 3), order = [ns[i], ns[i + 1]];
  return question(`Continue la suite des nombres <b>${nom}s</b>.`, `<ol class="ce1-bande cp-cases">${ns.map((x, k) => `<li>${k === i || k === i + 1 ? kase(k - i) : x}</li>`).join('')}</ol>`, order, reponses(order, [ns[i] + 1, ns[i] - 1]), ['On avance de <b>2</b> en 2.', 'Encore <b>2</b> de plus.'], `${ns.join(', ')} : tous ces nombres sont <b>${nom}s</b>.`);
}

// ---------- Niveaux ----------

const L = niveaux('ce1-nb');
export const LEVELS = [
  L('blocs', 'cent', '🧊', 'Plaques, barres et cubes', 'compter les blocs', compter, '10 cubes font une barre. 10 barres font une <b>plaque</b> de 100. Ici, il y a 2 plaques, 3 barres et 5 cubes : <b>235</b>.', blocs(235)),
  L('echanger', 'cent', '🔁', 'Dix contre un', '17 unités et 8 dizaines', echanger, '10 unités, c\'est 1 dizaine. 10 dizaines, c\'est <b>1 centaine</b>. On peut toujours échanger !', fiche('17 unités = <b>1 dizaine</b> et <b>7 unités</b>', '12 dizaines = <b>1 centaine</b> et <b>2 dizaines</b>')),
  L('lettres', 'cent', '📖', 'En lettres, en chiffres', 'lire et écrire', lettres, 'Quand tu lis <b>six-cent-cinq</b>, tu n\'entends pas de dizaines. Il faut quand même écrire un <b>0</b> : <b>605</b>.'),
  L('place', 'cent', '🔎', 'La place des chiffres', '635, c\'est 63 dizaines', place, 'Dans <b>635</b>, le chiffre des dizaines est <b>3</b>. Mais il y a <b>63 dizaines</b> en tout, car 6 centaines font déjà 60 dizaines.', fiche('6 <b>centaines</b>', '3 <b>dizaines</b>', '5 <b>unités</b>')),
  L('decomposer', 'cent', '🧩', 'Décomposer', '600 + 30 + 5', decomposer, 'On peut défaire un nombre, puis le refaire. S\'il n\'y a pas de dizaines, écris un <b>0</b> à leur place.', fiche('635 = 600 + 30 + 5', '635 = (6 × 100) + (3 × 10) + (5 × 1)', '605 = 600 + 5')),

  L('comparer', 'ordre', '⚖️', 'Plus grand, plus petit', '&lt;, &gt; ou =', comparer, 'On compare d\'abord les <b>centaines</b>, puis les <b>dizaines</b>, puis les <b>unités</b>. Le signe s\'ouvre vers le plus grand.', `<div class="cp-calc"><span class="ce2-mesure">243</span><span class="cp-op">&gt;</span><span class="ce2-mesure">239</span></div>`),
  L('ranger', 'ordre', '🪜', 'Cinq bateaux en ordre', 'ranger 5 nombres', ranger, 'Touche les nombres un par un, dans l\'ordre. Lis bien la consigne : on commence parfois par le plus <b>grand</b> !'),
  L('bande', 'ordre', '🎞️', 'La bande des nombres', 'avancer de 1, de 10, de 100', bandeNombres, 'Attention quand tu changes de dizaine ou de centaine. Après <b>399</b>, il y a <b>400</b>.', '<ol class="ce1-bande"><li>397</li><li>398</li><li>399</li><li><b>400</b></li><li>401</li></ol>'),
  L('ligne', 'ordre', '🚩', 'La ligne graduée', 'trouver sa place', graduee, 'De 400 à 500, il y a <b>10 pas</b>. Chaque pas vaut donc <b>10</b>. La flèche montre <b>430</b>.', ligne(400, 10, 3)),
  L('encadrer', 'ordre', '🌉', 'Entre les deux', 'compris entre… et…', encadrer, '<b>347</b> est compris entre 340 et 350. Ce sont les deux <b>dizaines</b> qui l\'entourent. Il est aussi entre 300 et 400, ses deux <b>centaines</b>.'),

  L('rang', 'rang', '🏅', 'La grande course', '« quarante-huitième »', rang, 'Le <b>rang</b> dit la place dans une file. Avant le 48<sup>e</sup>, il y a <b>47</b> coureurs.', fiche('1er, 2<sup>e</sup>, 3<sup>e</sup>…', 'vingt-et-unième : 21<sup>e</sup>', 'quarante-huitième : 48<sup>e</sup>')),
  L('suite', 'rang', '🔺', 'Le motif caché', 'trouver le 30e signe', suite, 'Un motif se répète. Ici, il a <b>3 signes</b> : le 3<sup>e</sup>, le 6<sup>e</sup>, le 9<sup>e</sup>… le 30<sup>e</sup> sont pareils !', `<ol class="ce1-motif">${['🔺', '🟦', '🟡', '🔺', '🟦', '🟡'].map((x) => `<li>${x}</li>`).join('')}<li>…</li></ol>`),
  L('parite', 'rang', '👯', 'Pair ou impair ?', 'regarder le dernier chiffre', parite, 'On peut toujours ranger un nombre <b>pair</b> deux par deux. Il suffit de regarder son <b>dernier chiffre</b>.', fiche('<b>pair</b> : 0, 2, 4, 6, 8', '<b>impair</b> : 1, 3, 5, 7, 9')),
];
