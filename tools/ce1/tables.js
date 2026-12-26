// La Ferme des Fois : chaque produit est refait
import { egales, nombres } from './outils.js';

const trou = ({ t, rep }) => egales(t.replace('?', rep));
const cases = (s) => [...s.querySelectorAll('b')].map((c) => +c.textContent);
const groupes = (s) => [...s.querySelectorAll('.ce2-groupes span')].map((g) => [...g.textContent].length);
const table = (n) => (q) => trou(q) && nombres(q.t).includes(n);

export const REGLES = {
  groupes: ({ s, rep }) => { const g = groupes(s), [x, y] = nombres(rep); return new Set(g).size === 1 && (rep.includes('×') ? x === g.length && y === g[0] : +rep === g.length * g[0]); },
  ecrire: ({ s }) => { const g = groupes(s), [x, y, r] = cases(s); return x === g.length && g.every((k) => k === y) && r === x * y; },
  tourner: (q) => trou(q), 'zero-un': trou, cache: trou, melange: trou, dix: trou,
  ...Object.fromEntries([2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => [`table-${n}`, table(n)])),
  couper: ({ s, but }) => { const [, x, y] = nombres(but), [a, c, r] = cases(s); return a === 10 * y && c === (x - 10) * y && r === x * y && a + c === r; },
  paquets: ({ t, rep }) => { const [n, k] = nombres(t); return k * rep === n; },
};
