// L'Observatoire des Chouettes (CE2) : lire et compléter un tableau, faire monter les barres d'un diagramme, mener une enquête.
// Hina note tout sur sa feuille de relevé.
// D'après le programme de mathématiques du cycle 2 (2024) : tableaux à double entrée avec totaux, diagrammes en barres à l'échelle adaptée.
import { pick, rand, shuffle } from '../cp/pics.js';
import { amiSVG, amiOf } from '../amis.js';
import { b, colle, kase, question, reponses } from './operations.js';

export const CHAPTERS = [
  { id: 'tableaux', emoji: '📋', title: 'Les tableaux', subtitle: 'Lignes, colonnes et totaux' },
  { id: 'barres', emoji: '📊', title: 'Les diagrammes en barres', subtitle: 'Lire et dessiner des barres' },
  { id: 'enquetes', emoji: '🔎', title: 'Les enquêtes', subtitle: 'Compter, dessiner, comparer' },
];

const maj = (t) => t[0].toUpperCase() + t.slice(1);
const somme = (l) => l.reduce((n, x) => n + x, 0);
const differents = (l) => new Set(l).size === l.length;
// Des nombres tous différents, tirés par f
const tirer = (n, f) => { const l = Array.from({ length: n }, f); return differents(l) ? l : tirer(n, f); };

const feuille = (titre, x) => `<section class="feuille"><header>${amiSVG(amiOf('hina'), 44)}<h2>${titre}</h2></header>${x}</section>`;
// lignes : [nom, ...cases]
const releve = (colonnes, lignes) => `<table class="releve cp-cases"><tr><td></td>${colonnes.map((c) => `<th scope="col">${c}</th>`).join('')}</tr>${lignes.map(([nom, ...l]) => `<tr><th scope="row">${nom}</th>${l.map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
// barres : [nom, valeur, nombre écrit au-dessus, classe] ; une valeur [i] est à faire monter. grad : ce que vaut un trait (0 : on ne sait pas encore)
const diagramme = (grad, traits, barres) => `<div class="diag" style="--n:${traits}"><ol aria-label="Graduations">${Array.from({ length: traits + 1 }, (_, k) => `<li style="--k:${k}">${grad || !k ? grad * k : '?'}</li>`).join('')}</ol><div class="plot">${barres
  .map(([, v, dit = '', cls = '']) => `<div><i class="baton ${cls}" ${Array.isArray(v) ? `data-i="${v[0]}"` : `style="--v:${v / (grad * traits || 1)}"`}>${dit && `<span>${dit}</span>`}</i></div>`).join('')}</div><div class="noms">${barres.map(([nom]) => `<span>${nom}</span>`).join('')}</div></div>`;
const reponse = (...lignes) => `<p class="reponse cp-cases">${lignes.map((l) => `<span>${colle(l)}</span>`).join('')}</p>`;

// ---------- Les tableaux ----------

// combien(ligne, colonne) : la question ; sans colonne, on demande le total
const TABLEAUX = [
  ['Pour venir à l\'observatoire', ['À pied', 'À vélo', 'En voiture', 'En bus'], ['Filles', 'Garçons'],
    (l, c) => `Combien ${c ? `de ${b(c.toLowerCase())}` : 'd\'enfants'} viennent ${b(l.toLowerCase())}${c ? '' : ' en tout'} ?`],
  ['Animaux vus par Hina', ['Renards', 'Hérissons', 'Biches', 'Lapins'], ['Samedi', 'Dimanche'],
    (l, c) => `Combien de ${b(l.toLowerCase())} a-t-on vus ${c ? b(c.toLowerCase()) : 'en tout'} ?`.replace(/(biches.+)vus/, '$1vues')],
  ['Goûters servis', ['Crêpes', 'Gaufres', 'Glaces', 'Tartes'], ['Matin', 'Après-midi'],
    (l, c) => `Combien de ${b(l.toLowerCase())} a-t-on servies ${c ? b(c === 'Matin' ? 'le matin' : 'l\'après-midi') : 'en tout'} ?`],
  ['Livres prêtés', ['Contes', 'Romans', 'Albums', 'Atlas'], ['Mercredi', 'Samedi'],
    (l, c) => `Combien ${/^A/.test(l) ? 'd\'' : 'de '}${b(l.toLowerCase())} a-t-on prêtés ${c ? b(c.toLowerCase()) : 'en tout'} ?`],
];
// n lignes [nom, a, b, a + b]
const remplir = (noms, n, max) => shuffle(noms).slice(0, n).map((nom) => { const x = rand(11, max), y = rand(11, max); return [nom, x, y, x + y]; });

function lireCase() {
  const [titre, noms, cols, combien] = pick(TABLEAUX), L = remplir(noms, 4, 48), l = rand(0, 3), c = rand(0, 2), C = [...cols, 'Total'];
  const texte = `Ligne « ${L[l][0]} », colonne « ${C[c]} » : ${b(L[l][c + 1])}.`;
  return {
    say: '', touch: true, consigne: 'Touche la bonne case.', answer: `${l}-${c}`,
    goal: combien(L[l][0], cols[c]),
    stage: feuille(titre, releve(C, L.map(([nom, ...x], i) => [nom, ...x.map((v, j) => `<button data-part="${i}-${j}">${v}</button>`)]))),
    good: { html: texte },
    hint: () => ({ html: `Suis la ligne ${b(L[l][0])} et la colonne ${b(C[c])} : elles se croisent.` }),
    // La ligne et la colonne à suivre s'allument
    montre: (stage) => [`tr:nth-child(${l + 2}) th`, `th:nth-child(${c + 2})`].forEach((s) => stage.querySelector(`.releve ${s}`).classList.add('is-guide')),
  };
}

function completer() {
  const [titre, noms, cols] = pick(TABLEAUX), L = remplir(noms, 3, 40), trous = shuffle([0, 1, 2]);
  const order = trous.map((c, i) => L[i][c + 1]);
  if (!differents(order)) return completer();
  const calcul = ([, x, y, t], c) => (c === 2 ? `${x} + ${y}` : `${t} − ${c ? x : y}`);
  return {
    ...question('Complète le tableau.', feuille(titre, releve([...cols, 'Total'], L.map(([nom, ...x], i) => [nom, ...x.map((v, c) => (c === trous[i] ? kase(i) : v))]))),
      order, reponses(order, [order[0] + 10, order[0] + 1, order[1] + 2, order[2] + 3]),
      trous.map((c, i) => (c === 2 ? `Le total, c'est les deux cases ensemble : ${b(calcul(L[i], c))}.` : `Le total est ${L[i][3]}. Enlève la case que tu connais : ${b(calcul(L[i], c))}.`)),
      `${trous.map((c, i) => `${calcul(L[i], c)} = ${b(order[i])}`).join('<br>')}`),
    layout: 'quatre',
  };
}

function totaux() {
  const [titre, noms, cols] = pick(TABLEAUX), L = remplir(noms, 3, 30), [x, y] = [1, 2].map((c) => somme(L.map((l) => l[c]))), order = [x, y, x + y];
  if (x === y) return totaux();
  const colonne = (c) => L.map((l) => l[c]).join(' + ');
  return {
    ...question('Complète la ligne des totaux.', feuille(titre, releve([...cols, 'Total'], [...L, ['Total', 0, 1, 2].map((v, i) => (i ? kase(v) : v))])),
      order, reponses(order, [x + 10, y + 10, x + 1]),
      [...cols.map((nom, i) => `Descends la colonne ${b(nom)} : ${colonne(i + 1)}.`), `Ajoute les deux totaux que tu viens de trouver : ${b(`${x} + ${y}`)}.`],
      `${x} + ${y} = ${b(x + y)}, et ${colonne(3)} = ${x + y} aussi : le compte est bon.`),
    layout: 'quatre',
  };
}

// ---------- Les diagrammes ----------

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi'];
// combien, dire (une barre et sa valeur), extreme (le plus, le moins), tout (le total)
const RELEVES = [
  { titre: 'Étoiles filantes vues par Hina', noms: JOURS, unite: 'étoiles filantes', combien: (j) => `Combien d'étoiles filantes ${b(j)} ?`, dire: (j, n) => `${maj(j)}, Hina a vu ${b(n)} étoiles filantes.`,
    extreme: (m) => `Quel jour Hina a-t-elle vu ${b(m)} d'étoiles filantes ?`, tout: (n) => `Hina a vu ${b(n)} étoiles filantes en tout.`, plus: (x, y) => `Combien d'étoiles filantes de plus ${b(x)} que ${b(y)} ?` },
  { titre: 'Visiteurs de l\'observatoire', noms: JOURS, unite: 'visiteurs', combien: (j) => `Combien de visiteurs ${b(j)} ?`, dire: (j, n) => `${maj(j)}, ${b(n)} visiteurs sont venus.`,
    extreme: (m) => `Quel jour y a-t-il eu ${b(m)} de visiteurs ?`, tout: (n) => `${b(n)} visiteurs sont venus en tout.`, plus: (x, y) => `Combien de visiteurs de plus ${b(x)} que ${b(y)} ?` },
  { titre: 'Animaux vus la nuit', noms: ['renards', 'hérissons', 'biches', 'lapins'], unite: 'animaux', combien: (a) => `Combien de ${b(a)} ?`, dire: (a, n) => `Hina a vu ${b(`${n} ${a}`)}.`,
    extreme: (m) => `Quel animal Hina a-t-elle vu ${b(m)} ?`, tout: (n) => `Hina a vu ${b(n)} animaux en tout.`, plus: (x, y) => `Combien de ${b(x)} de plus que de ${b(y)} ?` },
  { titre: 'L\'âge des enfants du club', noms: ['7\u00a0ans', '8\u00a0ans', '9\u00a0ans', '10\u00a0ans'], unite: 'enfants', combien: (a) => `Combien d'enfants ont ${b(a)} ?`, dire: (a, n) => `${b(n)} enfants ont ${b(a)}.`,
    extreme: (m) => `Quel âge a-t-on ${b(m)} souvent ?`, tout: (n) => `Il y a ${b(n)} enfants en tout.`, plus: (x, y) => `Combien d'enfants de plus à ${b(x)} qu'à ${b(y)} ?` },
];
// Un trait vaut grad ; une barre peut s'arrêter au milieu, entre deux traits
const hauteurs = (n, grad, traits) => tirer(n, () => (grad / 2) * rand(2, 2 * traits - 1));
const lire = (v, grad) => (v % grad ? `au ${b('milieu')}, entre ${v - grad / 2} et ${v + grad / 2}` : `sur le trait ${b(v)}`);

function lireBarre() {
  const R = pick(RELEVES), grad = pick([2, 4, 10, 10, 20]), V = hauteurs(4, grad, 5), k = rand(0, 3), v = V[k], m = grad / 2;
  const stage = (x) => feuille(R.titre, diagramme(grad, 5, R.noms.map((nom, i) => [nom, V[i]]))) + reponse(x);
  if (Math.random() < 0.3) {
    const plus = Math.random() < 0.5, nom = R.noms[V.indexOf(Math[plus ? 'max' : 'min'](...V))];
    return question(R.extreme(plus ? 'le plus' : 'le moins'), stage(kase(0)), [nom], shuffle(R.noms).map((x) => ({ key: x, html: x })),
      [`Cherche la barre la plus ${b(plus ? 'haute' : 'basse')}, puis lis son nom en dessous.`], `La barre la plus ${plus ? 'haute' : 'basse'} : ${b(nom)}.`);
  }
  return {
    ...question(R.combien(R.noms[k]), stage(`${kase(0)} ${R.unite === 'animaux' ? R.noms[k] : R.unite}`), [v], reponses([v], shuffle([v - m, v + m, v + grad, v - grad, v + 3 * m])),
      [v % grad ? `Le haut de la barre est ${lire(v, grad)}.` : `Pars du ${b('haut')} de la barre et suis le trait jusqu'au nombre.`],
      `Le haut de la barre est ${lire(v, grad)}${v % grad ? ` : c'est ${b(v)}` : ''}.`),
    layout: 'quatre',
  };
}

// L'enfant fait monter les barres vides, d'un demi-trait à la fois
const monter = (goal, stage, grad, traits, V, good) => ({
  ...question(goal, stage, V, undefined, V.map((v) => `${v}, c'est ${lire(v, grad)}.`), good),
  monter: { max: grad * traits, pas: grad / 2 },
});

function monterUne() {
  const R = pick(RELEVES), grad = pick([2, 4, 10, 10, 20]), V = hauteurs(4, grad, 5), k = rand(0, 3), v = V[k];
  return monter(`${R.dire(R.noms[k], v)} Fais monter la barre.`, feuille(R.titre, diagramme(grad, 5, R.noms.map((nom, i) => [nom, i === k ? [0] : V[i]]))), grad, 5, [v], `Le haut de la barre est ${lire(v, grad)}.`);
}

// Quatre échelles : une seule va bien. Trop petite, les barres débordent ; trop grande (4 fois ou plus), elles sont minuscules
const ECHELLES = [1, 2, 5, 10, 20, 50, 100, 200];
function echelle() {
  const R = pick(RELEVES), noms = R.noms.slice(0, 3), g = pick([5, 10, 20, 50]), V = shuffle([rand(Math.ceil(3.6 * g), 5 * g), ...tirer(2, () => rand(g, Math.floor(3.5 * g)))]), max = Math.max(...V);
  const E = [g, ...shuffle([...ECHELLES.filter((x) => x < g).slice(-3), ...ECHELLES.filter((x) => x >= 4 * g).slice(0, 2)]).slice(0, 3)].sort((x, y) => x - y);
  return {
    say: '', answer: String(g), goal: 'Choisis l\'échelle : on compte de combien en combien ?',
    stage: feuille(R.titre, diagramme(0, 5, noms.map((nom, i) => [`${nom}<b>${V[i]}</b>`, 0]))),
    options: E.map((x) => ({ key: String(x), html: `de ${x} en ${x}`, correct: x === g })),
    good: { html: `De ${g} en ${g}, le dernier trait vaut ${b(5 * g)} : ${max} tient sur la feuille.` },
    hint: (x) => ({ html: x < g ? `Ça déborde ! Le dernier trait vaut seulement ${b(5 * x)}, et il faut aller jusqu'à ${b(max)}.` : 'Les barres sont toutes petites : on ne lit plus rien. Choisis une échelle plus petite.' }),
    // Les barres se dessinent à l'échelle choisie ; is-trop : elles débordent
    montre: (stage, x) => {
      stage.querySelectorAll('.diag li').forEach((li, k) => { li.textContent = x * k; });
      stage.querySelectorAll('.baton').forEach((e, i) => { e.style.setProperty('--v', Math.min(V[i] / (5 * x), 1.08)); e.classList.toggle('is-trop', V[i] > 5 * x); });
    },
  };
}

// ---------- Les enquêtes ----------

const ENQUETES = [
  ['Nos frères et sœurs', 'Combien as-tu de frères et sœurs ?', [0, 1, 2, 3]],
  ['Notre âge', 'Quel âge as-tu ?', [7, 8, 9, 10]],
  ['Nos animaux', 'Combien as-tu d\'animaux à la maison ?', [0, 1, 2, 3]],
  ['Nos lectures', 'Combien de livres as-tu lus ce mois-ci ?', [2, 3, 4, 5]],
];

function compter() {
  const [titre, q, noms] = pick(ENQUETES), order = noms.map(() => rand(1, 6)), n = somme(order);
  if (n < 11 || n > 14) return compter();
  return {
    ...question(`« ${q} » Compte les réponses.`,
      `${feuille(titre, `<ul class="reponses" aria-label="Les réponses">${shuffle(noms.flatMap((x, i) => Array(order[i]).fill(`<li data-n="${i}">${x}</li>`))).join('')}</ul>${releve(noms, [['Enfants', ...noms.map((_, i) => kase(i))]])}`)}`,
      order, [...'0123456789'].map((k) => ({ key: k, html: `<span class="cp-num">${k}</span>` })),
      noms.map((x) => `Compte seulement les réponses ${b(x)}.`), `${order.join(' + ')} = ${b(n)} : on a bien compté les ${n} réponses.`),
    layout: 'chiffres',
  };
}

function versBarres() {
  const R = pick(RELEVES), noms = R.noms.slice(0, 3), grad = pick([2, 4, 10, 20]), V = hauteurs(3, grad, 4), haut = noms[V.indexOf(Math.max(...V))];
  return monter('Fais monter chaque barre comme dans le tableau.', feuille(R.titre, releve(noms, [[maj(R.unite.split(' ')[0]), ...V]]) + diagramme(grad, 4, noms.map((nom, i) => [nom, [i]]))),
    grad, 4, V, `Le tableau et le diagramme disent la même chose. La plus haute barre : ${b(haut)}.`);
}

// La barre manquante : elle monte toute seule quand on a trouvé (is-cachee)
function manquante() {
  const R = pick(RELEVES), V = tirer(4, () => 5 * rand(3, 11)), k = rand(0, 3), v = V[k], connus = V.filter((_, i) => i !== k), s = somme(connus), order = [s, v];
  if (connus.includes(s) || s === v) return manquante();
  return {
    ...question(`${R.tout(s + v)} ${R.combien(R.noms[k])}`,
      feuille(R.titre, diagramme(20, 3, R.noms.map((nom, i) => [nom, V[i], V[i], i === k ? 'is-cachee' : ''])))
        + reponse(`${connus.join(' + ')} = ${kase(0)}`, `${s + v} − <u>${s}</u> = ${kase(1)}`),
      order, reponses(order, shuffle([v + 10, s - 10, v + 5, s + 10])),
      [`Ajoute les trois barres que tu connais : ${b(connus.join(' + '))}.`, `Enlève-les du total : ${b(`${s + v} − ${s}`)}.`],
      `${connus.join(' + ')} = ${s}, et ${s + v} − ${s} = ${b(v)}.`),
    layout: 'quatre',
  };
}

function comparer() {
  const R = pick(RELEVES), V = hauteurs(4, 10, 5), [i, j] = shuffle([0, 1, 2, 3]).slice(0, 2).sort((x, y) => V[y] - V[x]), order = [V[i], V[j], V[i] - V[j]];
  if (!differents(order)) return comparer();
  return {
    ...question(R.plus(R.noms[i], R.noms[j]), feuille(R.titre, diagramme(10, 5, R.noms.map((nom, n) => [nom, V[n]]))) + reponse(`${kase(0)} − ${kase(1)} = ${kase(2)}`),
      order, reponses(order, [V[i] + 5, V[j] + 5, V[i] + 10]),
      [`Lis d'abord la barre ${b(R.noms[i])}. Le haut est ${lire(V[i], 10)}.`, `Lis la barre ${b(R.noms[j])}. Le haut est ${lire(V[j], 10)}.`, `Cherche l'écart entre les deux barres : ${b(`${V[i]} − ${V[j]}`)}.`],
      `${V[i]} − ${V[j]} = ${b(V[i] - V[j])} : c'est l'écart entre les deux barres.`),
    layout: 'quatre',
  };
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `ce2-don-${id}`, chapter, emoji, title, subtitle, make, intro: colle(intro), example });
const EXEMPLE = [['Crêpes', 12, 20, 32], ['Glaces', 15, 11, 26]], COLS = ['Matin', 'Soir', 'Total'];

export const LEVELS = [
  L('case', 'tableaux', '👆', 'Lire une case', 'une ligne, une colonne', lireCase,
    'Dans un tableau, chaque case est au croisement d\'une <b>ligne</b> et d\'une <b>colonne</b>. Le soir, on a servi <b>20</b> crêpes.', releve(COLS, EXEMPLE)),
  L('ligne', 'tableaux', '📝', 'Compléter une ligne', 'le total et ses morceaux', completer,
    'La colonne <b>Total</b>, c\'est toute la ligne ensemble. S\'il manque un morceau, on l\'enlève du total : 32 − 12 = <b>20</b>.', releve(COLS, EXEMPLE)),
  L('total', 'tableaux', '➕', 'Trouver un total', 'la dernière ligne', totaux,
    'La ligne <b>Total</b>, c\'est toute la colonne ensemble. On descend et on ajoute : 12 + 15 = <b>27</b>.', releve(COLS, [...EXEMPLE, ['Total', 27, 31, 58]])),

  L('lire', 'barres', '👀', 'Lire une barre', 'suivre le trait', lireBarre,
    'Le haut de la barre donne le nombre. Entre deux traits, c\'est le nombre du <b>milieu</b> : ici, <b>15</b> biches.', diagramme(10, 3, [['renards', 20], ['biches', 15], ['lapins', 30]])),
  L('monter', 'barres', '🏗️', 'Faire monter une barre', 'avec ton doigt', monterUne,
    '<b>Tire la barre</b> avec ton doigt jusqu\'au bon nombre, ou touche ▲ et ▼. Puis touche « C\'est bon ».', diagramme(10, 3, [['lundi', 20], ['mardi', 5], ['mercredi', 25]])),
  L('echelle', 'barres', '📏', 'La bonne échelle', 'compter de 5 en 5, de 20 en 20…', echelle,
    'Tous les traits sont à la même distance. Pour de <b>grands nombres</b>, chaque trait doit valoir plus : de 10 en 10, de 20 en 20…', diagramme(20, 3, [['lundi', 60], ['mardi', 40], ['mercredi', 50]])),

  L('compter', 'enquetes', '🙋', 'Compter les réponses', 'de l\'enquête au tableau', compter,
    'Dans une enquête, on pose la <b>même question</b> à tout le monde. Ensuite, on compte combien de fois chaque réponse revient.', releve([0, 1, 2], [['Enfants', 4, 6, 3]])),
  L('dessiner', 'enquetes', '🎨', 'Du tableau au diagramme', 'une barre pour chaque case', versBarres,
    'Le tableau et le diagramme racontent la <b>même chose</b>. Chaque case du tableau devient une barre.', `<div>${releve(['renards', 'biches'], [['Animaux', 6, 4]])}${diagramme(2, 3, [['renards', 6], ['biches', 4]])}</div>`),
  L('grande', 'enquetes', '🕵️', 'La grande enquête', 'chercher, puis calculer', () => (Math.random() < 0.5 ? manquante() : comparer()),
    'Parfois, le diagramme ne dit pas tout. <b>Lis</b> les barres, puis <b>calcule</b> : mardi, il y en a 30 − 10 = <b>20</b> de plus que lundi.', diagramme(10, 3, [['lundi', 10], ['mardi', 30]])),
];
