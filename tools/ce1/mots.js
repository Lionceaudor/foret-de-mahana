// La Palette des Mots : l'ordre de l'alphabet est recalculé, les mots fabriqués sont relus à l'écran
import { texte } from './outils.js';

const LETTRES = 'abcdefghijklmnopqrstuvwxyz', code = (x) => [...x.normalize('NFD')].filter((c) => LETTRES.includes(c)).map((c) => String(LETTRES.indexOf(c) + 10)).join('');
const alphabet = ({ q }) => q.order.length === 3 && q.order.every((x, i) => !i || code(q.order[i - 1]) < code(x));
const echelle = ({ q }) => q.order.length === 3 && new Set(q.order).size === 3;
const fabrique = ({ s, bon, rep }) => bon.includes(texte(s.querySelector('.fabrique')).replace('?', rep));
const famille = ({ s, q }) => s.querySelectorAll('[data-part="famille"]').length === 4 && s.querySelectorAll('[data-part]').length === 6 && q.tous;
const dico = ({ s, rep }) => s.querySelectorAll('[data-part]').length === 3 && !!s.querySelector(`[data-part="${rep}"]`) && !!s.querySelector('mark');
const quatre = ({ q }) => q.options.length === 4;
const surligne = ({ q, s }) => quatre({ q }) && !!s.querySelector('mark') && !q.options.some((o) => o.key === texte(s.querySelector('mark')));

export const REGLES = {
  etiquette: quatre, intrus: quatre, alphabet, dico, contraire: fabrique, refaire: fabrique, morceaux: quatre, fin: fabrique, famille, cache: ({ t, rep }) => t.includes(rep.slice(0, 4)),
  synonymes: surligne, contraires: surligne, echelle, image: ({ q }) => q.options.length === 2, expressions: surligne, qui: quatre, courant: surligne,
};
