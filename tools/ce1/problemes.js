// L'Agence des Enquêtes : le calcul de la correction est refait, et ses nombres sont dans l'histoire
import { egales, nombres, texte } from './outils.js';

// Les nombres de l'histoire servent tous, et le calcul tombe sur la réponse
const calcul = ({ s, t, rep, bon }) => {
  const N = nombres(t), l = bon.replace(/:/g, '=').match(/[\d\s+−×=]+/)[0].trim().replace(/[=+−×\s]+$/, ''), M = nombres(l);
  return egales(l.replace(/^(\d+ × \d+) = (\d+) = \d+$/, '$1 = $2')) && M.includes(+rep) && N.every((n) => M.includes(n) || n === 1) && s.querySelector('.cp-problem') !== null;
};
const jus = (s) => [...s.querySelectorAll('.cp-cases b')].map((c) => c.textContent);
const barres = (s) => Object.fromEntries([...s.querySelectorAll('.noms span')].map((n, i) => [texte(n), Math.round(s.querySelectorAll('.baton')[i].style.getPropertyValue('--v') * 10)]));

export const REGLES = {
  parties: ({ t, rep, ...q }) => { const [x, y] = nombres(t); return calcul({ t, rep, ...q }) && +rep === (/en tout|cela fait/.test(t) ? x + y : x - y); },
  histoires: ({ t, rep, ...q }) => { const [x, y] = nombres(t), r = /trouve \d|avait-il au début/.test(t) ? x + y : Math.abs(x - y); return calcul({ t, rep, ...q }) && +rep === r; },
  signe: ({ s }) => { const e = s.querySelector('.ce2-egalite'), [a, r] = jus(s), t = texte(e); return egales(t) && nombres(texte(s.querySelector('p'))).every((n) => nombres(t).includes(n)) && '+−'.includes(a) && +r > 0; },
  schema: ({ s, bon }) => { const [T, x, y] = jus(s), r = nombres(bon).at(-1), v = (k) => (k === '?' ? r : +k), N = nombres(texte(s.querySelector('p'))); return v(T) === v(x) + v(y) && [T, x, y].filter((k) => k === '?').length === 1 && N.every((n) => [T, x, y].map(Number).includes(n)); },
  plus: ({ t, rep, ...q }) => { const [x, d] = nombres(t); return calcul({ t, rep, ...q }) && +rep === (/de plus/.test(t) ? x + d : x - d); },
  ecart: ({ t, rep }) => { const [x, y] = nombres(t); return +rep === Math.abs(x - y) && !/(Lani|Hina|Nalu) a-t-il|(Bao|Momo|Koa) a-t-elle/.test(t); },
  paquets: ({ t, rep }) => { const [x, y] = nombres(t).filter((n, i, l) => l.length < 3 || i !== 1); return x * y === +rep; },
  partager: ({ t, rep }) => { const [x, y] = nombres(t).sort((a, b) => b - a); return y * rep === x; },
  calcul: ({ t, rep, bon }) => egales(bon) && rep.includes(/gagne|de plus/.test(t) ? '+' : /perd|s'envolent/.test(t) ? '−' : '×'),
  question: ({ q }) => q.options.length === 3,
  deux: ({ s, bon }) => { const [m, r] = jus(s).map(Number), l = [...s.querySelectorAll('.ce1-suite span')].map(texte), N = nombres(texte(s.querySelector('p'))); return egales(l[0]) && egales(l[1]) && nombres(l.join(' ')).filter((n) => n !== m && n !== r).every((n) => N.includes(n)) && nombres(bon).at(-1) === r && m !== r; },
  tableau: ({ s, but, bon }) => { const [, l, c] = bon.match(/« (.+?) », colonne « (.+?) »/), T = [...s.querySelectorAll('tr')].map((r) => [...r.children].map(texte)), v = T.find((r) => r[0] === l)[T[0].indexOf(c)]; return but.toLowerCase().includes(l.toLowerCase()) && (c === 'Total' ? /en tout/.test(but) : but.toLowerCase().includes(c.toLowerCase().slice(0, 3))) && T.slice(1).every(([, x, y, z]) => +x + +y === +z) && +v === nombres(bon).at(-1); },
  barres: ({ s, but, rep }) => { const B = barres(s), k = Object.keys(B).find((n) => but.includes(n)); return k ? B[k] === +rep : B[rep] === Math[/le plus/.test(but) ? 'max' : 'min'](...Object.values(B)); },
  monter: ({ s, but, q }) => { const B = barres(s), k = Object.keys(B)[[...s.querySelectorAll('.baton')].findIndex((x) => x.dataset.i)]; return but.toLowerCase().startsWith(k) && nombres(but)[0] === +q.order[0] && q.order[0] <= 10; },
  comparer: ({ s, but }) => { const B = barres(s), [x, y, d] = jus(s).map(Number), N = Object.keys(B).filter((n) => but.includes(n)).sort((a, b) => but.indexOf(a) - but.indexOf(b)); return B[N[0]] === x && B[N[1]] === y && x - y === d && d > 0; },
};
