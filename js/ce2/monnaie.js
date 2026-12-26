// Le Marché des Écureuils (CE2) : compter l'argent, l'écriture à virgule, comparer des prix, payer et rendre la monnaie.
// D'après le programme de mathématiques du cycle 2 (2024). Tous les montants du code sont en centimes.
// Les questions passent par le moteur du CP (cp/game.js) ; q.tray : l'enfant pose lui-même les pièces et les billets.
import { pick, rand, shuffle } from '../cp/pics.js';
import { argent } from '../argent.js';
import { modele, posee } from './nombres.js';

export const CHAPTERS = [
  { id: 'pieces', emoji: '🪙', title: 'Pièces et billets', subtitle: 'Les euros et les centimes' },
  { id: 'comparer', emoji: '🔎', title: 'Comparer', subtitle: 'Plus cher ou moins cher ?' },
  { id: 'payer', emoji: '🧺', title: 'Faire ses courses', subtitle: 'Payer la bonne somme' },
  { id: 'rendre', emoji: '🐿️', title: 'Rendre la monnaie', subtitle: 'Du prix jusqu\'à la somme donnée' },
  { id: 'marche', emoji: '🏆', title: 'Le grand marché', subtitle: 'Tout ce que tu sais faire' },
];

// ---------- Écrire et dessiner l'argent ----------

const NB = '\u00a0';
const deux = (n) => String(n).padStart(2, '0');
export const eur = (c) => `${Math.floor(c / 100)}${c % 100 ? `,${deux(c % 100)}` : ''}${NB}€`; // 205 → 2,05 €
export const cts = (c) => `${c}${NB}centime${c > 1 ? 's' : ''}`;
const enMots = (c) => [c >= 100 && eur(c - c % 100), c % 100 && cts(c % 100)].filter(Boolean).join(' et '); // 205 → 2 € et 5 centimes

export const tas = (l) => `<div class="tas">${l.map(argent).join('')}</div>`;
const somme = (l) => l.reduce((a, b) => a + b, 0);
const trier = (l) => [...l].sort((a, b) => b - a);

// ---------- Fabriquer les réponses ----------

// 4 prix différents : la bonne réponse, les pièges, et des prix voisins s'il en manque
export function choix(bon, pieges, forme = eur) {
  const pas = bon % 100 ? [10, -10, 100, -100, 200] : [100, -100, 200, -200, 1000];
  const l = [...new Set([bon, ...pieges, ...shuffle(pas).map((d) => bon + d)])].filter((v) => v > 0).slice(0, 4);
  return {
    options: shuffle(l).map((v) => ({ key: String(v), html: `<span class="prix">${forme(v)}</span>`, correct: v === bon })),
    answer: String(bon),
  };
}

// Le porte-monnaie à toucher : de quoi faire la somme, et 3 pièces ou billets en trop. valeurs : de la plus grande à la plus petite
function aPoser(total, valeurs) {
  const bon = [];
  let reste = total;
  for (const v of valeurs) for (; reste >= v; reste -= v) bon.push(v);
  const l = [...bon.map((v) => [v, 'data-ok']), ...Array.from({ length: 3 }, () => [pick(valeurs), ''])].sort((a, b) => b[0] - a[0]);
  return {
    bon,
    tray: l.map(([v, ok]) => `<button class="poser" data-v="${v}" ${ok} aria-pressed="false">${argent(v)}</button>`).join(''),
    answer: String(total),
    good: { html: `<b>${bon.map(eur).join(' + ')} = ${eur(total)}</b>` },
    hint: (pose) => ({ html: `Tu as posé <b>${eur(pose)}</b> : ${pose < total ? 'ce n\'est pas assez' : 'c\'est trop'}.<br>Commence par la plus grande valeur possible, puis complète.` }),
  };
}
// Une valeur manque parfois : il faut faire autrement (deux pièces de 50 centimes pour 1 €)
function aPayer(tirer, valeurs, absentes) {
  let q;
  do { const absente = pick(absentes); q = aPoser(tirer(), valeurs.filter((v) => v !== absente)); } while (q.bon.length < 2 || q.bon.length > 6);
  return q;
}
const EUROS = [2000, 1000, 500, 200, 100, 50], PETITS = [500, 200, 100, 50, 20, 10, 5];
export const payerEuros = () => aPayer(() => rand(6, 48) * 100, EUROS, [1000, 500, 200, 100]);
export const payerPetit = () => aPayer(() => rand(13, 199) * 5, PETITS, [200, 100, 50, 20, 10]);

// ---------- L'étal du marché ----------

// émoji, nom, prix minimum et maximum : une banane ne coûte pas 8 €
const ARTICLES = [
  ['🍎', 'la pomme', 5, 150], ['🍌', 'la banane', 5, 150], ['🥕', 'la carotte', 5, 150], ['🥐', 'le croissant', 60, 250], ['🍪', 'le biscuit', 20, 300],
  ['🍫', 'le chocolat', 100, 500], ['🍍', 'l\'ananas', 150, 600], ['🍇', 'le raisin', 150, 700], ['🍓', 'les fraises', 150, 700], ['🍰', 'le gâteau', 200, 2000],
  ['📖', 'le livre', 400, 2500], ['🎨', 'la peinture', 500, 3000], ['🧩', 'le puzzle', 500, 4000], ['⚽', 'le ballon', 500, 4000], ['🧣', 'l\'écharpe', 700, 4000],
  ['🎒', 'le sac', 1200, 5000], ['🤖', 'le robot', 1200, 5000], ['🚂', 'le train', 1200, 5000],
];
// Un article différent pour chaque prix
export const vendre = (prix) => prix.reduce((l, c) => [...l, pick(ARTICLES.filter((x) => x[2] <= c && c <= x[3] && !l.includes(x)))], []);
// articles : [émoji, prix écrit]
export const etal = (articles) => `<div class="etal">${articles.map(([e, prix]) => `<figure>${e}<figcaption>${prix}</figcaption></figure>`).join('')}</div>`;
const article = (prix) => etal([[vendre([prix])[0][0], eur(prix)]]);
const achat = (prix, donne) => `<div class="achat">${article(prix)}${tas([donne])}</div>`;

// ---------- Pièces et billets ----------

export function compter() {
  const billets = Array.from({ length: rand(1, 2) }, () => pick([500, 1000, 2000, 5000])), pieces = Array.from({ length: rand(2, 4) }, () => pick([100, 200]));
  const l = trier([...billets, ...pieces]), t = somme(l), b = somme(billets);
  if (t > 10000) return compter();
  return {
    say: '', goal: 'Compte tout l\'argent.', stage: tas(l),
    ...choix(t, [l.length * 100, t + 100, t - 100]),
    good: { html: `<b>${l.map((v) => v / 100).join(' + ')} = ${eur(t)}</b>` },
    hint: () => ({ html: `Compte d'abord les billets : <b>${eur(b)}</b>. Ajoute ensuite les pièces, une par une.` }),
  };
}

export function centimes() {
  const type = rand(1, 3);
  if (type === 1) { // combien de pièces pour faire 1 € ou 2 €
    const v = pick([10, 20, 50]), e = rand(1, 2) * 100, n = e / v;
    return {
      say: '', goal: `Combien de pièces comme celle-ci pour faire <b>${eur(e)}</b> ?`, stage: tas([v]),
      ...choix(n, [n * 2, v, n + 1, n + 3], String),
      good: { html: `<b>${n} × ${cts(v)} = ${cts(e)} = ${eur(e)}</b>` },
      hint: () => ({ html: `<b>${eur(e)} = ${cts(e)}</b>. Compte de ${v} en ${v} jusqu'à ${e}.` }),
    };
  }
  if (type === 2) { // des pièces qui dépassent 1 €
    const l = trier(Array.from({ length: rand(4, 6) }, () => pick([50, 50, 20, 20, 10, 5]))), t = somme(l);
    if (t <= 100) return centimes();
    return {
      say: '', goal: 'Compte tout l\'argent.', stage: tas(l),
      ...choix(t, [t + 100, t + 10, t - 10], enMots),
      good: { html: `${l.join(' + ')} = ${cts(t)}<br><b>${cts(t)} = ${enMots(t)}</b>` },
      hint: () => ({ html: `Fais d'abord un paquet de <b>100 centimes</b> : c'est 1${NB}€. Puis compte ce qui reste.` }),
    };
  }
  const e = rand(1, 9), c = pick([rand(1, 9), rand(1, 9) * 10, rand(11, 99)]), t = e * 100 + c;
  return {
    say: '', goal: 'C\'est la même somme que…', stage: `<div class="cp-calc"><span class="prix prix--grand">${cts(t)}</span></div>`,
    ...choix(t, [e * 1000 + c, c * 100 + e, e * 100 + (c < 10 ? c * 10 : c % 10 || c / 10)], enMots),
    good: { html: `${cts(t)} = ${cts(e * 100)} + ${cts(c)}<br><b>= ${enMots(t)}</b>` },
    hint: () => ({ html: `<b>100 centimes = 1${NB}€</b>. Combien de fois 100 dans ${t} ?` }),
  };
}

export function virgule() {
  const e = rand(0, 9), c = pick([rand(1, 9), rand(1, 9) * 10, rand(11, 99)]), t = e * 100 + c;
  // Le piège du programme : 2 € et 5 centimes, ce n'est pas 2,50 €
  const pieges = [c < 10 ? e * 100 + c * 10 : c % 10 ? e * 100 + (c % 10) * 10 + Math.floor(c / 10) : e * 100 + c / 10, c * 100 + e, e * 1000 + c];
  const versMots = Math.random() < 0.4;
  return {
    say: '', goal: versMots ? 'Comment lit-on ce prix ?' : 'Comment écrit-on ce prix avec une virgule ?',
    stage: `<div class="cp-calc"><span class="prix prix--grand">${(versMots ? eur : enMots)(t)}</span></div>`,
    ...choix(t, pieges, versMots ? enMots : eur),
    good: { html: `<b>${eur(t)}</b>, c'est <b>${enMots(t)}</b>.` },
    hint: () => ({ html: `Avant la virgule, les euros. Après, <b>toujours deux chiffres</b> pour les centimes : ${cts(3)} s'écrit 03, ${cts(30)} s'écrit 30.` }),
  };
}

// ---------- Comparer ----------

export const pm = (couleur, l) => `<section class="pm pm--${couleur}"><b>Le ${couleur}</b>${tas(l)}</section>`;
// Celui qui a le plus de pièces n'est pas toujours le plus riche
export function porteMonnaie() {
  const a = trier(Array.from({ length: rand(2, 3) }, () => pick([100, 200, 200, 500, 1000])));
  const ECHANGE = { 100: [50, 50], 200: [100, 50, 50], 500: [200, 200, 100], 1000: [500, 200, 200, 100] };
  const pareil = Math.random() < 0.25;
  const b = trier(pareil ? [...ECHANGE[a[0]], ...a.slice(1)] : Array.from({ length: rand(4, 6) }, () => pick([20, 50, 50, 100, 200])));
  const [rouge, bleu] = shuffle([a, b]), r = somme(rouge), u = somme(bleu);
  const ans = r === u ? 'pareil' : r > u ? 'rouge' : 'bleu';
  return {
    say: '', goal: 'Dans quel porte-monnaie y a-t-il le plus d\'argent ?',
    stage: `<div class="porte-monnaies">${pm('rouge', rouge)}${pm('bleu', bleu)}</div>`,
    layout: 'three',
    options: [['rouge', 'Le rouge'], ['bleu', 'Le bleu'], ['pareil', 'Pareil']].map(([key, html]) => ({ key, html, correct: key === ans })),
    answer: ans,
    good: { html: `Le rouge : <b>${eur(r)}</b>. Le bleu : <b>${eur(u)}</b>.${ans === 'pareil' ? '<br>C\'est la même somme !' : ''}` },
    hint: () => ({ html: 'Ne compte pas le nombre de pièces, compte leur <b>valeur</b> ! Calcule la somme de chaque porte-monnaie.' }),
  };
}

export function comparerPrix() {
  const e = rand(1, 8), d = rand(2, 9), plus = Math.random() < 0.5;
  // 3,05 €, 3,50 €, 4 €, et 90 centimes : un grand nombre, mais un petit prix
  const l = shuffle([[e * 100 + d], [e * 100 + d * 10], [(e + 1) * 100], [rand(6, 9) * 10 + pick([0, 5]), cts]]);
  const objets = vendre(l.map(([c]) => c)), prix = l.map(([c, forme = eur]) => ({ c, txt: forme(c) }));
  const bon = (plus ? Math.max : Math.min)(...prix.map((x) => x.c));
  return {
    say: '', goal: `Qu'est-ce qui coûte le <b>${plus ? 'plus' : 'moins'} cher</b> ?`,
    stage: etal(objets.map(([o], i) => [o, prix[i].txt])),
    options: objets.map(([o, n], i) => ({ key: n, html: `<span class="article">${o} ${n}</span>`, correct: prix[i].c === bon })),
    answer: objets[prix.findIndex((x) => x.c === bon)][1],
    good: { html: `Du moins cher au plus cher :<br><b>${[...prix].sort((a, b) => a.c - b.c).map((x) => x.txt).join(' &lt; ')}</b>` },
    hint: () => ({ html: `Regarde d'abord les <b>euros</b>. S'il y en a autant, regarde les centimes.` }),
  };
}

// ---------- Faire ses courses ----------

export const payer = (q) => ({ ...q, say: '', goal: 'Touche l\'argent pour payer <b>juste le prix</b>.', stage: article(Number(q.answer)) });

export function panier() {
  const a = rand(4, 90) * 10, b = rand(4, 90) * 10, t = a + b, [x, y] = vendre([a, b]);
  const e = t - (a % 100) - (b % 100), c = (a % 100) + (b % 100);
  if (!(a % 100 && b % 100)) return panier();
  return {
    say: '', goal: 'Tu achètes les deux. Combien vas-tu payer ?',
    stage: etal([[x[0], eur(a)], [y[0], eur(b)]]),
    ...choix(t, [c >= 100 ? t - 100 : t + 100, t + 10, Math.abs(a - b)]),
    good: { html: `<b>${eur(a)} + ${eur(b)} = ${eur(t)}</b>` },
    hint: () => ({ html: `Les euros ensemble : <b>${eur(e)}</b>.<br>Les centimes ensemble : <b>${cts(c)}</b>${c >= 100 ? `, donc ${enMots(c)}` : ''}.` }),
  };
}

// L'opération posée, avec la virgule : le résultat a toujours 4 chiffres
function poserPrix(signe) {
  const a = rand(1005, 4999), b = rand(105, 4999), r = signe === '+' ? a + b : a - b;
  if (r < 1000 || !(a % 10 && b % 10)) return poserPrix(signe);
  const [[y], [x]] = vendre([b, a]);
  return {
    ...posee(a, b, signe, true),
    goal: signe === '+' ? `<span class="colle">${x} ${eur(a)}</span> et <span class="colle">${y} ${eur(b)}</span> : combien en tout ?` : `Tu as ${eur(a)}. Tu achètes ${y} à ${eur(b)}. Combien te reste-t-il ?`,
    good: { html: `<b>${eur(a)} ${signe} ${eur(b)} = ${eur(r)}</b>` },
  };
}

// ---------- Rendre la monnaie ----------

const billetPour = (prix) => pick([500, 1000, 2000, 5000].filter((v) => v > prix).slice(0, 2));

// Comme dans le programme : on avance du prix jusqu'à la somme donnée
function chemin(prix, donne) {
  const rond = Math.ceil(prix / 100) * 100;
  return [rond > prix && `De ${eur(prix)} à ${eur(rond)} : <b>${cts(rond - prix)}</b>.`, donne > rond && `De ${eur(rond)} à ${eur(donne)} : <b>${eur(donne - rond)}</b>.`].filter(Boolean).join('<br>');
}

export function rendre(prix) {
  const donne = billetPour(prix), r = donne - prix;
  return {
    say: '', goal: `Tu donnes <b>${eur(donne)}</b>. Combien le marchand te rend-il ?`, stage: achat(prix, donne),
    ...choix(r, [r + 100, prix % 100 ? r + 10 : r + (donne > 1000 ? 1000 : 200), prix]),
    good: { html: `${chemin(prix, donne)}<br><b>${eur(prix)} + ${eur(r)} = ${eur(donne)}</b>` },
    hint: () => ({ html: `Pars du prix, et avance.<br>${prix % 100 ? chemin(prix, Math.ceil(prix / 100) * 100) + (donne - prix > 100 ? ` Et ensuite, jusqu'à ${eur(donne)} ?` : '') : `Combien faut-il ajouter à ${eur(prix)} pour arriver à ${eur(donne)} ?`}` }),
  };
}
const rendreEuros = () => rendre(rand(2, 45) * 100);
export const rendreCentimes = () => rendre(rand(1, 18) * 100 + rand(1, 19) * 5);

export function marchand() {
  const q = payerPetit(), r = Number(q.answer), donne = pick([1000, 2000]), prix = donne - r;
  return {
    ...q, say: '', goal: `L'écureuil te donne <b>${eur(donne)}</b>. Rends-lui la monnaie.`, stage: achat(prix, donne),
    good: { html: `${q.good.html}<br>${eur(prix)} + ${eur(r)} = ${eur(donne)}` },
    hint: (pose) => ({ html: `Tu as rendu <b>${eur(pose)}</b> : ${pose < r ? 'ce n\'est pas assez' : 'c\'est trop'}.<br>${chemin(prix, donne)}` }),
  };
}

// ---------- Le grand marché ----------

// Chaque problème : émoji, texte, réponse, pièges, indice, calcul
const PROBLEMES = [
  () => {
    const p = rand(2, 4) * 100, n = rand(2, 4), t = p * n, d = billetPour(t);
    return ['🥐', `Une brioche coûte ${eur(p)}. Lila en achète ${n}. Elle donne ${eur(d)}. Combien lui rend-on ?`, d - t, [d - p, t],
      `Calcule d'abord le prix des ${n} brioches.`, `${n} × ${eur(p)} = ${eur(t)}, puis ${eur(d)} − ${eur(t)} = ${eur(d - t)}`];
  },
  () => {
    const a = rand(3, 9) * 100, b = rand(3, 9) * 100, m = a + b + rand(2, 12) * 100;
    return ['⚽', `Tom a ${eur(m)}. Il achète un ballon à ${eur(a)} et un livre à ${eur(b)}. Combien lui reste-t-il ?`, m - a - b, [m - a, m - b, a + b],
      'Calcule d\'abord combien il dépense <b>en tout</b>.', `${eur(a)} + ${eur(b)} = ${eur(a + b)}, puis ${eur(m)} − ${eur(a + b)} = ${eur(m - a - b)}`];
  },
  () => {
    const a = rand(3, 12) * 100 + 50, p = Math.ceil(a / 100) * 100 + rand(1, 6) * 100;
    return ['🧩', `Le puzzle coûte ${eur(p)}. Sami a ${eur(a)}. Combien lui manque-t-il ?`, p - a, [p - a + 100, p + a, a],
      `Avance de ${eur(a)} jusqu'à ${eur(p)}.`, `${eur(a)} + ${eur(p - a)} = ${eur(p)}`];
  },
  () => {
    const a = rand(11, 39) * 10, b = rand(4, 9) * 10, c = rand(2, 9) * 100, t = a + b + c;
    return ['🧺', `Zoé achète un pain à ${eur(a)}, une pomme à ${cts(b)} et un gâteau à ${eur(c)}. Combien coûte le tout ?`, t, [t - 100, a + c, t + 100],
      `Attention : ${cts(b)}, c'est <b>${eur(b)}</b>. Ajoute les euros, puis les centimes.`, `${eur(a)} + ${eur(b)} + ${eur(c)} = ${eur(t)}`];
  },
];
function probleme() {
  const [e, texte, rep, pieges, indice, calcul] = pick(PROBLEMES)();
  return {
    say: '', goal: 'Lis bien le problème 👀', stage: `<div class="cp-problem"><span class="cp-problem__e">${e}</span><p>${texte}</p></div>`,
    ...choix(rep, pieges), good: { html: `<b>${calcul}</b>` }, hint: () => ({ html: indice }),
  };
}

const melange = () => pick([comparerPrix, panier, rendreCentimes, marchand, () => payer(payerPetit())])();

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({
  id: `ce2-mo-${id}`, chapter, emoji, title, subtitle, make, example, intro: intro.replace(/ (€|centimes)/g, `${NB}$1`),
});

export const LEVELS = [
  L('compter', 'pieces', '🪙', 'Compter l\'argent', 'billets et pièces', compter,
    'Voici les billets et les pièces en euros. Pour compter, commence par <b>les plus grandes valeurs</b> : 20, puis 25, puis 27…',
    tas([5000, 2000, 1000, 500, 200, 100])),
  L('centimes', 'pieces', '🔟', 'Les centimes', '100 centimes = 1 €', centimes,
    'Les petites pièces sont en <b>centimes</b> : on y lit «\u00a0cent\u00a0». Il faut <b>100 centimes</b> pour faire <b>1 €</b>.<br>Alors 345 centimes, c\'est 3 € et 45 centimes.',
    tas([50, 20, 10, 5, 2, 1])),
  L('virgule', 'pieces', '✏️', 'Le prix à virgule', '2,05 € ou 2,50 € ?', virgule,
    'La virgule sépare les euros et les centimes. Il y a toujours <b>deux chiffres</b> pour les centimes :<br>2 € et <b>5</b> centimes s\'écrit <b>2,05 €</b>.<br>2 € et <b>50</b> centimes s\'écrit <b>2,50 €</b>.'),

  L('porte-monnaie', 'comparer', '🔎', 'Le porte-monnaie', 'qui a le plus d\'argent ?', porteMonnaie,
    'Attention au piège ! Le plus riche n\'est pas toujours celui qui a <b>le plus de pièces</b>. Trois pièces de 2 € valent plus que cinq pièces de 50 centimes.',
    `<div class="porte-monnaies">${pm('rouge', [200, 200, 200])}${pm('bleu', [50, 50, 50, 50, 50])}</div>`),
  L('prix', 'comparer', '🍎', 'Plus cher, moins cher', 'comparer des prix', comparerPrix,
    'Pour comparer deux prix, regarde d\'abord <b>les euros</b>, puis les centimes. 90 centimes, c\'est moins cher que 2 € : il n\'y a même pas 1 € !'),

  L('payer', 'payer', '🧺', 'Payer en euros', 'choisis tes billets', () => payer(payerEuros()),
    'À toi de payer ! Touche les billets et les pièces pour faire <b>exactement</b> le prix. Tu peux toucher encore une fois pour les reprendre. Il y a plusieurs façons de réussir !'),
  L('payer-centimes', 'payer', '🥐', 'Payer les centimes', 'avec les petites pièces', () => payer(payerPetit()),
    'Maintenant, il y a des centimes dans le prix. Pour payer 3,70 €, fais d\'abord 3 €, puis 70 centimes : 50 + 20.', tas([200, 100, 50, 20])),
  L('panier', 'payer', '➕', 'Le panier', 'additionner deux prix', panier,
    'Pour 2,60 € et 1,70 €, ajoute les euros : <b>3 €</b>. Puis les centimes : 60 + 70 = 130 centimes, donc <b>1 € et 30 centimes</b>. En tout : <b>4,30 €</b>.'),
  L('poser-plus', 'payer', '✍️', 'Poser l\'addition', '4,56 € + 15,30 €', () => poserPrix('+'),
    'Pour poser des prix, on met <b>la virgule sous la virgule</b> : les euros sous les euros, les centimes sous les centimes. Puis on calcule en partant de la <b>droite</b>.', modele(1530, 456, '+', true)),

  L('rendre', 'rendre', '🐿️', 'La monnaie en euros', 'payer avec un billet', rendreEuros,
    'Tu donnes un billet de 20 € pour un livre à 13 €. C\'est trop, alors le marchand te <b>rend la monnaie</b>. Avance de 13 jusqu\'à 20 : il te rend <b>7 €</b>.'),
  L('rendre-centimes', 'rendre', '🍪', 'La monnaie en centimes', 'avance jusqu\'à l\'euro', rendreCentimes,
    'Un gâteau coûte 3,65 €, et tu donnes 5 €. Avance pas à pas :<br>de 3,65 € à 4 €, il y a <b>35 centimes</b> ;<br>de 4 € à 5 €, il y a <b>1 €</b>.<br>On te rend <b>1,35 €</b>.'),
  L('marchand', 'rendre', '🌰', 'Tu es le marchand', 'rends la monnaie', marchand,
    'C\'est toi qui tiens l\'étal ! Regarde le prix et le billet du client, puis touche les pièces à lui <b>rendre</b>.'),
  L('poser-moins', 'rendre', '🧮', 'Poser la soustraction', '15,30 € − 4,56 €', () => poserPrix('−'),
    'On range encore <b>la virgule sous la virgule</b>. Pas assez de centimes en haut ? On <b>casse 1 €</b> : ce sont 10 pièces de 10 centimes.', modele(1530, 456, '−', true)),

  L('problemes', 'marche', '🧩', 'Problèmes au marché', 'plusieurs étapes', probleme,
    'Lis bien chaque histoire. Parfois, il faut faire <b>deux calculs</b> : d\'abord ce qu\'on dépense, puis ce qui reste.'),
  L('melange', 'marche', '🏆', 'Le grand mélange', 'tout le marché', melange,
    'Comparer, payer, additionner, rendre la monnaie : tout est mélangé ! Prends ton temps, tu connais déjà tout.'),
];
