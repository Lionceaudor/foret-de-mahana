// Les outils de dessin du Chantier des Castors (CE2) : traits, figures, parties à toucher, vignettes des leçons.
import { rand, shuffle } from '../cp/pics.js';

// ---------- Outils de dessin ----------

export const RAD = Math.PI / 180;
export const polaire = (r, deg, [x, y] = [0, 0]) => [x + r * Math.cos(deg * RAD), y + r * Math.sin(deg * RAD)];
export const n1 = (n) => Math.round(n * 10) / 10;
export const xy = (p) => p.map(n1).join(' ');
export const chemin = (pts, ferme = true) => `M${pts.map(xy).join('L')}${ferme ? 'Z' : ''}`;
export const milieu = ([a, b], [c, d]) => [(a + c) / 2, (b + d) / 2];
export const ligne = (d, cls = '') => `<path class="geo-trait ${cls}" d="${d}"/>`;
export const point = (p, r = 7) => `<circle class="geo-point" cx="${n1(p[0])}" cy="${n1(p[1])}" r="${r}"/>`;
export const texte = (p, t) => `<text x="${n1(p[0])}" y="${n1(p[1])}">${t}</text>`;
export const dessin = (w, h, corps) => `<svg class="geo" viewBox="0 0 ${w} ${h}" width="${w}">${corps}</svg>`;
// Une partie du dessin que l'enfant peut toucher ; zone : la forme invisible, plus large que le trait
export const partie = (id, nom, corps) => `<g data-part="${id}" role="button" tabindex="0" aria-label="${nom}">${corps}</g>`;
export const zone = (d) => `<path class="geo-zone" d="${d}"/>`;
export const touche = (p) => `<circle class="geo-zone-point" cx="${n1(p[0])}" cy="${n1(p[1])}" r="20"/>${point(p)}`;

// Tourne la figure, puis l'agrandit pour remplir le cadre
export function cadrer(pts, W = 300, H = 200, marge = 26, tour = rand(0, 359)) {
  const t = pts.map(([x, y]) => [x * Math.cos(tour * RAD) - y * Math.sin(tour * RAD), x * Math.sin(tour * RAD) + y * Math.cos(tour * RAD)]);
  const [X, Y] = [0, 1].map((i) => t.map((p) => p[i]));
  const [x0, x1, y0, y1] = [Math.min(...X), Math.max(...X), Math.min(...Y), Math.max(...Y)];
  const k = Math.min((W - 2 * marge) / (x1 - x0), (H - 2 * marge) / (y1 - y0));
  return t.map(([x, y]) => [W / 2 + (x - (x0 + x1) / 2) * k, H / 2 + (y - (y0 + y1) / 2) * k]);
}

// L'angle au sommet i, en degrés
export function angleEn(pts, i) {
  const n = pts.length, s = pts[i], [a, b] = [pts[(i + n - 1) % n], pts[(i + 1) % n]].map((p) => Math.atan2(p[1] - s[1], p[0] - s[0]) / RAD);
  const d = Math.abs(a - b) % 360;
  return Math.min(d, 360 - d);
}
export const droit = (a) => Math.abs(a - 90) < 1;
const net = (a) => droit(a) || Math.abs(a - 90) > 14; // ni droit ni presque droit : on ne pose pas de question douteuse
// Le petit carré qui code un angle droit
export const codeDroit = (pts, i, cls = '') => {
  const n = pts.length, s = pts[i], cote = (p) => { const l = Math.hypot(p[0] - s[0], p[1] - s[1]); return [(p[0] - s[0]) / l * 15, (p[1] - s[1]) / l * 15]; };
  const a = cote(pts[(i + n - 1) % n]), b = cote(pts[(i + 1) % n]);
  return ligne(`M${xy([s[0] + a[0], s[1] + a[1]])}L${xy([s[0] + a[0] + b[0], s[1] + a[1] + b[1]])}L${xy([s[0] + b[0], s[1] + b[1]])}`, `geo-code ${cls}`);
};
export const codesDroits = (pts, cls) => pts.map((_, i) => (droit(angleEn(pts, i)) ? codeDroit(pts, i, cls) : '')).join('');
// n petits traits au milieu d'un côté : les côtés qui en ont autant sont égaux
export const codeEgal = (a, b, n, cls = '') => {
  const m = milieu(a, b), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  return Array.from({ length: n }, (_, i) => { const d = (i - (n - 1) / 2) * 7, c = [m[0] + u[0] * d, m[1] + u[1] * d];
    return ligne(`M${xy([c[0] - u[1] * 9, c[1] + u[0] * 9])}L${xy([c[0] + u[1] * 9, c[1] - u[0] * 9])}`, `geo-code ${cls}`); }).join('');
};

// Les côtés égaux, codés par le même nombre de petits traits
export const codesCotes = (nom, pts) => pts.map((p, i) => codeEgal(p, pts[(i + 1) % 4], nom === 'rectangle' ? 1 + (i % 2) : 1)).join('');

// ---------- Les figures ----------

// n sommets sur un ovale, à des distances inégales
const irregulier = (n) => Array.from({ length: n }, (_, i) => polaire(1, (i * 360 + rand(-70, 70)) / n)).map(([x, y]) => [x * 1.3, y]);
export const FIGURES = {
  'carré': () => [[0, 0], [1, 0], [1, 1], [0, 1]],
  rectangle: () => { const h = rand(40, 65) / 100; return [[0, 0], [1, 0], [1, h], [0, h]]; },
  losange: () => { const h = rand(45, 65) / 100; return [[-1, 0], [0, -h], [1, 0], [0, h]]; },
  triangle: () => irregulier(3),
  'triangle rectangle': () => [[0, 0], [1, 0], [0, rand(55, 100) / 100]],
  'quadrilatère': () => irregulier(4),
  pentagone: () => irregulier(5),
  hexagone: () => irregulier(6),
};
// Un modèle dont tous les angles sont nets, et les autres que droits si la figure n'en a pas
export function figure(nom) {
  for (;;) {
    const f = FIGURES[nom]();
    const a = f.map((_, i) => angleEn(f, i));
    if (a.every(net) && (!/^(triangle|quadrilatère)$/.test(nom) || !a.some(droit)) && Math.min(...a) > 25 && Math.max(...a) < 165) return f;
  }
}
export const uneOption = (key, corps, correct) => ({ key, correct, html: `<span class="opt-pic"><svg class="geo-mini" viewBox="0 0 120 90" role="img" aria-label="Figure">${corps}</svg></span>` });
export const petite = (f) => cadrer(f, 120, 90, 9);
// Tire sans remise : pas deux fois la même question dans une manche (pioche : voir makeRound, cp/game.js)
export const tire = (pioche, jeu) => { if (!pioche.length) pioche.push(...shuffle(jeu)); return pioche.pop(); };
