// Le Petit Marché : on recompte les pièces dessinées et les prix, en centimes
import { texte } from './outils.js';

const PRIX = /(\d+)(?:,(\d\d))? ?€(?: et (\d+) centimes?)?|(\d+) centimes?/g;
const prix = (t) => [...t.replace(/[\u00a0\u202f]/g, ' ').matchAll(PRIX)].map(([, e, c = 0, x = 0, seul]) => (seul ? +seul : 100 * e + +c + +x));
const argent = (e) => [...e.querySelectorAll('img.argent')].map((i) => +i.getAttribute('src').match(/(\d+)\.svg/)[1]);
const somme = (l) => l.reduce((x, y) => x + y, 0);
const bonPrix = (q) => prix(texte(Object.assign(document.createElement('div'), { innerHTML: q.options.find((o) => o.correct).html })))[0];
const etal = (s) => [...s.querySelectorAll('figure')].map((f) => prix(texte(f))[0]);
const pose = (q) => somme([...Object.assign(document.createElement('div'), { innerHTML: q.tray }).querySelectorAll('[data-ok]')].map((x) => +x.dataset.v));
const compter = ({ s, rep }) => somme(argent(s)) === +rep;
const centimes = (x) => { if (/Combien de pièces/.test(x.but)) return x.rep * argent(x.s)[0] === prix(x.but)[0]; if (/même somme/.test(x.but)) return prix(x.t)[0] === +x.rep; return compter(x); };
const comparer = ({ s, but, q, rep }) => { const P = etal(s), k = q.options.findIndex((o) => o.correct); return q.options[k].key === rep && P[k] === Math[/plus/.test(but) ? 'max' : 'min'](...P) && new Set(P).size === 4; };
const panier = ({ s, rep }) => somme(etal(s)) === +rep;
const payer = ({ s, rep, q }) => etal(s)[0] === +rep && pose(q) === +rep;
const rendre = ({ s, rep }) => etal(s)[0] + +rep === argent(s)[0];

export const REGLES = {
  compter, centimes, prix: comparer, panier, payer, 'payer-centimes': payer, rendre,
  'un-euro': ({ s, rep }) => somme(argent(s)) + +rep === 100,
  virgule: ({ t, rep, q }) => prix(t)[0] === +rep && bonPrix(q) === +rep,
  'porte-monnaie': ({ s, rep }) => { const [x, y] = ['rouge', 'bleu'].map((c) => somme(argent(s.querySelector(`.pm--${c}`)))); return rep === (x === y ? 'pareil' : x > y ? 'rouge' : 'bleu'); },
  ranger: ({ s, q }) => { const P = Object.fromEntries([...s.querySelectorAll('figure')].map((f) => [f.firstChild.textContent, prix(texte(f))[0]])), v = q.order.map((o) => P[o]); const euros = v.map((x) => Math.floor(x / 100));
    // l'indice parle des centimes quand les deux moins chers qui restent ont autant d'euros, et seulement là
    return v.length === 4 && v.every((x, i) => !i || x > v[i - 1]) && [0, 1, 2].every((i) => /centime/.test(q.hint('', i).html) === (euros[i] === euros[i + 1])); },
  marchand: ({ s, rep, q }) => rendre({ s, rep }) && pose(q) === +rep,
  problemes: ({ t, rep }) => { const P = prix(t), n = t.match(/achète (\d+)/); return +rep === (n ? n[1] * P[0] : /en tout/.test(t) ? somme(P) : /de plus/.test(t) ? P[0] + P[1] : P[0] - P[1]); },
  melange: (q) => (q.q.tray ? payer(q) : /plus cher|moins cher/.test(q.but) ? comparer(q) : /deux/.test(q.but) ? panier(q) : /rend/.test(q.but) ? rendre(q) : compter(q)),
};
