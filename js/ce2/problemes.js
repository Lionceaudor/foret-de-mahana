// Les problèmes de la Montagne des Nombres (CE2). Après une erreur, l'indice montre un schéma en barres.
// Un problème : { e: émoji, texte, r: réponse, nom: ce qu'on compte, calculs, pieges, indice }
import { pick, rand, shuffle } from '../cp/pics.js';
import { choix } from './mesures.js';

// Une rangée : [nom, [étiquette, largeur, classe], …]. Ce qu'on cherche contient « ? » et passe en jaune.
export const barres = (...rangees) => `<div class="ce2-barres">${rangees.map(([nom, ...cases]) => `<div><em>${nom}</em>${cases.map(([t, l, c = '']) => `<span style="flex:${l}" class="${c || (String(t).includes('?') ? 'is-cherche' : '')}">${t}</span>`).join('')}</div>`).join('')}</div>`;
export const part = (a, b) => Math.min(0.7, Math.max(0.3, a / (a + b))); // une petite part garde la place de son nombre
export const fois = (n, t) => Array.from({ length: n }, () => [t, 1]);

// « reste-t-il » ne se coupe pas en fin de ligne
export const enonce = (e, texte) => `<div class="cp-problem"><span class="cp-problem__e">${e}</span><p>${texte.replace(/-(?=t-|elle|il)/g, '-\u2060')}</p></div>`;
// lien : « 7 × 6 = 42 : 7 boîtes », quand la réponse n'est pas au bout du calcul
export const bravo = ({ calculs, r, nom, lien = ' = ' }) => ({ html: `${calculs.join('<br>')}${lien}<b>${r}\u00a0${nom}</b>` });

// Le problème, avec quatre réponses
export const probleme = (...jeux) => () => {
  const p = pick(jeux)(), { r } = p;
  return {
    say: '',
    goal: 'Lis bien le problème 👀',
    stage: enonce(p.e, p.texte) + (p.tableau || ''),
    options: choix(r, [...shuffle(p.pieges), r + 1, r - 1, r + 10, r + 2].filter((x) => x > 0)),
    answer: String(r),
    good: bravo(p),
    hint: () => ({ html: p.indice }),
  };
};

// ---------- Ajouter ou enlever ? ----------

// Un tout T et ses deux parties a et b ; on cherche l'un des trois
const REUNIR = [
  ['🌰', 'a', 'châtaignes', (T, a, b) => `Mahana a ramassé ${T} châtaignes. Elle en donne ${b} à Bao. Combien lui en reste-t-il ?`],
  ['🖼️', 'T', 'images', (T, a, b) => `Mahana donne ${b} images à Lani. Il lui en reste ${a}. Combien en avait-elle au début ?`],
  ['📚', 'a', 'livres', (T, a, b) => `La bibliothèque reçoit ${b} livres. Maintenant, elle en a ${T}. Combien en avait-elle avant ?`],
  ['🐚', 'b', 'coquillages', (T, a) => `Hier, Mahana avait ${a} coquillages. Aujourd'hui, elle en a ${T}. Combien en a-t-elle trouvé ?`],
  ['🌲', 'T', 'arbres', (T, a, b) => `Sur la montagne, il y a ${a} sapins et ${b} bouleaux. Combien d'arbres y a-t-il en tout ?`],
  ['🐑', 'a', 'moutons', (T, a, b) => `Un troupeau compte ${T} bêtes : ${b} chèvres, et le reste, ce sont des moutons. Combien y a-t-il de moutons ?`],
  ['🎈', 'b', 'ballons', (T, a) => `Il y avait ${T} ballons à la fête. Il en reste ${a}. Combien se sont envolés ?`],
  ['👣', 'T', 'pas', (T, a, b) => `Mahana fait ${a} pas dans la neige, puis encore ${b} pas. Combien de pas a-t-elle faits en tout ?`],
];
export function reunir() {
  const [e, cherche, nom, dire] = pick(REUNIR), a = rand(24, 480), b = rand(12, 190), T = a + b, s = part(a, b);
  const [x, signe, y, r] = { T: [Math.max(a, b), '+', Math.min(a, b), T], a: [T, '−', b, a], b: [T, '−', a, b] }[cherche];
  const dit = (k, n) => (k === cherche ? '?' : n);
  return {
    e, nom, r, x, signe, y, texte: dire(T, a, b), calculs: [`${x} ${signe} ${y}`],
    pieges: [signe === '+' ? x - y : x + y, r + 10, r - 10],
    indice: `${cherche === 'T' ? 'On cherche le <b>tout</b> : on réunit les deux parties.' : `Le tout, c'est <b>${T}</b>. On cherche une <b>partie</b>.`}${barres(['', [dit('T', T), 1]], ['', [dit('a', a), s], [dit('b', b), 1 - s]])}`,
  };
}

// L'enfant choisit d'abord le signe, puis le résultat
export function sens(p = reunir()) {
  const { x, signe, y, r } = p, order = [signe, String(r)];
  const autres = [...new Set([p.pieges[0], r + 10, r > 10 ? r - 10 : r + 20])].filter((n) => n > 0 && n !== r).slice(0, 2);
  return {
    say: '',
    goal: 'Choisis le <b>signe</b>, puis le <b>résultat</b>',
    stage: `${enonce(p.e, p.texte)}<div class="cp-cases cp-cases--mots ce2-egalite" role="group" aria-label="Le calcul" aria-live="polite">${x} <b></b> ${y} = <b></b></div>`,
    layout: 'tiles', order,
    options: ['+', '−', ...shuffle([r, ...autres])].map((k) => ({ key: String(k), html: `<span class="cp-word cp-word--opt">${k}</span>` })),
    answer: order.join(' '),
    good: bravo(p),
    hint: (_, i) => ({ html: i ? `Calcule ${x} ${signe} ${y}. Commence par les <b>unités</b>.` : p.indice }),
  };
}

// ---------- Comparer : de plus, de moins, fois plus, fois moins ----------

const AMIS = ['Bao', 'Lani', 'Hina', 'Nalu', 'Momo', 'Koa'];
const OBJETS = [['🖼️', 'images', "d'images"], ['🐚', 'coquillages', 'de coquillages'], ['⭐', 'étoiles', "d'étoiles"], ['🌰', 'châtaignes', 'de châtaignes'], ['📚', 'livres', 'de livres'], ['🍓', 'fraises', 'de fraises']];

// G en a le plus, P le moins, d est l'écart
export function plusMoins() {
  const [e, nom, deNom] = pick(OBJETS), [G, P] = shuffle(AMIS), p = rand(25, 180), d = rand(12, 90), g = p + d, s = part(p, d);
  const [texte, r, piege, vu] = pick([
    [`${P} a ${p} ${nom}. ${G} en a <b>${d} de plus</b> que ${P}. Combien ${deNom} a ${G} ?`, g, p - d],
    [`${G} a ${g} ${nom}. ${P} en a <b>${d} de moins</b> que ${G}. Combien ${deNom} a ${P} ?`, p, g + d],
    [`${G} a ${g} ${nom}. C'est <b>${d} de plus</b> que ${P}. Combien ${deNom} a ${P} ?`, p, g + d],
    [`${P} a ${p} ${nom}. C'est <b>${d} de moins</b> que ${G}. Combien ${deNom} a ${G} ?`, g, p - d],
    [`${G} a ${g} ${nom}, et ${P} en a ${p}. Combien ${deNom} manque-t-il à ${P} pour en avoir autant ?`, d, g + p, true],
  ]);
  const dit = (n) => (n === r ? '?' : n);
  return {
    e, nom, r, texte, pieges: [piege, r + 10, r - 10], calculs: [r === g ? `${p} + ${d}` : `${g} − ${vu ? p : d}`],
    // p et d peuvent être égaux : chaque étiquette dit donc elle-même si c'est elle qu'on cherche
    indice: `Qui en a le plus ? C'est <b>${G}</b> !${barres([G, [dit(g), 1]], [P, [vu ? p : dit(p), s], [vu ? '?' : d, 1 - s, vu ? '' : 'is-ecart']])}`,
  };
}

export function foisPlusMoins() {
  const [e, nom, deNom] = pick(OBJETS), [G, P] = shuffle(AMIS), p = rand(3, 10), k = rand(2, 5), g = p * k;
  const base = { e, nom };
  if (Math.random() < 0.25) { // le piège : « 4 de plus », ce n'est pas « 4 fois plus »
    return {
      ...base, r: p + k, texte: `${P} a ${p} ${nom}. ${G} en a <b>${k} de plus</b> que ${P}. Combien ${deNom} a ${G} ?`,
      calculs: [`${p} + ${k}`], pieges: [g, p - k],
      indice: `« ${k} <b>de plus</b> », c'est ajouter ${k}. Ce n'est pas « ${k} <b>fois</b> plus » !${barres([G, ['?', 1]], [P, [p, 0.65], [k, 0.35, 'is-ecart']])}`,
    };
  }
  const [texte, r, pieges] = pick([
    [`${P} a ${p} ${nom}. ${G} en a <b>${k} fois plus</b> que ${P}. Combien ${deNom} a ${G} ?`, g, [p + k, g + p, g - p]],
    [`${G} a ${g} ${nom}. ${P} en a <b>${k} fois moins</b> que ${G}. Combien ${deNom} a ${P} ?`, p, [g - k, g * k, g + k]],
    [`${G} a ${g} ${nom}. C'est <b>${k} fois plus</b> que ${P}. Combien ${deNom} a ${P} ?`, p, [g - k, g * k, g + k]],
  ]);
  const x = r === p ? '?' : p;
  return {
    ...base, r, texte, pieges, calculs: [r === g ? `${k} × ${p}` : `${k} × ${p} = ${g}`], lien: r === g ? ' = ' : ' : ',
    indice: `${r === g ? `C'est <b>${k} fois</b> ${p}.` : `${k} parts pareilles font ${g}. Combien dans <b>une</b> part ?`}${barres([G, ...fois(k, r === g ? p : '?')], [P, [x, 1], ['', k - 1, 'is-rien']])}`,
  };
}

// ---------- En deux ou trois étapes ----------

const etape = (question, schema) => `La question cachée : <b>${question}</b>${schema}`;
export const DEUX_ETAPES = [
  () => {
    const a = rand(40, 95), b = rand(11, 39), c = rand(12, 38), t = a + b, r = t - c, s = part(a, b), u = part(c, r);
    return { e: '📚', nom: 'livres', r, texte: `Dans la classe, il y a ${a} livres. ${b} livres arrivent, puis on en prête ${c}. Combien de livres reste-t-il ?`, calculs: [`${a} + ${b} = ${t}`, `${t} − ${c}`], pieges: [t, a - c, t + c],
      indice: etape(`combien de livres quand les ${b} sont arrivés ?`, barres(['', [a, s], [b, 1 - s]], ['', [c, u], ['?', 1 - u]])) };
  },
  () => {
    const a = rand(30, 58), b = rand(5, 19), c = rand(6, 24), t = a - b, r = t + c;
    return { e: '🚌', nom: 'passagers', r, texte: `Il y a ${a} passagers dans le bus. À l'arrêt, ${b} descendent et ${c} montent. Combien y a-t-il de passagers maintenant ?`, calculs: [`${a} − ${b} = ${t}`, `${t} + ${c}`], pieges: [a + b + c, t, a + b],
      indice: etape(`combien reste-t-il de passagers quand ${b} sont descendus ?`, barres(['', [a, 1]], ['', ['?', 0.65], [b, 0.35, 'is-ecart']])) };
  },
  () => {
    const k = rand(3, 7), y = rand(2, 5), t = k * 6, r = t + y;
    return { e: '🥚', nom: 'œufs', r, texte: `Hina a ${k} boîtes de 6 œufs, et encore ${y} œufs dans un panier. Combien d'œufs cela fait-il en tout ?`, calculs: [`${k} × 6 = ${t}`, `${t} + ${y}`], pieges: [t, k + 6 + y, t - y],
      indice: etape(`combien d'œufs dans les ${k} boîtes ?`, barres(['', ...fois(k, 6), [y, 1, 'is-ecart']])) };
  },
  () => {
    const k = rand(3, 6), n = rand(7, 10), y = rand(3, 9), t = k * n, r = t - y;
    return { e: '🪑', nom: 'enfants', r, texte: `Au spectacle, il y a ${k} rangées de ${n} chaises. ${y} chaises restent vides. Combien d'enfants sont assis ?`, calculs: [`${k} × ${n} = ${t}`, `${t} − ${y}`], pieges: [t, t + y, k + n - y],
      indice: etape('combien de chaises en tout ?', barres(['', ...fois(k, n)], ['', ['?', 0.7], [y, 0.3, 'is-ecart']])) };
  },
  () => {
    const b = rand(12, 38), c = rand(12, 38), r = rand(15, 60), N = b + c + r, t = N - b;
    return { e: '🖼️', nom: 'images', r, texte: `Mahana a ${N} images. Elle en donne ${b} à Nalu et ${c} à Koa. Combien lui en reste-t-il ?`, calculs: [`${N} − ${b} = ${t}`, `${t} − ${c}`], pieges: [t, N - c, b + c],
      indice: etape(`combien lui en reste-t-il après en avoir donné ${b} ?`, barres(['', [N, 1]], ['', [b, 1], [c, 1], ['?', 1]])) };
  },
  () => {
    const a = rand(12, 40), d = rand(5, 20), t = a + d, r = a + t;
    return { e: '🌰', nom: 'châtaignes', r, texte: `Bao a ${a} châtaignes. Lani en a ${d} de plus que Bao. Combien en ont-ils à eux deux ?`, calculs: [`${a} + ${d} = ${t}`, `${a} + ${t}`], pieges: [t, a + a, r + d],
      indice: etape('combien de châtaignes a Lani ?', barres(['Bao', [a, 0.65], ['', 0.35, 'is-rien']], ['Lani', [a, 0.65], [d, 0.35, 'is-ecart']])) };
  },
];
export const TROIS_ETAPES = [
  () => {
    const a = rand(2, 5), b = rand(2, 4), c = rand(5, 19), x = a * 10, y = b * 8, r = x + y - c;
    return { e: '🚂', nom: 'places', r, texte: `Le petit train a ${a} wagons de 10 places et ${b} wagons de 8 places. ${c} places sont prises. Combien de places sont libres ?`, calculs: [`${a} × 10 = ${x}`, `${b} × 8 = ${y}`, `${x} + ${y} − ${c}`], pieges: [x + y, x + y + c, x - c],
      indice: etape('combien de places en tout ?', barres(['', ...fois(a, 10), ...fois(b, 8)])) };
  },
  () => {
    const m = rand(3, 8), r = rand(4, 9), reste = m * r, k = Math.ceil((reste + 3) / 10), d = k * 10 - reste;
    return { e: '🍎', nom: 'sacs', r, texte: `Mahana cueille ${k} paniers de 10 pommes. Elle en donne ${d}, puis elle range le reste dans des sacs de ${m}. Combien de sacs remplit-elle ?`, calculs: [`${k} × 10 = ${k * 10}`, `${k * 10} − ${d} = ${reste}`, `${r} × ${m} = ${reste}`], lien: ' : ', pieges: [reste, reste - m, k],
      indice: etape(`combien de pommes quand Mahana en a donné ${d} ?`, barres(['', ...fois(k, 10)], ['', ['?', 0.7], [d, 0.3, 'is-ecart']])) };
  },
  () => {
    const a = rand(3, 9), b = rand(2, 6), l = a + b, h = 2 * l, r = a + l + h;
    return { e: '🍓', nom: 'fraises', r, texte: `Bao a ${a} fraises. Lani en a ${b} de plus que Bao. Hina en a 2 fois plus que Lani. Combien en ont-ils en tout ?`, calculs: [`Lani : ${a} + ${b} = ${l}`, `Hina : 2 × ${l} = ${h}`, `${a} + ${l} + ${h}`], pieges: [l + h, h, a + b + 2],
      indice: etape('combien de fraises a Lani ? Et Hina ?', barres(['Bao', [a, 2], ['', 4, 'is-rien']], ['Lani', [`${a} + ${b}`, 3], ['', 3, 'is-rien']], ['Hina', ['?', 3], ['?', 3]])) };
  },
];

// ---------- Partager ----------

// T en tout, k par paquet (true : on cherche le nombre de paquets) ou k paquets (false : on cherche combien dans chacun)
const PARTAGES = [
  ['🧒', true, 'équipes', (T, k) => `${T} enfants forment des équipes de ${k}. Combien d'équipes y a-t-il ?`],
  ['🌸', true, 'bouquets', (T, k) => `Mahana a ${T} fleurs. Elle fait des bouquets de ${k} fleurs. Combien de bouquets peut-elle faire ?`],
  ['🥚', true, 'boîtes', (T, k) => `On range ${T} œufs dans des boîtes de ${k}. Combien de boîtes faut-il ?`],
  ['🌰', false, 'noisettes', (T, k) => `On partage ${T} noisettes entre ${k} écureuils. Ils en ont tous autant. Combien de noisettes a chaque écureuil ?`],
  ['🍪', false, 'biscuits', (T, k) => `${k} amis se partagent ${T} biscuits. Ils en ont tous autant. Combien de biscuits a chaque ami ?`],
  ['🪑', false, 'chaises', (T, k) => `On installe ${T} chaises en ${k} rangées pareilles. Combien de chaises y a-t-il par rangée ?`],
];
export function partager() {
  const [e, paquets, nom, dire] = pick(PARTAGES), k = e === '🥚' ? 6 : rand(3, 9), r = rand(3, 10), T = k * r;
  return {
    e, nom, r, texte: dire(T, k), pieges: [T - k, r + 1, r - 1, r + 2],
    calculs: [`${paquets ? `${r} × ${k}` : `${k} × ${r}`} = ${T}`], lien: ' : ',
    indice: `${paquets ? `Combien de fois <b>${k}</b> dans ${T} ?` : `${k} parts pareilles font ${T}.`} Cherche dans la table de <b>${k}</b>.${barres(['', [T, 1]], ['', ...(paquets ? [[k, 1], [k, 1], [k, 1], ['… ?', 2]] : fois(k, '?'))])}`,
  };
}

// ---------- Combien de façons ? ----------

const HABITS = ['#d9534a', '#2b72ad', '#3b7d36', '#d98a00', '#8b429c'];
const habit = (d) => HABITS.map((c) => `<svg viewBox="0 0 24 24" width="1em" height="1em"><path d="${d}" fill="${c}"/></svg>`);
const PANTALONS = habit('M6 2h12l1.5 20h-5.5L12 10 10 22H4.5Z'), TSHIRTS = habit('M8 3q4 3 8 0l7 5-3 5-3-2v11H7V11l-3 2-3-5Z');
const MENUS = [
  [PANTALONS, 'pantalons', TSHIRTS, 'tee-shirts', 'tenues', (a, b) => `Mahana a ${a} pantalons et ${b} tee-shirts. Combien de <b>tenues</b> différentes peut-elle faire ?`],
  [['🍎', '🍌', '🍓', '🍇', '🍊'], 'fruits', ['🥛', '🧃', '💧', '🥤', '☕'], 'boissons', 'goûters', (a, b) => `On choisit 1 fruit et 1 boisson, parmi ${a} fruits et ${b} boissons. Combien de <b>goûters</b> différents peut-on faire ?`],
  [['🐻', '🐰', '🦊', '🐸', '🐱'], 'animaux', ['🥁', '🎹', '🎤', '🎧', '🎨'], 'numéros', 'spectacles', (a, b) => `On choisit 1 animal et 1 numéro, parmi ${a} animaux et ${b} numéros. Combien de <b>spectacles</b> différents peut-on faire ?`],
];
export const tableau = (lignes, colonnes) => `<table class="ce2-tableau" aria-label="Tableau de toutes les façons"><tr><td></td>${colonnes.map((c) => `<th scope="col">${c}</th>`).join('')}</tr>${lignes.map((l) => `<tr><th scope="row">${l}</th>${colonnes.map((c) => `<td>${l}${c}</td>`).join('')}</tr>`).join('')}</table>`;
export const TENUES = tableau(PANTALONS.slice(0, 3), TSHIRTS.slice(0, 4));

const facons = (avecTableau) => () => {
  const [xs, nomX, ys, nomY, nom, dire] = pick(MENUS), a = rand(2, avecTableau ? 3 : 5), b = rand(avecTableau ? 3 : 2, avecTableau ? 4 : 5), r = a * b;
  return {
    e: xs[0], nom, r, texte: dire(a, b), pieges: [a + b, r + a, r - b, r + b], calculs: [`${a} × ${b}`],
    tableau: avecTableau && tableau(shuffle(xs).slice(0, a), shuffle(ys).slice(0, b)),
    indice: avecTableau ? `Il y a <b>${b}</b> ${nom} par ligne. Combien de lignes ?`
      : `Avec un seul des ${a} ${nomX}, on peut prendre chacun${nomY === 'boissons' ? 'e' : ''} des ${b} ${nomY}.${barres(['', ...fois(a, b)])}`,
  };
};
export const AVEC_TABLEAU = facons(true), SANS_TABLEAU = facons(false);
