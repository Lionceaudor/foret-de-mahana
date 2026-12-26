// Le Moulin des Calculs : chaque calcul est refait
import { egales, el, nombres, texte } from './outils.js';

const trou = ({ t, rep }) => egales(t.replace('?', rep));
// Un indice qui n'égare pas : passer par 10 seulement si le résultat dépasse 10, et jamais « Pense à 0 »
const indice = (q, i) => texte(el(q.hint('', i).html));
const petitTrou = (x) => trou(x) && (+x.rep > 10 || !/^Va d'abord/.test(indice(x.q)));
const posee = (signe, retenues) => ({ s, rep }) => {
  const g = s.querySelector('.ce2-posee'), cols = [...g.children].slice(1), lignes = nombres(g.getAttribute('aria-label')), k = lignes.length;
  const lu = Array.from({ length: k }, (_, i) => +cols.map((c) => (c.children[i + 1].querySelector('i') || c.children[i + 1]).textContent).join(''));
  if (lu.some((x, i) => x !== lignes[i])) return `lignes ${lu}`;
  const r = signe === '+' ? lu.reduce((x, y) => x + y) : lu[0] - lu[1], bas = +cols.map((c) => c.querySelector('.is-res').textContent).join('');
  return r === +rep && bas === r && r < 1000 && (g.querySelectorAll('.is-haut').length > 0) === retenues;
};
const sauts = ({ s, but }) => { const [n, k] = nombres(but), [x, rond, y, r] = [...s.querySelectorAll('b')].map((c) => +c.textContent); return x + y === k && n - x === rond && rond % 10 === 0 && rond - y === r; };

export const REGLES = {
  trou: petitTrou, dizaines: trou, centaines: trou, ajouter: trou, enlever: trou, melange: petitTrou,
  doubles: (q) => trou(q) && nombres(q.but)[0] * 2 === +q.rep,
  moities: (q) => trou(q) && nombres(q.but)[0] === 2 * q.rep,
  dessous: sauts,
  'moitie-470': ({ q, s, but }) => { const n = nombres(but)[0], [c, d] = [...s.querySelectorAll('p span')].map((x) => +x.textContent), [x, y, z] = [...s.querySelectorAll('b')].map((c) => +c.textContent); return c + d === n && 2 * x === c && 2 * y === d && 2 * z === n && x + y === z && !/Pense à 0/.test(indice(q, 1)); },
  add: posee('+', false), 'add-retenue': posee('+', true), trois: ({ s, rep, q }) => { const g = s.querySelector('.ce2-posee'); return posee('+', !!g.querySelector('.is-haut'))({ s, rep, q }) === true && nombres(g.getAttribute('aria-label')).length === 3; },
  sous: posee('−', false), casser: posee('−', true),
};
