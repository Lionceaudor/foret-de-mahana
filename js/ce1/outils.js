// Ce que les mondes du CE1 partagent : une question à quatre réponses, un niveau.
import { choix } from '../ce2/mesures.js';
import { colle } from '../ce2/cases.js';

// indice : un texte, ou une fonction de la réponse donnée
export const quatre = (goal, stage, bonne, faux, indice, good, plus) => ({
  say: '', goal, stage, options: choix(bonne, faux), answer: String(bonne), good: { html: colle(good) },
  hint: (k) => ({ html: colle(typeof indice === 'function' ? indice(k) : indice) }), ...plus,
});

// Une fabrique de niveaux par monde : prefixe « ce1-nb »
export const niveaux = (prefixe) => (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({
  id: `${prefixe}-${id}`, chapter, emoji, title, subtitle, make, example, intro: colle(intro),
});
export const fiche = (...lignes) => `<div class="ce2-fiche">${lignes.map((x) => `<span>${colle(x)}</span>`).join('')}</div>`;
export const carte = (html) => `<div class="ce1-carte">${html}</div>`;
