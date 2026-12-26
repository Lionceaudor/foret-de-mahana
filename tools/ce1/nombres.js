// Le Port des Centaines : ce que l'écran montre, recompté
import { egales, lis, nombres, val } from './outils.js';

const RANG = { unité: 1, dizaine: 10, centaine: 100 };
const lisRang = (t) => lis(t.replace(/premier/, 'un').replace(/ième$/, '').replace(/^(.*-)?neuv$/, '$1neuf').replace(/cinqu$/, 'cinq').replace(/(quatr|trent|quarant|cinquant|soixant|onz|douz|treiz|quatorz|quinz|seiz)$/, '$1e').replace('quatre-vingt', 'quatre-vingts').replace(/vingts-/, 'vingt-'));
const suite = (s, but) => { const l = [...s.querySelectorAll('li')].map((x) => +x.textContent), pas = +(but.match(/de (\d+) en/)?.[1] || 2); return l.every((x, i) => !i || x - l[i - 1] === pas); };

export const REGLES = {
  blocs: ({ s, rep }) => [...s.querySelectorAll('.ce2-blocs > div')].reduce((n, d) => n + d.children.length * { '0 0 4 4': 1, '0 0 4 40': 10, '0 0 40 40': 100 }[d.firstChild.getAttribute('viewBox')], 0) === +rep,
  echanger: ({ t, rep }) => [...t.matchAll(/(\d+) (unité|dizaine|centaine)/g)].reduce((n, [, x, r]) => n + x * RANG[r], 0) === +rep,
  lettres: ({ q, t, rep }) => (/chiffres/.test(q.goal) ? lis(t) === +rep : +t === +rep && q.options.every((o) => lis(o.html.replace(/<[^>]+>/g, '')) === +o.key)),
  place: ({ t, but, rep }) => {
    const n = +t, d = [...String(n)].reverse();
    if (/en tout/.test(but)) return Math.floor(n / 10) === +rep;
    if (/vaut/.test(but)) { const c = but.match(/chiffre (\d)/)[1]; return c * 10 ** d.indexOf(c) === +rep; }
    return +d[Math.log10(RANG[but.match(/unité|dizaine|centaine/)[0]])] === +rep;
  },
  decomposer: ({ t, rep }) => egales(t.includes('=') ? t.replace('?', rep) : `${t}=${rep}`),
  comparer: ({ t, rep }) => { const [x, y] = t.split('?').map(val); return Math.sign(x - y) === +rep; },
  ranger: ({ q, but }) => q.order.length === 5 && new Set(q.order).size === 5 && q.order.every((x, i) => !i || (x - q.order[i - 1]) * (/petit au/.test(but) ? 1 : -1) > 0),
  bande: ({ s, but }) => suite(s, but),
  ligne: ({ s, rep }) => { const [a, z] = [...s.querySelectorAll('text')].map((x) => nombres(x.textContent)[0]), x = +s.querySelector('path[fill]').getAttribute('d').match(/M(\d+)/)[1]; return a + ((x - 20) / 300) * (z - a) === +rep; },
  encadrer: ({ t, but, rep }) => { const [x, y] = nombres(rep), r = /dizaines/.test(but) ? 10 : 100; return x < +t && +t < y && y - x === r && x % r === 0; },
  rang: ({ t, rep }) => {
    const m = t.match(/([a-z-]+ième)/), r = +rep.match(/\d+/)[0];
    if (/avant/.test(t)) return lisRang(m[1]) - 1 === r;
    if (/suivant/.test(t)) return nombres(t)[0] + 1 === r;
    if (/entre/.test(t)) { const [a, z] = nombres(t); return a + 1 === r && z - 1 === r; }
    return lisRang(m[1]) === r;
  },
  suite: ({ s, but, rep }) => { const l = [...s.querySelectorAll('li')].slice(0, 10).map((x) => x.textContent), k = [2, 3, 4, 5].find((p) => l.every((x, i) => i < p || x === l[i - p])); return l[(nombres(but)[0] - 1) % k] === rep; },
  parite: ({ q, s, but }) => (q.order ? suite(s, 'de 2 en') && q.order.every((x) => (x % 2 === 0) !== /impair/.test(but)) : q.options.filter((o) => (o.key % 2 === 0) !== /impair/.test(but)).length === 1),
};
