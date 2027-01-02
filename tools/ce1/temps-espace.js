// Le Carnet des Cigognes : les dates sont relues sur le calendrier, la frise et la suite des jours et des mois
import { nombres, texte } from './outils.js';

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const cours = ({ q }) => q.options.length === 3 && !!q.stage;
const quatre = ({ q }) => q.options.length === 4;
const touche = ({ q, s }) => q.touch && s.querySelectorAll('[data-part]').length > 2;
const SAISONS = ['printemps', 'ete', 'automne', 'hiver'];
// La famille : [parents], pour retrouver chaque lien sans lire l'indice du jeu
const LIENS = { 'grand-mère côté maman': 'rose', 'grand-mère côté papa': 'jeanne', 'grand-père côté maman': 'paul', 'grand-père côté papa': 'louis' };

export const REGLES = {
  semaine: (x) => quatre(x) && JOURS[(JOURS.indexOf(x.t.match(/c'est (\w+)/)[1]) + (/avant-hier/.test(x.but) ? 5 : /après-demain/.test(x.but) ? 2 : /hier/.test(x.but) ? 6 : 1)) % 7] === x.rep && (/hier/.test(x.but) ? /hier, c'était/ : /demain, ce sera/).test(x.bon),
  mois: (x) => quatre(x) && MOIS[(MOIS.indexOf(x.but.match(/(\S+) \?$/)[1]) + (/après/.test(x.but) ? 1 : 11)) % 12] === x.rep,
  // La date se relit dans le tableau : la colonne donne le jour
  calendrier: (x) => {
    const lignes = [...x.s.querySelectorAll('tbody tr')].map((l) => [...l.cells].map(texte)), ou = (n) => { const l = lignes.findIndex((y) => y.includes(String(n))); return [l, lignes[l].indexOf(String(n))]; }, m = MOIS.indexOf(texte(x.s.querySelector('caption')).split(' ')[0].toLowerCase());
    const vrai = lignes.flat().filter(Boolean).every((n) => JOURS[ou(n)[1]] === new Date(2027, m, Number(n)).toLocaleDateString('fr-FR', { weekday: 'long' }));
    if (!vrai || !quatre(x) || lignes.some((l) => l.length !== 7)) return false;
    if (/le 1(?!er|\d)/.test([x.but, x.bon, ...x.q.options.map((o) => o.html)].join(' | '))) return false; // on dit « le 1er », pas « le 1 »
    if (/Quel jour tombe/.test(x.but)) return JOURS[ou(nombres(x.but)[0])[1]] === x.rep;
    const bon = nombres(x.rep)[0], [l, c] = ou(bon);
    if (/semaine/.test(x.but)) return String(ou(nombres(x.but)[0])) === String([l - 1, c]);
    return JOURS[c] === x.but.match(/premier (\w+)/)[1] && lignes.slice(0, l).every((y) => !y[c]);
  },
  saisons: ({ q, rep }) => (q.order ? q.order.every((k, i) => !i || SAISONS[(SAISONS.indexOf(q.order[i - 1]) + 1) % 4] === k) : SAISONS.includes(rep) && q.options.length === 4),
  nuit: cours, generations: cours, autrefois: cours, ecole: cours, quartier: cours, vivre: cours, globe: cours, france: cours, ailleurs: cours,
  famille: (x) => touche(x) && (/grand-(mère|père) .*côté/.test(x.but) ? LIENS[`grand-${x.but.match(/grand-(\S+)/)[1]} côté ${x.but.match(/de (maman|papa)/)[1]}`] === x.rep : /maman|fille de Rose/.test(x.but) ? x.rep === 'maman' : /papa|fils de Jeanne/.test(x.but) ? x.rep === 'papa' : /petit-fils|frère/.test(x.but) ? x.rep === 'tom' : x.rep === 'lea'),
  frise: (x) => {
    const l = [...x.s.querySelectorAll('li')].map((y) => [Number(texte(y.children[0])), texte(y.children[2])]), fait = (t) => l.reduce((n, [, f], i) => (t.includes(f) && f.length > (l[n]?.[1].length || 0) ? i : n), -1); // le nom le plus long : « naissance de sa sœur » contient « naissance »
    if (!quatre(x) || l.length !== 5 || l.some(([a], i) => a !== l[0][0] + i)) return false;
    if (/quelle année/.test(x.but)) return l[fait(x.but)][0] === Number(x.rep);
    if (/Quel âge/.test(x.but)) { const [ne, an] = nombres(x.but); return ne === l[0][0] && an - ne === nombres(x.rep)[0]; }
    return fait(x.rep) === fait(x.but) - 1;
  },
  ancien: ({ q }) => q.order.length > 2 && new Set(q.order).size === q.order.length, vue: quatre, paysage: quatre,
  legende: ({ s, rep, but }) => { const dessin = (e) => e.querySelector('svg').innerHTML, li = [...s.querySelectorAll('.legendes li')].find((l) => but.includes(texte(l))); return dessin(li) === dessin(s.querySelector(`button[data-part="${rep}"]`)); },
  trouver: ({ s, q }) => q.tous && s.querySelectorAll('[data-part="oui"]').length === 3 && s.querySelectorAll('[data-part]').length === 6, continent: touche, ocean: touche,
};
