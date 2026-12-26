// L'Atelier des Castors : les figures sont remesurées sur le dessin, les cubes recomptés, et le robot refait son chemin
import { el, nombres, texte } from './outils.js';

const pts = (e) => [...e.getAttribute('d').matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map((m) => [+m[1], +m[2]]);
const rond = (c) => [+c.getAttribute('cx'), +c.getAttribute('cy')];
const loin = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const angle = (a, s, c) => (Math.acos(((a[0] - s[0]) * (c[0] - s[0]) + (a[1] - s[1]) * (c[1] - s[1])) / loin(a, s) / loin(c, s)) * 180) / Math.PI;
const angles = (P) => P.map((s, i) => angle(P.at(i - 1), s, P[(i + 1) % P.length]));
const droits = (P) => angles(P).filter((x) => Math.abs(x - 90) < 1.5).length;
const nom = (P) => { const L = P.map((p, i) => loin(p, P[(i + 1) % P.length])), d = droits(P); return P.length === 3 ? (d ? 'triangle rectangle' : 'triangle') : d === 4 ? (Math.max(...L) - Math.min(...L) < 2 ? 'carré' : 'rectangle') : 'autre'; };
const plein = (s) => s.querySelector('path.geo-plein');
const part = (s, rep) => s.querySelector(`[data-part="${rep}"]`);
const reponse = (x) => x.q.options.find((o) => o.correct).key === x.rep;

const alignes = ({ s, rep }) => { const [a, c] = [...s.querySelectorAll('svg > circle.geo-point')].map(rond), l = [...s.querySelectorAll('[data-part]')].filter((g) => { const p = rond(g.querySelector('.geo-point')); return Math.abs(loin(a, p) + loin(p, c) - loin(a, c)) < 0.5; }); return l.length === 1 && l[0].dataset.part === rep; };
const traits = ({ s, but, rep }) => { if (!/milieu/.test(but)) return but.includes(rep) && !!part(s, rep); const [a, c] = pts(s.querySelector('path.geo-trait')), p = rond(part(s, rep).querySelector('.geo-point')); return Math.abs(loin(a, p) - loin(p, c)) < 1; };
const mot = ({ s, but, rep }) => but.includes(rep) && !!part(s, rep);
const nommer = ({ s, rep }) => (plein(s) ? nom(pts(plein(s))) : 'disque') === rep;
const chasse = ({ s, rep }) => droits(pts(plein(s))) === +rep;
const sorte = ({ s, rep }) => { const [a, o, c] = pts(s.querySelector('path.geo-trait')), x = angle(a, o, c); return rep === (Math.abs(x - 90) < 1 ? 'droit' : x < 90 ? 'aigu' : 'obtus'); };
const egal = ({ s, rep }) => { const c = (e) => { const [p, q] = pts(e); return loin(p, q); }, rouge = c(s.querySelector('.geo-rouge')), l = [...s.querySelectorAll('[data-part]')].filter((g) => Math.abs(c(g.querySelector('.geo-trait')) - rouge) < 1.5); return l.some((g) => g.dataset.part === rep); };
const codes = (x) => (x.q.touch ? egal(x) : reponse(x) && (x.rep === 'droit') === (x.s.querySelectorAll('.geo-code').length === 4 && nom(pts(plein(x.s))) !== 'autre' && pts(x.s.querySelector('.geo-code')).length === 3));
const sommet = ({ s, but, rep }) => { const f = (g) => nom(pts(g.querySelector('.geo-essai'))), l = [...s.querySelectorAll('[data-part]')].filter((g) => { const n = f(g); return but.includes(n) || (/rectangle/.test(but) && n === 'carré'); }); return l.length === 1 && l[0].dataset.part === rep; };
const COMPTE = { cube: [6, 12, 8], pavé: [6, 12, 8], pyramide: [5, 8, 5] };
const compter = ({ but, rep }) => { const [, n] = Object.entries(COMPTE).find(([k]) => but.includes(k)); return n[/faces/.test(but) ? 0 : /arêtes/.test(but) ? 1 : 2] === +rep; };
const cubes = ({ s, rep }) => s.querySelectorAll('.ce1-cube').length === +rep;
const etagere = ({ s, but, rep }) => {
  const T = [...s.querySelectorAll('i')].map((i) => i.textContent), ici = T.filter((e) => but.includes(e)).map((e) => T.indexOf(e)), r = T.indexOf(rep);
  if (/entre/.test(but)) return ici.length === 2 && r === (ici[0] + ici[1]) / 2;
  return ici.length === 1 && r - ici[0] === { gauche: -1, droite: 1, dessus: -3, dessous: 3 }[but.match(/gauche|droite|dessous|dessus/)[0]];
};
const queue = ({ s, but, rep }) => { const T = [...s.querySelector('.ce1-queue').children].map((i) => i.textContent), porte = T.indexOf('🚪') ? -1 : 1, i = T.findIndex((e) => e !== '🚪' && but.includes(e)); return T.indexOf(rep) === i + porte * (/juste devant/.test(but) ? -1 : 1); };
const PAS = { 'en haut': [-1, 0], 'à droite': [0, 1], 'en bas': [1, 0], 'à gauche': [0, -1] }, TOUR = Object.keys(PAS);
const suivre = (s, ordres) => {
  const K = [...s.querySelector('.cp-terrain').children], i = K.findIndex((c) => c.querySelector('.ce1-robot')), sens = K[i].querySelector('svg').getAttribute('aria-label').replace('Le robot regarde ', '');
  let [l, c, d] = [Math.floor(i / 4), i % 4, TOUR.indexOf(sens)];
  for (const o of ordres) { if (/pivote/.test(o)) d = (d + (/droite/.test(o) ? 1 : 3)) % 4; else { const n = nombres(o)[0]; l += PAS[TOUR[d]][0] * n; c += PAS[TOUR[d]][1] * n; } }
  return `${l},${c}`;
};
const robot = ({ s, rep }) => suivre(s, [...s.querySelectorAll('.ce1-code i')].map(texte)) === rep;
const programme = ({ s, q, rep }) => {
  const i = [...s.querySelector('.cp-terrain').children].findIndex((c) => c.textContent.includes('🔌')), but = `${Math.floor(i / 4)},${i % 4}`;
  return q.options.filter((o) => suivre(s, el(o.html).querySelector('.ce1-code').getAttribute('aria-label').split(', ')) === but).map((o) => o.key).join() === rep;
};
const solides = (x) => reponse(x);

export const REGLES = {
  traits, alignes, mots: mot, sorte, nommer, codes, chasse, sommet, cercle: mot, cubes, etagere, queue, robot, programme, parties: mot, 'compter-solides': compter,
  droit: (x) => reponse(x) && x.q.options.every((o) => { const [a, s, c] = pts(el(o.html).querySelector('path.geo-trait')); return (Math.abs(angle(a, s, c) - 90) < 1.5) === !!o.correct; }),
  triangle: (x) => reponse(x) && x.q.options.every((o) => (nom(pts(plein(el(o.html)))) === 'triangle rectangle') === !!o.correct),
  cotes: ({ s, rep }) => pts(plein(s)).length === +rep,
  devinettes: solides, solides, objets: solides, faces: solides, 'vrai-faux': solides,
  melange: (x) => (/aligné/.test(x.but) ? alignes : /aigu/.test(x.but) ? sorte : /angles droits/.test(x.but) ? chasse : /plus précis/.test(x.but) ? nommer : /longueur/.test(x.but) ? egal : /point qui manque/.test(x.but) ? sommet : /arrive/.test(x.but) ? robot : /assemblage/.test(x.but) ? cubes : /objet/.test(x.but) ? etagere : /^Combien/.test(x.but) ? compter : /^Touche/.test(x.but) ? mot : solides)(x),
};
