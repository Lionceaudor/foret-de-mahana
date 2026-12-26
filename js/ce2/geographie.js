// Le Voyage des Cigognes (géographie CE2) : plans et cartes, le tour du monde, la France, les paysages.
// D'après le programme « Questionner le monde » du cycle 2 (2020).
import { rand, shuffle } from '../cp/pics.js';
import { autres, tire } from '../anglais/bus.js';
import { b } from './cases.js';
import { CONTINENTS, FRANCE, PAYS, VOISINS, lieu } from './cartes.js';
import { animaux, choix, cours, image, maj, toucher } from './sciences.js';

export const CHAPTERS = [
  { id: 'plan', emoji: '🗺️', title: 'Plans et cartes', subtitle: 'Lire, s\'orienter, se déplacer' },
  { id: 'monde', emoji: '🌍', title: 'Le tour du monde', subtitle: 'Continents, océans, Europe' },
  { id: 'france', emoji: '⛰️', title: 'La France', subtitle: 'Fleuves, montagnes, villes' },
  { id: 'paysages', emoji: '🏖️', title: 'Les paysages', subtitle: 'De la ville à la montagne' },
];

// ---------- Plans et cartes ----------

const signe = (x) => `<svg viewBox="0 0 40 40" aria-hidden="true">${x}</svg>`;
// [clé, le lieu, son signe]
const SIGNES = [
  ['ecole', 'l\'école', signe('<path d="M6 10h28v22H6z" fill="#d9534e"/>')], ['mairie', 'la mairie', signe('<path d="M20 4l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#e39a12"/>')], ['eglise', 'l\'église', signe('<path d="M16 4h8v9h9v8h-9v15h-8V21H7v-8h9z" fill="#6b4a9c"/>')],
  ['foret', 'la forêt', signe('<path d="M20 4l15 30H5z" fill="#3b7d36"/>')], ['piscine', 'la piscine', signe('<path d="M4 16q8-8 16 0t16 0M4 27q8-8 16 0t16 0" stroke="#1f7fc0" stroke-width="6" fill="none" stroke-linecap="round"/>')], ['parking', 'le parking', signe('<rect x="5" y="5" width="30" height="30" rx="5" fill="#2f5fa8"/><path d="M16 30V11h6a6 6 0 0 1 0 12h-6" stroke="#fff" stroke-width="4" fill="none"/>')],
  ['gare', 'la gare', signe('<path d="M12 4v32M28 4v32M8 10h24M8 20h24M8 30h24" stroke="#3a3a44" stroke-width="4" stroke-linecap="round"/>')], ['pont', 'le pont', signe('<path d="M3 28V22q17-18 34 0v6" stroke="#8a5f3c" stroke-width="6" fill="none"/><path d="M12 18v10M20 14v14M28 18v10" stroke="#8a5f3c" stroke-width="3"/>')],
];
export function legende(pioche = []) {
  const bon = tire(pioche, SIGNES), l = shuffle([bon, ...autres(SIGNES, bon, 4)]), cases = shuffle([...l, ...Array(4).fill()]);
  return toucher(`Touche ${b(bon[1])} sur le plan.`, 'Regarde bien la légende.', `<div class="ville">${cases.map((x) => (x ? `<button data-part="${x[0]}" aria-label="un signe du plan">${x[2]}</button>` : '<span></span>')).join('')}</div>
    <ul class="legendes" aria-label="Légende">${shuffle(l).map((x) => `<li>${x[2]} ${x[1]}</li>`).join('')}</ul>`, bon[0],
  (k) => ({ html: `Ce signe, c'est ${b(l.find((x) => x[0] === k)[1])}. Cherche ${b(bon[1])} dans la <b>légende</b>.` }), `C'est ${b(bon[1])}. La <b>légende</b> explique chaque signe.`);
}

// [direction, colonne, ligne, où c'est sur la carte]
const VENTS = [['nord', 0, -1, 'en haut'], ['sud', 0, 1, 'en bas'], ['est', 1, 0, 'à droite'], ['ouest', -1, 0, 'à gauche']];
const vers = (d) => (/^[aeiou]/.test(d) ? `l'${d}` : `le ${d}`);
const ROSE = '<svg class="rose" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 22l7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill="#7a4a1e"/><path d="M50 22l7 21-7 7z" fill="#d9534e"/><g font-family="Baloo 2,sans-serif" font-weight="800" font-size="21" text-anchor="middle" fill="#3a2b2b"><text x="50" y="18">N</text><text x="50" y="97">S</text><text x="90" y="58">E</text><text x="10" y="58">O</text></g></svg>';
const LIEUX = [['🏫', 'l\'école'], ['🏖️', 'la plage'], ['🏰', 'le château'], ['⛺', 'le camping'], ['🏟️', 'le stade'], ['🌳', 'la forêt'], ['🏥', 'l\'hôpital'], ['🎡', 'la fête foraine']];
function orienter() {
  const l = shuffle(LIEUX).slice(0, 4), i = rand(0, 3), [d, , , ou] = VENTS[i], bon = l[i], touche = Math.random() < 0.5;
  const grille = `<div class="rose-des-lieux">${VENTS.map(([k], j) => (touche ? `<button data-part="${k}" class="au-${k}">${image(...l[j])}</button>` : `<span class="au-${k}">${image(...l[j])}</span>`)).join('')}${ROSE}</div>`;
  const aide = `Le nord est en haut, le sud est en bas, l'est est à droite, l'ouest est à gauche. Ici, ${bon[1]} est ${b(ou)}.`;
  if (touche) return toucher(`Tu pars du centre, vers ${b(vers(d))}. Où arrives-tu ?`, 'Touche le bon endroit.', grille, d, (k) => ({ html: `Là, tu vas vers ${b(vers(k))}. Regarde les lettres de la <b>rose des vents</b>.` }), aide);
  return { ...choix(`Tu pars du centre. Dans quelle direction est ${b(bon[1])} ?`, grille, [d], VENTS.filter((x) => x[0] !== d).map((x) => [x[0]]), (k) => `${maj(vers(k))}, c'est ${b(VENTS.find((x) => x[0] === k)[3])}. Regarde la <b>rose des vents</b>.`, aide), layout: undefined };
}

const texte = (x) => x.replace(/<\/?b>/g, '');
// Un trajet en deux morceaux sur un quadrillage de 4 cases sur 4
function trajet() {
  const [c, r, x, y] = [rand(0, 3), rand(0, 3), rand(0, 3), rand(0, 3)], dx = x - c, dy = y - r;
  if (!dx || !dy) return trajet();
  const pas = shuffle([[Math.abs(dx), dx > 0 ? 'est' : 'ouest'], [Math.abs(dy), dy > 0 ? 'sud' : 'nord']]).map(([n, d]) => `${b(n)} case${n > 1 ? 's' : ''} vers ${b(vers(d))}`);
  const libres = shuffle([...Array(16).keys()].filter((i) => i !== r * 4 + c)).slice(0, 7), decor = shuffle(LIEUX);
  return toucher(`Pars du drapeau : ${pas.join(', puis ')}.`, 'Touche la case d\'arrivée.', `<div class="trajet"><div class="quadrillage">${[...Array(16).keys()].map((i) => (i === r * 4 + c ? '<span>🚩</span>' : `<button data-part="${i}" aria-label="ligne ${Math.floor(i / 4) + 1}, case ${i % 4 + 1}">${libres.includes(i) ? decor[libres.indexOf(i)][0] : ''}</button>`)).join('')}</div>${ROSE}</div>`, String(y * 4 + x),
    () => ({ html: 'Compte les cases <b>une par une</b>, sans compter celle du drapeau. Nord en haut, est à droite.' }), `${maj(texte(pas[0]))}, puis ${texte(pas[1])} : le trajet est bon !`);
}

// ---------- Des lieux à toucher sur une carte ----------

// La moitié du temps avec le nom, l'autre moitié avec un indice : [clé, nom, indice sans le nom]
export const surLaCarte = (L, quoi, dessin) => (pioche = []) => {
  const [[k, nom, indice], parNom] = tire(pioche, L.flatMap((x) => [[x, true], [x, false]]));
  return toucher(parNom ? `Touche ${b(nom)}.` : `${indice} Touche ${quoi}.`, 'Touche la carte.', dessin, k, (x) => { const y = L.find((z) => z[0] === x); return { html: `Ici, c'est ${b(y[1])}. ${y[2]}` }; }, `C'est ${b(nom)}. ${indice}`);
};
export const partie = (L) => (k, x) => `<g data-part="${k}" role="button" tabindex="0" aria-label="${L.find((y) => y[0] === k)[1]}">${x}</g>`;
export const atlas = (cadre, x, cls = '') => `<svg class="atlas ${cls}" viewBox="${cadre}">${x}</svg>`;
export const trace = (d, cls = 'terre') => `<path class="${cls}" d="${d}"/>`;

const TERRES = [
  ['europe', 'l\'Europe', 'La <b>France</b> est dans ce continent.'], ['afrique', 'l\'Afrique', 'Le grand désert du <b>Sahara</b> est dans ce continent.'], ['asie', 'l\'Asie', 'C\'est le plus <b>grand</b> continent, avec la Chine et l\'Inde.'],
  ['amerique', 'l\'Amérique', 'Ce continent va du Canada, au nord, jusqu\'au <b>Chili</b>, au sud.'], ['oceanie', 'l\'Océanie', 'Le pays des <b>kangourous</b>, l\'Australie, est dans ce continent.'], ['antarctique', 'l\'Antarctique', 'Ce continent est couvert de <b>glace</b>, tout au sud.'],
];
export const continent = surLaCarte(TERRES, 'ce continent', atlas('0 -2 340 172', TERRES.map(([k]) => partie(TERRES)(k, trace(CONTINENTS[k], `terre terre--${k}`))).join('')));

export const MERS = [
  ['pacifique', 'l\'océan Pacifique', 'C\'est le plus <b>grand</b> des océans.', [22, 88], [318, 84]], ['atlantique', 'l\'océan Atlantique', 'Il est entre l\'<b>Amérique</b> et l\'Europe. Il touche la France.', [128, 62]],
  ['indien', 'l\'océan Indien', 'Il est entre l\'<b>Afrique</b>, l\'Asie et l\'Océanie.', [232, 108]], ['arctique', 'l\'océan Arctique', 'Il entoure le <b>pôle Nord</b>. Les ours blancs y vivent.', [186, -8]], ['austral', 'l\'océan Austral', 'Il fait le tour de l\'<b>Antarctique</b>, au sud.', [190, 143]],
];
export const ocean = surLaCarte(MERS, 'cet océan', atlas('0 -22 340 194', trace(Object.values(CONTINENTS).join('')) + MERS.map(([k, , , ...pts]) => partie(MERS)(k, pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" opacity="0"/><circle class="bouee" cx="${x}" cy="${y}" r="10"/>`).join(''))).join('')));

export const ETATS = [
  ['france', 'la France', 'On l\'appelle aussi l\'<b>Hexagone</b>.'], ['espagne', 'l\'Espagne', 'Ce pays est au <b>sud-ouest</b> de la France, derrière les Pyrénées.'], ['italie', 'l\'Italie', 'Ce pays a la forme d\'une <b>botte</b>.'], ['allemagne', 'l\'Allemagne', 'Ce grand pays est à l\'<b>est</b> de la France, derrière le Rhin.'],
  ['belgique', 'la Belgique', 'Ce petit pays touche la France au <b>nord</b>.'], ['suisse', 'la Suisse', 'Ce petit pays de <b>montagnes</b> est entre la France, l\'Allemagne et l\'Italie.'], ['royaume', 'le Royaume-Uni', 'Pour y aller, on traverse la <b>Manche</b>.'], ['portugal', 'le Portugal', 'Ce pays est au bord de l\'Atlantique, à côté de l\'<b>Espagne</b>.'],
];
const europe = surLaCarte(ETATS, 'ce pays', atlas('0 18 340 350', trace(PAYS.autres, 'loin') + ETATS.map(([k]) => partie(ETATS)(k, trace(PAYS[k]))).join(''), 'atlas--haut'));

// ---------- La France ----------

const fil = (pts) => `M${pts.map(([x, y]) => lieu(x, y).join(' ')).join('L')}`;
const COURS = {
  seine: [[4.72, 47.49], [4.57, 47.86], [4.08, 48.3], [3.5, 48.52], [2.95, 48.39], [2.65, 48.54], [2.35, 48.86], [2.05, 48.95], [1.7, 49], [1.2, 49.25], [1.09, 49.44], [0.6, 49.4], [0.15, 49.45]],
  loire: [[4.22, 44.84], [3.9, 45.05], [4.2, 45.5], [4.07, 46.04], [3.98, 46.48], [3.16, 46.99], [2.88, 47.4], [2.73, 47.68], [2.38, 47.85], [1.9, 47.9], [1.33, 47.59], [0.69, 47.4], [-0.08, 47.26], [-0.55, 47.43], [-1, 47.36], [-1.55, 47.21], [-2.17, 47.27]],
  garonne: [[0.74, 42.75], [0.6, 43], [0.73, 43.1], [1.23, 43.4], [1.44, 43.6], [1.1, 44], [0.62, 44.2], [0.17, 44.5], [-0.25, 44.55], [-0.57, 44.84], [-0.6, 45.05], [-0.75, 45.3], [-1.05, 45.55]],
  rhone: [[8.38, 46.57], [7.9, 46.3], [7.36, 46.23], [7.07, 46.1], [6.88, 46.35], [6.5, 46.45], [6.14, 46.2], [5.83, 45.95], [5.7, 45.62], [5.2, 45.8], [4.83, 45.76], [4.87, 45.45], [4.89, 44.93], [4.7, 44.4], [4.65, 44.1], [4.8, 43.95], [4.63, 43.68], [4.85, 43.38]],
  rhin: [[9.4, 47.55], [8.6, 47.67], [7.59, 47.56], [7.55, 48], [7.8, 48.57], [8.2, 48.97], [8.45, 49.5], [8.27, 50], [7.6, 50.36], [7, 50.9], [6.6, 51.38]],
};
const FLEUVES = [
  ['seine', 'la Seine', 'Ce fleuve traverse <b>Paris</b>, puis il se jette dans la Manche.'], ['loire', 'la Loire', 'C\'est le plus <b>long</b> fleuve de France. Il passe à Orléans et à Nantes.'], ['garonne', 'la Garonne', 'Ce fleuve passe à <b>Toulouse</b> et à Bordeaux.'],
  ['rhone', 'le Rhône', 'Ce fleuve passe à <b>Lyon</b>, puis il se jette dans la mer Méditerranée.'], ['rhin', 'le Rhin', 'Ce fleuve sépare la France et l\'<b>Allemagne</b>.'],
];
const pays = trace(VOISINS, 'loin') + trace(FRANCE), cadre = '0 0 341 326';
const eaux = Object.values(COURS).map((l) => trace(fil(l), 'eau-douce')).join('');
const reperes = [['Paris', 2.35, 48.86, 6, -7], ['Lyon', 4.83, 45.76, -34, -4], ['Toulouse', 1.44, 43.6, 7, 14], ['Nantes', -1.55, 47.21, -12, -9], ['Strasbourg', 7.7, 48.57, -76, 4]]
  .map(([nom, x, y, dx, dy]) => { const [a, o] = lieu(x, y); return `<circle cx="${a}" cy="${o}" r="4" fill="#3a2b2b"/><text x="${a + dx}" y="${o + dy}">${nom}</text>`; }).join('');
const fleuve = surLaCarte(FLEUVES, 'ce fleuve', atlas(cadre, pays + FLEUVES.map(([k]) => partie(FLEUVES)(k, trace(fil(COURS[k]), 'eau-large') + trace(fil(COURS[k]), 'eau-douce'))).join('') + reperes, 'atlas--haut'));

const pic = ([x, y, k = 1]) => { const [a, o] = lieu(x, y); return `<path class="pic" d="M${a} ${o - 13 * k}l${12 * k} ${20 * k}h${-24 * k}z"/><path d="M${a} ${o - 13 * k}l${4.5 * k} ${7.5 * k}l${-4.5 * k} ${-1.5 * k}l${-4.5 * k} ${1.5 * k}z" fill="#fff"/>`; };
const MASSIFS = [
  ['alpes', 'les Alpes', 'C\'est là qu\'est le <b>mont Blanc</b>, le plus haut sommet de France.', [6.9, 45.95, 1.2], [6.3, 45.4], [7, 45.3, 1.1], [6.1, 44.75], [6.75, 44.6, 1.1], [6.9, 44.05]], ['pyrenees', 'les Pyrénées', 'Ces montagnes séparent la France et l\'<b>Espagne</b>.', [-0.9, 43.02], [-0.1, 42.88, 1.1], [0.7, 42.8, 1.1], [1.5, 42.72], [2.2, 42.62]],
  ['central', 'le Massif central', 'On y trouve de très vieux <b>volcans</b>, au milieu du sud de la France.', [2.8, 45.75], [2.6, 45.1, 1.1], [3.4, 45.2], [3.1, 44.5], [2.2, 44.7, 0.9]], ['jura', 'le Jura', 'Ces montagnes sont entre la France et la <b>Suisse</b>, au nord des Alpes.', [5.65, 46.35, 0.75], [6.05, 46.7, 0.75], [6.5, 47.05, 0.75]],
  ['vosges', 'les Vosges', 'Ces montagnes aux sommets ronds sont tout près de l\'<b>Alsace</b> et du Rhin.', [7, 48.05, 0.75], [7.1, 48.5, 0.75]],
];
const montagne = surLaCarte(MASSIFS.map(([k, nom, indice]) => [k, nom, indice]), 'ces montagnes', atlas(cadre, pays + MASSIFS.map(([k, , , ...p]) => partie(MASSIFS)(k, `<path d="${fil(p)}" class="massif"/>${p.map(pic).join('')}`)).join(''), 'atlas--haut'));

const VILLES = [
  ['paris', 'Paris', 'C\'est la <b>capitale</b> de la France, sur la Seine.', 2.35, 48.86], ['marseille', 'Marseille', 'C\'est un très grand <b>port</b> sur la mer Méditerranée.', 5.37, 43.35], ['lyon', 'Lyon', 'Cette ville est au bord du <b>Rhône</b>, près des Alpes.', 4.83, 45.76],
  ['toulouse', 'Toulouse', 'On y construit des <b>avions</b>, près des Pyrénées, au bord de la Garonne.', 1.44, 43.6], ['nice', 'Nice', 'Cette ville est au bord de la mer, tout près de l\'<b>Italie</b>.', 7.2, 43.75], ['nantes', 'Nantes', 'Cette ville est à l\'ouest, sur la <b>Loire</b>.', -1.55, 47.21],
  ['strasbourg', 'Strasbourg', 'Cette ville de l\'est est au bord du <b>Rhin</b>. On y voit des cigognes !', 7.7, 48.57], ['bordeaux', 'Bordeaux', 'Cette ville du <b>sud-ouest</b> est sur la Garonne, près de l\'océan.', -0.57, 44.84], ['lille', 'Lille', 'Cette ville est tout au <b>nord</b>, près de la Belgique.', 3.06, 50.6],
];
const ville = surLaCarte(VILLES, 'cette ville', atlas(cadre, pays + eaux + VILLES.map(([k, , , x, y]) => { const [a, o] = lieu(x, y); return partie(VILLES)(k, `<circle cx="${a}" cy="${o}" r="23" opacity="0"/><circle class="bouee" cx="${a}" cy="${o}" r="8"/>`); }).join(''), 'atlas--haut atlas--villes'));

// ---------- Les paysages ----------

const scene = (x) => `<svg class="croquis paysage" viewBox="0 0 100 74" aria-hidden="true"><rect width="100" height="74" rx="10" fill="#c9ecfb"/>${x}</svg>`;
const sol = (c, y = 54) => `<path d="M0 ${y}h100v${64 - y}q0 10-10 10H10Q0 74 0 64z" fill="${c}"/>`;
const maison = (x, y, c, k = 1) => `<path d="M${x} ${y}h${14 * k}v${12 * k}h${-14 * k}z" fill="${c}"/><path d="M${x - 2 * k} ${y}l${9 * k}-${9 * k}l${9 * k} ${9 * k}z" fill="#c0504a"/>`;
const PAYSAGES = {
  ville: ['la ville', scene(`${sol('#9aa3ad', 60)}<path d="M8 22h18v40H8z" fill="#7d8fb3"/><path d="M30 8h16v54H30z" fill="#5a6f9c"/><path d="M50 28h20v34H50z" fill="#c98f6b"/><path d="M74 16h18v46H74z" fill="#7d8fb3"/><path d="M12 28h10M12 36h10M12 44h10M34 16h8M34 24h8M34 32h8M34 40h8M54 36h12M54 44h12M78 24h10M78 32h10M78 40h10" stroke="#fff3b0" stroke-width="3" stroke-dasharray="3 2"/>`), 'Il y a de grands immeubles, des tramways et beaucoup d\'habitants.'],
  village: ['le village', scene(`${sol('#9dd07c', 50)}<path d="M46 18h10v36H46z" fill="#efdcb8"/><path d="M44 18l7-14 7 14z" fill="#5a6f9c"/>${maison(12, 42, '#fff3dc')}${maison(28, 48, '#ffe0b8')}${maison(64, 44, '#fff3dc')}${maison(80, 50, '#ffe0b8')}`), 'Il y a quelques maisons serrées autour d\'une place.'],
  campagne: ['la campagne', scene(`${sol('#9dd07c', 40)}<path d="M0 48l44-6 14 32H10Q0 74 0 64z" fill="#f1cf5b"/><path d="M6 54l40-6M4 62l46-7M6 70l48-7" stroke="#d9ad2f" stroke-width="2"/>${maison(68, 40, '#efdcb8', 1.1)}<circle cx="58" cy="38" r="7" fill="#4f9a45"/><path d="M57 42h3v8h-3z" fill="#8a5f3c"/>`), 'Il y a des champs, des prés et des fermes.'],
  littoral: ['le littoral', scene(`<path d="M0 34h100v30q0 10-10 10H10Q0 74 0 64z" fill="#3f9bd1"/><path d="M10 74Q40 46 100 52v12q0 10-10 10z" fill="#f3dca6"/><path d="M26 34V14l14 18z" fill="#fff"/><path d="M16 34h26l-4 6H20z" fill="#c0504a"/><path d="M76 56V38" stroke="#8a5f3c" stroke-width="3"/><path d="M62 42q14-16 28 0z" fill="#ef7f6b"/>`), 'C\'est le bord de la mer, avec des plages, des falaises et des ports.'],
  montagne: ['la montagne', scene(`<path d="M-4 66L28 14l20 32 16-24 40 44z" fill="#8b98a8"/><path d="M28 14l10 16-6-2-5 5-5-5-4 3zM64 22l10 11-6-1-4 4-4-4-3 1z" fill="#fff"/>${sol('#7fbb55', 60)}<path d="M18 62l6-14 6 14zM70 64l6-14 6 14z" fill="#3f8f5a"/>`), 'Il y a des sommets, de la neige et des pentes.'],
};
const REPERES = [
  ['On marche sur la <b>plage</b>, à marée basse.', 'littoral'], ['On monte dans un <b>tramway</b> entre deux immeubles.', 'ville'], ['Le tracteur traverse un grand <b>champ</b> de blé.', 'campagne'], ['Au loin, on voit des <b>sommets</b> couverts de neige.', 'montagne'], ['Les petites maisons entourent l\'<b>église</b> et la place.', 'village'],
  ['Les bateaux rentrent au <b>port</b> avec leurs poissons.', 'littoral'], ['Il y a de grands <b>magasins</b>, des cinémas et du bruit.', 'ville'], ['Les vaches sont dans le pré, loin des autres <b>maisons</b>.', 'campagne'], ['La route monte en <b>lacets</b>, et on prend le téléphérique.', 'montagne'], ['Tout le monde se connaît : il n\'y a que 300 <b>habitants</b>.', 'village'],
];
export function paysage(pioche = []) {
  const [indice, k] = tire(pioche, REPERES), rep = (x) => [x, image(PAYSAGES[x][1], PAYSAGES[x][0])];
  return { ...choix(`${indice} Où est-on ?`, '', rep(k), shuffle(Object.keys(PAYSAGES).filter((x) => x !== k)).slice(0, 3).map(rep), (x) => `${maj(PAYSAGES[x][0])} ? ${PAYSAGES[x][2]}`, `C'est ${b(PAYSAGES[k][0])}. ${PAYSAGES[k][2]}`), layout: undefined };
}

// Ce qu'on trouve dans un paysage, et pas dans les autres
const CHOSES = {
  ville: ['en ville', ['🏢', 'l\'immeuble'], ['🚇', 'le métro'], ['🚋', 'le tramway'], ['🏬', 'le grand magasin']], campagne: ['à la campagne', ['🚜', 'le tracteur'], ['🌾', 'le champ de blé'], ['🐄', 'le troupeau de vaches'], ['🐔', 'le poulailler']],
  littoral: ['au bord de la mer', ['🏖️', 'la plage'], ['⚓', 'le port'], ['🐚', 'le coquillage'], ['🦀', 'le crabe']], montagne: ['à la montagne', ['⛷️', 'la piste de ski'], ['🚡', 'le téléphérique'], ['🏔️', 'le sommet enneigé'], ['🐐', 'le bouquetin']],
};
export function trouver(pioche = []) {
  const k = tire(pioche, Object.keys(CHOSES)), [ou, ...oui] = CHOSES[k], non = Object.keys(CHOSES).filter((x) => x !== k).flatMap((x) => CHOSES[x].slice(1).map((y) => [x, ...y]));
  return toucher(`Touche ${b(3)} choses qu'on trouve surtout ${b(ou)}.`, 'Touche les dessins.', animaux(shuffle([...shuffle(oui).slice(0, 3).map((x) => ['oui', ...x]), ...shuffle(non).slice(0, 3).map(([, e, nom]) => [nom, e, nom])])), 'oui',
    (x) => ({ html: `${maj(x)} ? Cela se trouve plutôt ${b(CHOSES[non.find((y) => y[2] === x)[0]][0])}.` }), `Chaque paysage a ses objets et ses métiers : ici, on est ${b(ou)}.`, true);
}

const VIVRE = [
  ['Où travaille un pêcheur ?', '🎣', 'sur le littoral', ['en montagne', 'en ville, loin de la mer'], 'Il lui faut un port pour son bateau.', 'Le <b>littoral</b>, c\'est le bord de la mer.'],
  ['Où travaille surtout un agriculteur ?', '🚜', 'à la campagne', ['en centre-ville', 'sur la plage'], 'Il lui faut de la place pour ses champs.', 'À la <b>campagne</b>, il cultive la terre et élève des animaux.'],
  ['Où travaille un moniteur de ski ?', '⛷️', 'à la montagne', ['sur le littoral', 'à la campagne'], 'Il lui faut des pentes et de la neige.', 'À la <b>montagne</b>, l\'hiver, les skieurs sont nombreux.'],
  ['Pourquoi les immeubles sont-ils hauts en ville ?', '🏢', 'pour loger beaucoup de monde', ['pour voir la mer', 'pour cultiver du blé'], 'En ville, il y a peu de place au sol.', 'On construit en <b>hauteur</b> : cela loge plus de familles au même endroit.'],
  ['Comment se déplace-t-on surtout dans une grande ville ?', '🚇', 'en métro, en bus ou à pied', ['en tracteur', 'en bateau de pêche'], 'Il y a beaucoup de monde, et peu de place pour les voitures.', 'Les <b>transports en commun</b> emmènent beaucoup de personnes à la fois.'],
  ['Pourquoi les toits sont-ils très pentus à la montagne ?', '🏔️', 'pour que la neige glisse', ['pour faire joli', 'pour sécher le linge'], 'Pense à ce qui tombe l\'hiver.', 'La <b>neige</b> est lourde : sur un toit pentu, elle glisse.'],
  ['À quoi sert un phare ?', '🚨', 'à guider les bateaux la nuit', ['à éclairer la ville', 'à appeler les pompiers'], 'Il est au bord de la mer.', 'Sa lumière montre la côte aux <b>bateaux</b>.'],
  ['Comment appelle-t-on les maisons construites autour d\'une grande ville ?', '🏘️', 'la banlieue', ['le littoral', 'la forêt'], 'On y prend souvent le train pour aller travailler en ville.', 'La <b>banlieue</b> entoure la ville.'],
  ['Qui dirige la commune, au village comme en ville ?', '🏛️', 'le maire', ['le roi', 'le directeur de l\'école'], 'Son bureau est à la mairie.', 'Chaque <b>commune</b> a un maire et une mairie, même un tout petit village.'],
];
const vivre = (pioche = []) => cours(tire(pioche, VIVRE));

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example) => ({ id: `ce2-ge-${id}`, chapter, emoji, title, subtitle, make, intro, example: `<div class="croquis-lecon">${example}</div>` });
const cote = (...l) => l.map(([x, nom]) => `<span>${image(x, nom)}</span>`).join('');
const petite = (x) => `<span>${x}</span>`;

export const LEVELS = [
  L('legende', 'plan', '🗺️', 'La légende', 'à quoi servent les signes', legende, 'Un <b>plan</b> montre un endroit vu d\'en haut. La <b>légende</b> explique ce que veut dire chaque signe.', cote(...SIGNES.slice(0, 3).map(([, nom, x]) => [x, nom]))),
  L('orienter', 'plan', '🧭', 'La rose des vents', 'nord, sud, est, ouest', orienter, 'Sur une carte, le <b>nord</b> est en haut, le <b>sud</b> en bas, l\'<b>est</b> à droite et l\'<b>ouest</b> à gauche.', ROSE),
  L('trajet', 'plan', '🚩', 'Suis le trajet', 'case par case', trajet, 'Pour suivre un <b>trajet</b>, on compte les cases dans la bonne direction, sans compter la case de départ.', cote(['🚩', 'le départ'], [ROSE, 'les directions'])),

  L('continent', 'monde', '🌍', 'Les six continents', 'les grandes terres', continent, 'Sur la Terre, il y a <b>six continents</b> : l\'Europe, l\'Afrique, l\'Asie, l\'Amérique, l\'Océanie et l\'Antarctique.', petite(atlas('0 -2 340 172', TERRES.map(([k]) => trace(CONTINENTS[k], `terre terre--${k}`)).join('')))),
  L('ocean', 'monde', '🌊', 'Les cinq océans', 'la planète bleue', ocean, 'L\'eau couvre presque toute la Terre. Il y a <b>cinq océans</b> : Pacifique, Atlantique, Indien, Arctique et Austral.', petite(atlas('0 -2 340 172', trace(Object.values(CONTINENTS).join(''))))),
  L('europe', 'monde', '🥨', 'La France en Europe', 'nos pays voisins', europe, 'La <b>France</b> est à l\'ouest de l\'<b>Europe</b>. Elle a beaucoup de pays voisins.', petite(atlas('0 90 340 290', trace(PAYS.autres, 'loin') + ETATS.map(([k]) => trace(PAYS[k], k === 'france' ? 'terre is-good' : 'terre')).join('')))),

  L('fleuve', 'france', '🏞️', 'Les grands fleuves', 'Seine, Loire, Garonne…', fleuve, 'Un <b>fleuve</b> est un cours d\'eau qui se jette dans la <b>mer</b>. Voici les cinq plus grands de France.', petite(atlas(cadre, pays + eaux))),
  L('montagne', 'france', '⛰️', 'Les montagnes', 'des Alpes aux Vosges', montagne, 'En France, les plus hautes <b>montagnes</b> sont les Alpes et les Pyrénées. Il y en a d\'autres, plus vieilles et plus rondes.', petite(atlas(cadre, pays + MASSIFS.flatMap((m) => m.slice(3)).map(pic).join('')))),
  L('ville', 'france', '🏙️', 'Les grandes villes', 'de Lille à Marseille', ville, '<b>Paris</b> est la capitale de la France. Beaucoup de grandes villes sont au bord d\'un <b>fleuve</b> ou de la <b>mer</b>.', petite(atlas(cadre, pays + eaux + VILLES.map(([, , , x, y]) => `<circle class="bouee" cx="${lieu(x, y)[0]}" cy="${lieu(x, y)[1]}" r="8"/>`).join('')))),

  L('paysage', 'paysages', '🏖️', 'Où est-on ?', 'cinq paysages de France', paysage, 'Un <b>paysage</b>, c\'est ce qu\'on voit autour de soi : une ville, un village, la campagne, la montagne ou le <b>littoral</b>.', cote(...['ville', 'littoral', 'montagne'].map((k) => [PAYSAGES[k][1], PAYSAGES[k][0]]))),
  L('trouver', 'paysages', '🚜', 'Chaque chose à sa place', 'le tracteur, le port, le métro', trouver, 'On ne voit pas les mêmes choses partout. Le <b>port</b> est au bord de la mer, le <b>métro</b> est en ville.', cote(['⚓', 'le port'], ['🚇', 'le métro'], ['🚜', 'le tracteur'])),
  L('vivre', 'paysages', '🏘️', 'Vivre ici ou là', 'les maisons et les métiers', vivre, 'Les maisons, les métiers et les transports changent avec le <b>paysage</b>.', cote(['🎣', 'le pêcheur'], ['🏢', 'l\'immeuble'], ['⛷️', 'le ski'])),
];
