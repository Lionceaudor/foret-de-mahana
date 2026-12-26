// La Pizzeria de Momo : on compte les parts sur les dessins, et on refait les calculs en fractions
import { el, nombres, texte } from './outils.js';

const F = (e) => [...e.querySelectorAll('.ce2-frac')].map((f) => [...f.querySelectorAll(':scope > span')].map((x) => +texte(x))).map(([k, n]) => [k, n]);
const pizza = (e) => { const p = e.matches?.('.ce1-pizza') ? e : e.querySelector('.ce1-pizza'); return [p.querySelectorAll('circle').length - 1, (p.querySelector('path[stroke-width="3"]').getAttribute('d').match(/M/g) || []).length]; };
const f = (t) => t.split('/').map(Number), pareil = (x, y) => x[0] === y[0] && x[1] === y[1];
const NOMS = ['', '', 'demi', 'tiers', 'quart', 'cinquième', 'sixième', '', 'huitième', '', 'dixième'];
const sensPareil = (rep, [x, y]) => Math.sign(x[0] / x[1] - y[0] / y[1]) === +rep;
const op = (signe) => ({ s, rep }) => { const [[x, n], [y, m]] = F(s), [r, d] = f(rep); return n === m && d === n && r === (signe === '+' ? x + y : x - y) && r <= n && r > 0; };
const juste = (q) => el(q.options.find((o) => o.correct).html);

export const REGLES = {
  egales: ({ q, but }) => { // les coups de couteau de la bonne réponse sont à la même distance
    const n = nombres(but)[0], d = juste(q).querySelector('path[stroke-width="3"]').getAttribute('d'), pts = [...d.matchAll(/M([\d.]+) ([\d.]+)(?:L([\d.]+) ([\d.]+))?/g)].map((m) => m.slice(1).map(Number));
    const pos = /pizza/.test(but) ? pts.map(([, , x, y]) => (Math.atan2(x - 60, 60 - y) / 2 / Math.PI + 1.0001) % 1) : [0, ...pts.map(([x]) => (x - 4) / 112)];
    return pos.length === n && pos.sort((a, b) => a - b).every((p, i) => Math.abs(p - i / n) < 0.01);
  },
  nommer: ({ q, s, but, rep }) => { const [k, n] = pizza(but.includes('Où') ? juste(q) : s); return k === 1 && (but.includes('Où') ? but : rep).includes(`un ${NOMS[n]}`); },
  lire: ({ s, rep }) => pareil(pizza(s), f(rep)),
  dessiner: ({ q, rep }) => pareil(pizza(juste(q)), f(rep)) && pareil(F(el(q.goal))[0], f(rep)),
  remplir: ({ s, q }) => pareil(pizza(s), q.order.map(Number)),
  lettres: ({ t, rep }) => { const [k, n] = f(rep); return t.replace(/s$/, '') === `${k} ${NOMS[n]}`.replace(/s$/, ''); },
  vocabulaire: ({ s, but, rep }) => { const [k, n] = F(s)[0]; return +rep === (but.includes('numérateur') ? k : n); },
  'meme-bas': ({ s, rep }) => { const x = F(s); return x[0][1] === x[1][1] && sensPareil(rep, x); },
  'haut-un': ({ s, rep }) => { const x = F(s); return x.every(([k]) => k === 1) && sensPareil(rep, x); },
  ranger: ({ q }) => { const v = q.order.map(f).map(([k, n]) => k / n); return v[0] < v[1] && v[1] < v[2]; },
  ajouter: op('+'), enlever: op('−'),
  manque: ({ s, rep }) => { const [k, n] = pizza(s), [r, d] = f(rep); return d === n && r + k === n; },
  histoire: ({ s, t, rep }) => { const [[x, n], [y]] = F(s), [r, d] = f(rep); return d === n && r === (/ont-ils|peinte/.test(t) ? x + y : x - y); },
};
