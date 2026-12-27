// Le Gué des Mesures : on remet tout dans la plus petite unité pour refaire chaque réponse
import { nombres, texte } from './outils.js';

const F = { cm: 1, m: 100, km: 100000, g: 1, kg: 1000 };
const mes = (t) => [...t.matchAll(/(\d[\d ]*?) ?(cm|km|kg|m|g)(?![a-zé])/g)].reduce((s, [, n, u]) => s + Number(n.replace(/ /g, '')) * F[u], 0);
const plein = ({ t, rep }) => t.replace('?', rep.replace(/\u00a0/g, ' '));
const egalite = (q) => { const [x, y] = plein(q).split('=').map(mes); return x === y && x > 0; };
const complement = (q) => { const [x, y] = plein(q).split('=').map(mes); return x === y; };
const unite = ({ s, bon, rep }) => { const t = texte(s.querySelector('p')); return bon.replace(/\.$/, '') === `${t.replace('?', rep)}`.replace(/\s+/g, ' '); };
const crayon = (s) => { const r = nombres(s.querySelector('svg').getAttribute('aria-label').replace(/ mm/g, ' ')), l = s.querySelector('svg').getAttribute('aria-label').match(/de (.+) à (.+)$/).slice(1).map((x) => { const [, c = 0] = x.match(/(\d+)\s*cm/) || [], [, m = 0] = x.match(/(\d+)\s*mm/) || []; return +c + m / 10; }); return r && l; };
const signe = ({ s, rep, bon }) => { const [x, y] = [...s.querySelectorAll('.ce2-mesure')].map(texte).filter((x) => !x.includes('?')).map(mes); return Math.sign(x - y) === +rep && bon.length > 0; };

export const REGLES = {
  'unite-l': unite, 'unite-m': unite,
  // « moins de 1 cm » rendrait aussi vrai « moins de 1 m » : pas de « moins » ni de « plus » ici
  estimer: ({ q, t, bon, rep }) => q.options.length === 4 && !/moins|plus/.test(t) && bon.endsWith(`${rep.replace(/\u00a0/g, ' ')}.`),
  regle: ({ s, rep }) => { const [x, y] = crayon(s); return Math.abs(y - x - nombres(rep)[0]) < 0.01; },
  encadrer: ({ s, rep }) => { const [, y] = crayon(s), [a, b] = nombres(rep); return a < y && y < b && b === a + 1; },
  metre: egalite, ensemble: egalite, kilometre: complement, kilo: complement, melange: complement,
  sauts: (q) => (q.s.querySelector('.ce2-cartes') ? (() => { const C = [...q.s.querySelectorAll('.ce2-cartes span')].map((c) => mes(texte(c))), k = q.q.options.findIndex((o) => o.correct); return C[k] === Math[/le plus/.test(q.but) ? 'max' : 'min'](...C) && new Set(C).size === 4; })() : signe(q)),
  balance: ({ s, rep }) => { const [, l] = s.querySelector('svg').getAttribute('aria-label').split('de l\'autre : '); return l.split(', ').reduce((n, x) => n + mes(x.replace(/\u00a0/g, ' ')), 0) === mes(rep.replace(/\u00a0/g, ' ')) && mes(rep.replace(/\u00a0/g, ' ')) <= 1000; },
  ranger: ({ s, q }) => { const C = Object.fromEntries([...s.querySelectorAll('.ce2-cartes span')].map((c) => [texte(c).split(' ')[0], mes(texte(c))])), v = q.order.map((e) => C[e]); return v.length === 4 && v.every((x, i) => !i || x > v[i - 1]); },
  problemes: ({ t, rep }) => { const [x, y] = nombres(t), r = nombres(rep)[0]; return r === (/On coupe/.test(t) ? 100 - y : /1 km/.test(t) ? 1000 - y : /tout|de plus\. /.test(t) ? x + y : /jours/.test(t) ? x * y : x - y); },
};
