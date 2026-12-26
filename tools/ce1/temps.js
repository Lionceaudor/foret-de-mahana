// La Clairière des Heures : on relit les aiguilles sur le dessin, et on refait les durées en minutes
import { el, nombres, texte } from './outils.js';

const heure = (t) => { const [, h, m = 0] = t.replace(/[\u00a0\u202f]/g, ' ').match(/(\d+) h ?(\d\d)?(?! ?min)/); return 60 * h + +m; };
const duree = (t) => { const x = t.replace(/[\u00a0\u202f]/g, ' '), h = x.match(/(\d+) h/), m = x.match(/(\d+) min/); return 60 * (h ? h[1] : 0) + +(m ? m[1] : 0); };
// L'angle de chaque aiguille du dessin, en minutes sur le cadran
const angle = (c, cls) => { const g = c.querySelector(`.clock__hand--${cls}`); return Number((g.getAttribute('transform') || g.style.transform).match(/rotate\((-?[\d.]+)/)[1]); };
const cadran = (c) => { const m = Math.round(((angle(c, 'm') % 360) + 360) % 360 / 6) % 60, h = Math.floor((((angle(c, 'h') % 360) + 360) % 360 + 0.01) / 30) || 12; return [h, m]; };
const parle = (t) => { const [h, x] = nombres(t); return /moins le quart/.test(t) ? [((h + 10) % 12) + 1, 45] : [h, /quart/.test(t) ? 15 : /demie/.test(t) ? 30 : x || 0]; };
const pareil = (x, y) => x[0] === y[0] && x[1] === y[1];
const lire = ({ s, rep }) => pareil(cadran(s), parle(rep));
const MIN = { 'un quart d\'heure': 15, 'une demi-heure': 30, 'trois quarts d\'heure': 45, 'une heure': 60, 'une heure et demie': 90, 'deux heures': 120, 'une heure et quart': 75 };
const minutes = (t) => MIN[t] ?? nombres(t)[0];

export const REGLES = {
  pile: lire, demie: lire, quarts: lire,
  choisir: ({ q, but }) => pareil(cadran(el(q.options.find((o) => o.correct).html)), parle(but)),
  reveil: ({ s, rep }) => { const [h, m] = cadran(s); return heure(rep) === 60 * h + m; },
  'vingt-quatre': ({ but, rep }) => heure(rep) / 60 === nombres(but)[0] + (/matin/.test(but) ? 0 : 12),
  ranger: ({ s, q }) => { const H = Object.fromEntries([...s.querySelectorAll('.ce2-cartes span')].map((c) => [texte(c).split(' ')[0], heure(texte(c))])), v = q.order.map((e) => H[e]); return v.length === 4 && v.every((x, i) => !i || x > v[i - 1]); },
  egalites: ({ q, but, rep }) => { const k = but.match(/dans (.+?) \?/)[1], n = nombres(rep)[0]; return k === 'un jour' ? n === 24 : /minutes/.test(rep) ? n === MIN[k] : n * (/quart/.test(rep) ? 15 : 30) === 60; },
  unite: ({ t, rep, bon }) => bon.replace(/\.$/, '') === t.replace(/^\S+?(?=[A-Z])/u, '').replace(/^[^A-Za-zÀ-ÿ]+/, '').replace('?', rep),
  comparer: ({ t, rep }) => { const [x, y] = t.split('?').map((z) => minutes(z.trim())); return Math.sign(x - y) === +rep; },
  fin: ({ s, t, rep }) => heure(t.match(/commence à (.+?) et/)[1]) + duree(t.match(/dure (.+)\./)[1]) === heure(rep) && heure(rep) < 1440,
  entre: ({ t, rep }) => heure(t.match(/finit à (.+)\./)[1]) - heure(t.match(/commence à (.+?) et/)[1]) === duree(rep),
  attendre: ({ t, rep }) => heure(t.match(/(?:part|commence) à (.+?)\./)[1]) - heure(t.match(/arrive à (.+)\./)[1]) === duree(rep),
};
