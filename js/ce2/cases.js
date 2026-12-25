// Les questions du CE2 où l'enfant remplit des cases <b data-i>, dans l'ordre : opérations, tableaux, fractions.
import { shuffle } from '../cp/pics.js';
import { nombre } from './mesures.js';

// Un calcul ne se coupe pas en fin de ligne
export const colle = (t) => t.replace(/ ([×÷+−=]) /g, '\u00a0$1\u00a0');
const ecrit = (x) => (typeof x === 'number' ? nombre(x) : x); // 2 400
export const b = (x) => `<b>${x}</b>`;

// Toutes les questions se jouent pareil : des cases à remplir dans l'ordre. aides : un indice par case
export const question = (goal, stage, order, options, aides, good) => ({
  say: '', goal: colle(goal), stage, order: order.map(ecrit), answer: order.map(ecrit).join(' '), options,
  good: { html: colle(good) }, hint: (_, i) => ({ html: colle(aides[i]) }),
});
// Les réponses : tout ce qu'il faut poser, et des pièges pour arriver à quatre
export const reponses = (order, faux, tour) => shuffle([...new Set([...order, ...faux.filter((x) => x > 0)])].slice(0, 4)).map(ecrit).map((x) => ({ key: x, html: x, tour }));

export const kase = (i) => `<b data-i="${i}"></b>`;
