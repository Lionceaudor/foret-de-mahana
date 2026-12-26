// Les croquis de sciences de la Mare aux Découvertes. Tous en 100 × 100, sauf mention contraire
const svg = (x, vb = '0 0 100 100', cls = '') => `<svg class="croquis ${cls}" viewBox="${vb}" aria-hidden="true">${x}</svg>`;
const sol = '<path d="M4 70h92v22q0 6-6 6H10q-6 0-6-6z" fill="#a97a52"/><path d="M4 70h92v7H4z" fill="#c79a6d"/>';
const feuilles = (y, k = 1) => `<path d="M50 ${y}q${-20 * k}-14 ${-30 * k}-4 ${10 * k} 13 ${30 * k} 6zM50 ${y - 6}q${20 * k}-14 ${30 * k}-4 ${-10 * k} 13 ${-30 * k} 6z" fill="#5fae4b"/>`;
const tige = (h) => `<path d="M50 74V${h}" stroke="#4f9a3f" stroke-width="5" stroke-linecap="round"/>`;
const graine = '<ellipse cx="50" cy="83" rx="9" ry="6.500" fill="#f0d49a" stroke="#8a5f34" stroke-width="2"/>';
const racines = '<path d="M50 76v18M50 80q-9 3-13 11M50 80q9 3 13 11" stroke="#f3e3c4" stroke-width="3" fill="none" stroke-linecap="round"/>';
const petales = (c) => [0, 72, 144, 216, 288].map((r) => `<ellipse cx="50" cy="11" rx="6" ry="9" transform="rotate(${r} 50 21)" fill="${c}" stroke="#00000022"/>`).join('') + '<circle cx="50" cy="21" r="5" fill="#e59a1f"/>';
const fruit = ([x, y], [c, rx, ry]) => `<ellipse cx="${x}" cy="${y + ry - 11}" rx="${rx}" ry="${ry}" fill="${c}"/><path d="M${x - 6} ${y - 9}l6 3 6-3-3 6h-6z" fill="#4f9a3f"/><circle cx="${x - rx / 3}" cy="${y - 1}" r="2" fill="#fff" opacity=".6"/>`;
// fleur : sa couleur ; forme : la couleur du fruit et ses deux rayons
export const plante = (fleur, forme) => ({
  graine: svg(sol + graine),
  germe: svg(sol + '<path d="M50 84v12" stroke="#f3e3c4" stroke-width="3.500" stroke-linecap="round"/>' + graine + '<path d="M50 78q-3-12 2-20" stroke="#7cc455" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M52 58q-13-7-15 1 7 6 15-1zM52 58q11-9 15-1-7 7-15 1z" fill="#7cc455"/>'),
  plante: svg(sol + racines + tige(26) + feuilles(56) + feuilles(38, 0.75)),
  fleur: svg(sol + racines + tige(26) + feuilles(56) + feuilles(42, 0.7) + petales(fleur)),
  fruit: svg(sol + racines + tige(20) + feuilles(56) + feuilles(38, 0.75) + [[32, 50], [68, 46], [50, 24]].map((p) => fruit(p, forme)).join('')),
});
const rainette = `<path d="M27 78Q9 76 13 62q10-7 18 4zM73 78Q91 76 87 62q-10-7-18 4z" fill="#5fa83f"/><path d="M26 74Q24 42 50 40t24 34Q62 84 50 84T26 74z" fill="#7cc455"/><path d="M35 74q1-14 15-14t15 14q-7 7-15 7t-15-7z" fill="#e6f5c6"/><circle cx="37" cy="40" r="10" fill="#7cc455"/><circle cx="63" cy="40" r="10" fill="#7cc455"/><circle cx="37" cy="39" r="6.500" fill="#fff"/><circle cx="63" cy="39" r="6.500" fill="#fff"/><circle cx="38" cy="40" r="3.600" fill="#2c3a24"/><circle cx="62" cy="40" r="3.600" fill="#2c3a24"/><path d="M40 54q10 8 20 0" stroke="#2f5a22" stroke-width="2.500" fill="none" stroke-linecap="round"/>`;
const oeil = (x, y) => `<circle cx="${x}" cy="${y}" r="4.500" fill="#fff"/><circle cx="${x}" cy="${y}" r="2.300" fill="#26331f"/>`;
export const GRENOUILLE = {
  oeufs: svg([[34, 40], [54, 32], [70, 46], [42, 58], [60, 62], [28, 68], [48, 78], [74, 72]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#d9f1f7" stroke="#86bccb" stroke-width="2"/><circle cx="${x}" cy="${y}" r="4.500" fill="#33432f"/>`).join('')),
  tetard: svg(`<path d="M44 50q24-20 50-4-22 4-50 18z" fill="#6f8f58"/><ellipse cx="32" cy="56" rx="24" ry="19" fill="#4f6b43"/>${oeil(20, 50)}<path d="M12 62q5 5 11 3" stroke="#26331f" stroke-width="2.500" fill="none" stroke-linecap="round"/>`),
  pattes: svg(`<path d="M50 50q22-18 46-4-20 4-46 18z" fill="#7f9f62"/><path d="M50 66q12 2 9 13l8 5M41 70q4 6-1 12l5 5" stroke="#6fa84e" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="34" cy="55" rx="25" ry="18" fill="#5f8a48"/>${oeil(22, 48)}<path d="M14 61q6 5 12 3" stroke="#26331f" stroke-width="2.500" fill="none" stroke-linecap="round"/>`),
  grenouille: svg(rainette),
};
export const PAPILLON = {
  oeufs: svg('<path d="M8 62Q30 18 92 26 84 82 30 84 14 80 8 62z" fill="#6bb551"/><path d="M12 66Q50 56 86 30" stroke="#4a8f38" stroke-width="3" fill="none"/>' + [[44, 44], [56, 38], [50, 52], [62, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.500" fill="#fff6c9" stroke="#b99a3c" stroke-width="1.500"/>`).join('')),
  chrysalide: svg('<path d="M6 16Q50 8 94 18" stroke="#8a5f34" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50 14v12" stroke="#f3e3c4" stroke-width="3"/><path d="M50 24q19 6 17 32-3 22-17 34-14-12-17-34-2-26 17-32z" fill="#a9b64e" stroke="#6d7a2b" stroke-width="2.500"/><path d="M36 48q14 8 28 0M36 60q14 8 28 0M40 73q10 6 20 0" stroke="#6d7a2b" stroke-width="2.500" fill="none"/>'),
};
// Le bras plié : biceps court et gonflé, triceps allongé
export const BRAS = svg('<path d="M20 26q-10 40-4 70 8 14 26 12 50 0 68-26l-8-14q-24 10-46 8 4-26 0-46-18-14-36-4z" fill="#f2bf95"/><path d="M98 70q4-22 18-22 12 2 10 14 4 14-6 22-8 4-14 0z" fill="#f2bf95"/><path d="M108 58q8-3 14 2M108 66q8-3 14 1" stroke="#c98a5d" stroke-width="2.500" fill="none" stroke-linecap="round"/><path class="biceps" d="M46 30q22 16 12 44-6 6-12 2-8-24 0-46z" fill="#d9534f"/><path class="triceps" d="M21 36q-6 26-2 52 4 8 9 4-6-26-7-56z" fill="#4a86c8"/><path d="M34 24v62l66-12" stroke="#fff8e8" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/><circle cx="34" cy="87" r="7" fill="#fff8e8" stroke="#c9b48a" stroke-width="2"/><g font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#3a2b2b"><text x="74" y="32">biceps</text><text x="0" y="16">triceps</text><text x="46" y="112">coude</text></g><path d="M72 32L60 44M14 19l7 18M48 104L39 93" stroke="#3a2b2b" stroke-width="1.600"/>', '-6 4 140 112', 'large');
// Le circuit : une pile, une lampe, deux fils. droite, gauche : un trou dans un fil ; meme : les deux fils sur la même borne ;
// inter : un interrupteur, 'ouvert' ou 'ferme' ; trou : un objet à placer
export const circuit = ({ droite, gauche, meme, inter, trou } = {}) => svg(`<g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${meme ? 'M69 78V62H14V32H42' : gauche ? 'M44 78V72H14V62M14 42V32H42' : 'M44 78V72H14V32H42'}" stroke="#3f78c4"/><path d="M${meme ? 82 : 76} 78V72H106V${droite || trou || inter ? '62M106 40V32H78' : '32H78'}" stroke="#d9453f"/></g>
  ${inter ? `<path d="M106 62${inter === 'ferme' ? 'V40' : 'L122 45'}" stroke="#3a4652" stroke-width="5" stroke-linecap="round"/><g fill="#3a4652"><circle cx="106" cy="62" r="4.500"/><circle cx="106" cy="40" r="4.500"/></g>` : ''}
  ${trou ? '<path class="pont" d="M106 64V38" stroke="#9aa5b1" stroke-width="9"/><g class="attend"><rect x="93" y="37" width="26" height="28" rx="6" fill="#fff6d2" stroke="#8a5f00" stroke-width="2" stroke-dasharray="4 3"/><text x="106" y="57" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="17" fill="#5f4300">?</text></g>' : ''}
  <circle class="halo" cx="60" cy="20" r="28" fill="#ffd21f"/><path d="M50 32q-9-7-9-15a19 17 0 0 1 38 0q0 8-9 15z" class="ampoule" fill="#eef4f8" stroke="#8d9cab" stroke-width="2"/><path d="M54 32l3-12 3 5 3-5 3 12" stroke="#8a6a2a" stroke-width="2" fill="none"/><rect x="42" y="30" width="36" height="9" rx="3" fill="#9aa5b1"/>
  <rect x="32" y="78" width="58" height="28" rx="5" fill="#33527a"/><path d="M61 78h24q5 0 5 5v18q0 5-5 5H61z" fill="#e58a2a"/><g fill="#fff" font-family="Baloo 2,sans-serif" font-weight="800" font-size="20" text-anchor="middle"><text x="46" y="99">−</text><text x="75" y="99">+</text></g>`, '0 -8 128 116', 'circuit');
// L'eau : avant et après
const verre = (x) => svg(`<path d="M22 14h56l-7 78H29z" fill="#eaf6fb" stroke="#8fb6c6" stroke-width="3" stroke-linejoin="round"/>${x}`);
const glacon = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="5" fill="#bfe6f7" stroke="#6fb4d2" stroke-width="2"/><path d="M${x - 6} ${y - 5}h7" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
export const EAU = { glace: verre(glacon(40, 76, 8) + glacon(61, 74, -12) + glacon(50, 53, 20)), vide: verre(''), liquide: verre('<path d="M27.500 62q11-4 22 0t23 0l-2.500 27H30z" fill="#6fbfe6"/>') };
// Le verre retourné dans l'eau : le papier est au fond du verre, en haut
const bac = (y, w) => `<path d="M10 40h120v52q0 6-6 6H16q-6 0-6-6z" fill="#8fd0ec"/><path d="M4 26v66q0 10 10 10h112q10 0 10-10V26" fill="none" stroke="#7d9fae" stroke-width="4" stroke-linecap="round"/><path d="M46 ${y + 62}L52 ${y}h36l6 ${62}z" fill="#f4fbfe" stroke="#6d95a6" stroke-width="3" stroke-linejoin="round"/><path d="M56 ${y + 6}q7-5 14 0t14 0l-2 15q-10 5-24 0z" fill="#fff" stroke="#b9a98a" stroke-width="2"/>${w ? `<path d="M47.500 ${y + 52}h45l1.500 10h-48z" fill="#8fd0ec"/>` : ''}`;
export const PAPIER = [svg(bac(-28), '0 -34 140 140'), svg(bac(30, true), '0 -34 140 140')];
