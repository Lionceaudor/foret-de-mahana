// Mahana, le petit panda mascotte (dessin : dessin.js), et sa garde-robe.
import { peluche, objetSVG, two, eyes, mouth, nose } from './dessin.js';

// Catalogue de la garde-robe, rangé par onglet. Mahana porte un objet de chaque onglet en même temps.
// Prix pensés pour durer : une partie rapporte environ 30 pièces.
export const TABS = [
  { id: 'hat', emoji: '🎩', name: 'Chapeaux', removable: true },
  { id: 'eyes', emoji: '👓', name: 'Lunettes', removable: true },
  { id: 'neck', emoji: '🧣', name: 'Cou', removable: true },
  { id: 'fur', emoji: '🎨', name: 'Pelage' },
  { id: 'decor', emoji: '🏞️', name: 'Décors' },
];

const item = (kind) => (a) => ({ kind, ...a });

// monde : objet trésor, donné quand tous les coffres de ce monde sont ouverts (js/worlds.js) ; il ne s'achète pas
// box : le cadre de l'objet dans le dessin de Mahana, pour sa case de la garde-robe
export const HATS = [
  { id: 'feuille', name: 'Feuille de bambou', price: 0, box: '92 6 59 44' },
  { id: 'noeud', name: 'Joli nœud', price: 60, box: '121 15 59 49' },
  { id: 'casquette', name: 'Casquette', price: 100, box: '18 3 128 63' },
  { id: 'fleurs', name: 'Couronne de fleurs', price: 150, box: '20 15 162 88' },
  { id: 'bonnet', name: 'Bonnet à pompon', price: 200, box: '46 -9 108 73' },
  { id: 'chapeau', name: 'Chapeau de paille', price: 250, box: '18 2 164 62' },
  { id: 'toque', name: 'Toque de chef', price: 300, box: '51 -11 98 67' },
  { id: 'pirate', name: 'Chapeau de pirate', price: 400, box: '32 3 136 51' },
  { id: 'cowboy', name: 'Chapeau de cow-boy', price: 500, box: '10 5 180 63' },
  { id: 'casque', name: 'Casque de musique', price: 600, box: '16 16 168 106' },
  { id: 'magicien', name: 'Chapeau de magicien', price: 750, box: '38 -20 124 85' },
  { id: 'couronne', name: 'Couronne dorée', price: 900, box: '58 -2 84 48' },
  { id: 'licorne', name: 'Corne de licorne', price: 1000, box: '57 -6 86 63' },
  { id: 'coccinelle', name: 'Antennes de coccinelle', monde: 'maths-cp', box: '38 -24 124 74' },
  { id: 'pomme', name: 'Chapeau pomme', monde: 'calcul-cp', box: '46 -28 108 86' },
  { id: 'nid', name: 'Chapeau nid', monde: 'histoires-cp', box: '36 -24 128 84' },
  { id: 'renard', name: 'Oreilles de renard', monde: 'malins-cp', box: '22 -20 156 82' },
  { id: 'perroquet', name: 'Perroquet perché', monde: 'anglais-cp', box: '46 -30 112 88' },
  { id: 'capitaine', name: 'Casquette de capitaine', monde: 'dauphins-cp', box: '24 -30 152 92' },
  { id: 'pousse', name: 'Pot de fleurs', monde: 'serre-cp', box: '40 -44 120 104' },
  { id: 'montgolfiere', name: 'Petite montgolfière', monde: 'ballon-cp', box: '40 -62 120 116' },
  { id: 'amitie', name: 'Couronne de l\'amitié', monde: 'copains-cp', box: '36 -34 128 92' },
  { id: 'explorateur', name: "Chapeau d'explorateur", monde: 'anglais', box: '18 -6 164 66' },
  { id: 'champignon', name: 'Chapeau champignon', monde: 'tables', box: '18 -22 164 82' },
  { id: 'papillons', name: 'Couronne de papillons', monde: 'conjugaison', box: '20 -8 160 88' },
  { id: 'abeille', name: "Antennes d'abeille", monde: 'phrases', box: '38 -26 124 84' },
  { id: 'chantier', name: 'Casque de chantier', monde: 'geometrie', box: '24 -20 152 80' },
  { id: 'veilleuse', name: 'Bonnet à lanterne', monde: 'lecture', box: '40 -26 146 112' },
  { id: 'beret', name: 'Béret au caméléon', monde: 'vocabulaire', box: '30 -34 146 94' },
  { id: 'bain', name: 'Bonnet de bain poisson', monde: 'operations', box: '30 -32 144 98' },
  { id: 'grenouille', name: 'Bonnet grenouille', monde: 'mare', box: '34 -36 132 98' },
  { id: 'chevalier', name: 'Casque de chevalier', monde: 'histoire', box: '34 -46 132 110' },
  { id: 'aviatrice', name: 'Bonnet d\'aviatrice', monde: 'geographie', box: '34 -36 132 98' },
  { id: 'chouette', name: 'Bonnet chouette', monde: 'donnees', box: '34 -36 132 98' },
  { id: 'garde', name: 'Bonnet de la garde', monde: 'bus', box: '30 -46 140 106' },
  { id: 'matelot', name: 'Bonnet de matelot', monde: 'nombres-ce1', box: '34 -44 132 104' },
  { id: 'meuniere', name: 'Toque de meunière', monde: 'calcul-ce1', box: '34 -44 132 104' },
  { id: 'poussin', name: 'Poussin sur la tête', monde: 'tables-ce1', box: '46 -44 108 98' },
  { id: 'loupe', name: 'Casquette de détective', monde: 'problemes-ce1', box: '30 -40 140 104' },
  { id: 'pizza', name: 'Chapeau pizza', monde: 'fractions-ce1', box: '34 -46 132 106' },
  { id: 'rainette', name: 'Grenouille sur la tête', monde: 'mesures-ce1', box: '44 -44 112 104' },
  { id: 'coucou', name: 'Réveil sur la tête', monde: 'temps-ce1', box: '44 -48 112 108' },
  { id: 'panier', name: 'Panier de fruits', monde: 'monnaie-ce1', box: '40 -50 120 110' },
  { id: 'robot', name: 'Casque de robot', monde: 'geometrie-ce1', box: '30 -56 140 110' },
  { id: 'ruche', name: 'Chapeau ruche', monde: 'sons-ce1', box: '30 -60 140 120' },
  { id: 'plume', name: 'Encrier et plume', monde: 'grammaire-ce1', box: '30 -60 140 120' },
  { id: 'pommier', name: 'Branche de pommier', monde: 'verbes-ce1', box: '30 -60 140 120' },
  { id: 'lanterne', name: 'Lanterne en papier', monde: 'lecture-ce1', box: '30 -60 140 120' },
  { id: 'palette', name: 'Béret et pinceau', monde: 'mots-ce1', box: '30 -60 140 120' },
  { id: 'melon', name: 'Chapeau melon', monde: 'anglais-ce1', box: '30 -60 140 120' },
  { id: 'nenuphar', name: 'Chapeau nénuphar', monde: 'sciences-ce1', box: '30 -60 140 120' },
  { id: 'facteur', name: 'Casquette de facteur', monde: 'temps-espace-ce1', box: '30 -60 140 120' },
  { id: 'pompiere', name: 'Casque de pompière', monde: 'civique-ce1', box: '30 -60 140 120' },
].map(item('hat'));

export const GLASSES = [
  { id: 'lunettes', name: 'Lunettes rondes', price: 120, box: '52 71 96 42' },
  { id: 'soleil', name: 'Lunettes de soleil', price: 180, box: '32 74 136 38' },
  { id: 'coeur', name: 'Lunettes cœur', price: 250, box: '52 72 97 40' },
  { id: 'etoiles', name: 'Lunettes étoiles', price: 350, box: '48 67 104 48' },
  { id: 'masque', name: 'Masque de super-héros', price: 450, box: '16 69 149 44' },
  { id: 'monocle', name: 'Monocle', price: 550, box: '106 70 44 92' },
  { id: 'livres', name: 'Lunettes livres', monde: 'francais-cp', box: '40 66 120 52' },
  { id: 'ski', name: 'Lunettes de ski', monde: 'nombres', box: '16 62 168 58' },
  { id: 'plongee', name: 'Masque de plongée', monde: 'mesures', box: '30 10 164 110' },
].map(item('eyes'));

export const NECK = [
  { id: 'papillon', name: 'Nœud papillon', price: 100, box: '70 158 60 36' },
  { id: 'echarpe', name: 'Écharpe', price: 180, box: '26 148 148 56' },
  { id: 'lei', name: 'Collier de fleurs', price: 250, box: '21 144 159 56' },
  { id: 'perles', name: 'Collier de perles', price: 350, box: '31 155 138 41' },
  { id: 'medaille', name: "Médaille d'or", price: 600, box: '66 146 68 57' },
  { id: 'carottes', name: 'Collier de carottes', monde: 'mesures-cp', box: '26 142 148 72' },
  { id: 'gousset', name: 'Montre à gousset', monde: 'heure', box: '44 142 112 84' },
  { id: 'noisettes', name: 'Collier de noisettes', monde: 'monnaie', box: '26 144 148 66' },
  { id: 'tricolore', name: 'Écharpe tricolore', monde: 'civique', box: '26 138 148 84' },
].map(item('neck'));

// Couleurs du pelage : dark = taches/oreilles, inner = intérieur des oreilles, face = visage
export const FURS = [
  { id: 'noir', name: 'Panda noir et blanc', price: 0, dark: '#2f2a2a', inner: '#6d5f5f', face: '#fff' },
  { id: 'brun', name: 'Panda brun', price: 150, dark: '#6b4a3a', inner: '#a07f6b', face: '#fbf3ea' },
  { id: 'roux', name: 'Panda roux', price: 250, dark: '#b5532a', inner: '#e3925f', face: '#fff4e6' },
  { id: 'gris', name: 'Panda gris nuage', price: 300, dark: '#6b7280', inner: '#9ca3af', face: '#fff' },
  { id: 'rose', name: 'Panda rose', price: 400, dark: '#d1608f', inner: '#f3a6c4', face: '#fff' },
  { id: 'menthe', name: 'Panda menthe', price: 450, dark: '#2e9e8a', inner: '#7fd3c4', face: '#f2fffc' },
  { id: 'nuit', name: 'Panda bleu nuit', price: 550, dark: '#3b4b8c', inner: '#7f8fd0', face: '#f3f5ff' },
  { id: 'violet', name: 'Panda violet', price: 650, dark: '#7b4bb5', inner: '#b394e0', face: '#fbf7ff' },
  { id: 'or', name: 'Panda doré', price: 1000, dark: '#b8860b', inner: '#e8c25a', face: '#fffbea' },
].map(item('fur'));

// Décors : le fond derrière Mahana (img/decors, classe decor--id)
export const DECORS = [
  { id: 'foret', name: 'Forêt de bambous', price: 0 },
  { id: 'plage', name: 'La plage', price: 300 },
  { id: 'neige', name: 'La montagne enneigée', price: 400 },
  { id: 'mer', name: 'Le fond de la mer', price: 500 },
  { id: 'ciel-nuit', name: 'La nuit étoilée', price: 650 },
  { id: 'arc', name: "L'arc-en-ciel", price: 800 },
].map(item('decor'));

export const CATALOG = [...HATS, ...GLASSES, ...NECK, ...FURS, ...DECORS];
// Chaque objet doit avoir un identifiant unique (sinon on achète le mauvais : bug de « nuit » en déc. 2026)
if (new Set(CATALOG.map((a) => a.id)).size !== CATALOG.length) console.error('Garde-robe : identifiants en double');
export const findItem = (id) => CATALOG.find((a) => a.id === id);
export const furOf = (id) => FURS.find((f) => f.id === id) || FURS[0];

// Tenue complète d'un joueur, à passer à mahanaSVG : mahanaSVG({ ...look(p), size })
export const look = (p) => ({ hat: p.wear?.hat, eyes: p.wear?.eyes, neck: p.wear?.neck, fur: p.fur });

function accessory(id) {
  switch (id) {
    case 'feuille':
      return `<g transform="rotate(-20 118 34)">
        <path d="M100 40 Q118 10 146 22 Q126 44 100 40 Z" fill="#7cc576" stroke="#3f8f3a" stroke-width="2.5"/>
        <path d="M102 39 Q122 26 142 23" stroke="#3f8f3a" stroke-width="2" fill="none"/></g>`;
    case 'noeud':
      return `<g transform="translate(150 40) rotate(20)">
        <path d="M0 0 L-22 -14 L-22 14 Z M0 0 L22 -14 L22 14 Z" fill="#ff80ab" stroke="#c2185b" stroke-width="2.5" stroke-linejoin="round"/>
        <circle r="6" fill="#ff4081" stroke="#c2185b" stroke-width="2.5"/></g>`;
    case 'fleurs': {
      const cols = ['#ff8a80', '#ffd54f', '#f8bbd0', '#ba68c8', '#81d4fa', '#ff8a80', '#ffd54f'];
      return cols.map((c, i) => {
        const a = Math.PI + (i / (cols.length - 1)) * Math.PI;
        const x = 100 + Math.cos(a) * 66, y = 88 + Math.sin(a) * 58;
        return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
          ${[0, 1, 2, 3, 4].map((k) => `<circle cx="${(Math.cos(k * 1.2566) * 6).toFixed(1)}" cy="${(Math.sin(k * 1.2566) * 6).toFixed(1)}" r="5.5" fill="${c}"/>`).join('')}
          <circle r="4" fill="#fff59d"/></g>`;
      }).join('');
    }
    case 'lunettes':
      return `<g fill="rgba(200,230,255,.35)" stroke="#8d6e63" stroke-width="4">
        <circle cx="73" cy="92" r="17"/><circle cx="127" cy="92" r="17"/>
        <path d="M90 90 Q100 84 110 90" fill="none"/></g>`;
    case 'chapeau':
      return `<g>
        <ellipse cx="100" cy="44" rx="78" ry="16" fill="#f4d58d" stroke="#b8893b" stroke-width="3"/>
        <path d="M60 44 Q62 6 100 6 Q138 6 140 44 Z" fill="#f4d58d" stroke="#b8893b" stroke-width="3"/>
        <path d="M61 36 Q100 46 139 36 L140 44 Q100 54 60 44 Z" fill="#e57373"/>
        <circle cx="128" cy="34" r="6" fill="#fff59d" stroke="#f9a825" stroke-width="2"/></g>`;
    case 'couronne':
      return `<g transform="translate(0 -4)">
        <path d="M66 46 L62 12 L82 30 L100 6 L118 30 L138 12 L134 46 Z" fill="#ffd54f" stroke="#f9a825" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="100" cy="32" r="5" fill="#e91e63"/><circle cx="80" cy="38" r="4" fill="#42a5f5"/><circle cx="120" cy="38" r="4" fill="#66bb6a"/></g>`;
    case 'casquette':
      return `<g>
        <path d="M58 52 Q60 12 100 12 Q140 12 142 52 Z" fill="#42a5f5" stroke="#1565c0" stroke-width="3" stroke-linejoin="round"/>
        <path d="M100 12 L100 52" stroke="#1565c0" stroke-width="2"/>
        <circle cx="100" cy="12" r="5" fill="#1565c0"/>
        <path d="M56 50 Q30 50 22 62 Q50 64 80 54 Z" fill="#1e88e5" stroke="#1565c0" stroke-width="3" stroke-linejoin="round"/></g>`;
    case 'soleil':
      return `<g stroke="#212121" stroke-width="4">
        <path d="M54 82 H92 Q92 108 73 108 Q54 108 54 82 Z" fill="#37474f"/>
        <path d="M108 82 H146 Q146 108 127 108 Q108 108 108 82 Z" fill="#37474f"/>
        <path d="M92 86 Q100 80 108 86 M54 84 L36 78 M146 84 L164 78" fill="none"/>
        <path d="M62 88 L70 88" stroke="#90a4ae" stroke-width="3" stroke-linecap="round"/>
        <path d="M116 88 L124 88" stroke="#90a4ae" stroke-width="3" stroke-linecap="round"/></g>`;
    case 'bonnet':
      return `<g>
        <path d="M54 54 Q54 6 100 6 Q146 6 146 54 Z" fill="#ef5350" stroke="#c62828" stroke-width="3" stroke-linejoin="round"/>
        <path d="M76 12 L76 50 M100 6 L100 50 M124 12 L124 50" stroke="#e53935" stroke-width="4"/>
        <rect x="50" y="44" width="100" height="16" rx="8" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
        <circle cx="100" cy="6" r="11" fill="#fff" stroke="#e0e0e0" stroke-width="3"/></g>`;
    case 'casque':
      return `<g>
        <path d="M34 92 Q30 22 100 20 Q170 22 166 92" fill="none" stroke="#7e57c2" stroke-width="9" stroke-linecap="round"/>
        <rect x="20" y="78" width="24" height="40" rx="11" fill="#9575cd" stroke="#5e35b1" stroke-width="3"/>
        <rect x="156" y="78" width="24" height="40" rx="11" fill="#9575cd" stroke="#5e35b1" stroke-width="3"/>
        <text x="168" y="70" font-size="20" fill="#7e57c2">♪</text></g>`;
    case 'licorne':
      return `<g>
        <path d="M88 44 L100 -2 L112 44 Z" fill="#fff59d" stroke="#f9a825" stroke-width="3" stroke-linejoin="round"/>
        <path d="M92 32 L108 26 M95 20 L106 15" stroke="#f9a825" stroke-width="2.5"/>
        <circle cx="76" cy="42" r="7" fill="#f8bbd0"/><circle cx="124" cy="42" r="7" fill="#b3e5fc"/>
        <circle cx="66" cy="48" r="5" fill="#e1bee7"/><circle cx="134" cy="48" r="5" fill="#c8e6c9"/></g>`;
    case 'noel':
      return `<g>
        <path d="M54 50 Q64 8 112 8 Q150 10 164 44 Q170 60 178 70 L166 76 Q156 56 140 46 Z" fill="#e53935" stroke="#b71c1c" stroke-width="3" stroke-linejoin="round"/>
        <rect x="46" y="40" width="108" height="20" rx="10" fill="#fff" stroke="#e0e0e0" stroke-width="3"/>
        <circle cx="174" cy="76" r="12" fill="#fff" stroke="#e0e0e0" stroke-width="3"/></g>`;
    case 'toque':
      return `<g stroke="#d7d2cc" stroke-width="3">
        <circle cx="72" cy="24" r="17" fill="#fff"/><circle cx="128" cy="24" r="17" fill="#fff"/><circle cx="100" cy="14" r="21" fill="#fff"/>
        <rect x="64" y="28" width="72" height="24" rx="5" fill="#fff"/>
        <path d="M80 34 V48 M100 34 V48 M120 34 V48" stroke="#e8e3dd"/></g>`;
    case 'pirate':
      return `<g>
        <path d="M36 50 Q60 0 100 8 Q140 0 164 50 Q100 30 36 50 Z" fill="#263238" stroke="#11181c" stroke-width="3" stroke-linejoin="round"/>
        <path d="M44 46 Q100 28 156 46" stroke="#ffca28" stroke-width="3.5" fill="none"/>
        <circle cx="100" cy="22" r="8" fill="#fff"/><rect x="96" y="27" width="8" height="5" rx="1.5" fill="#fff"/>
        <circle cx="97" cy="21" r="2" fill="#263238"/><circle cx="103" cy="21" r="2" fill="#263238"/>
        <path d="M86 34 L114 42 M114 34 L86 42" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
    case 'cowboy':
      return `<g>
        <path d="M66 46 Q60 4 86 10 Q100 20 114 10 Q140 4 134 46 Z" fill="#a0612d" stroke="#6d3f17" stroke-width="3" stroke-linejoin="round"/>
        <path d="M66 38 Q100 46 134 38 L135 46 Q100 54 65 46 Z" fill="#5d3a1a"/>
        <path d="M14 40 Q30 58 100 54 Q170 58 186 40 Q176 62 100 64 Q24 62 14 40 Z" fill="#b5713a" stroke="#6d3f17" stroke-width="3" stroke-linejoin="round"/>
        <path d="M100 33 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 Z" fill="#ffd54f"/></g>`;
    case 'magicien':
      return `<g>
        <path d="M58 50 L112 -16 L142 50 Z" fill="#5e35b1" stroke="#3b1f86" stroke-width="3" stroke-linejoin="round"/>
        <ellipse cx="100" cy="50" rx="58" ry="11" fill="#4527a0" stroke="#3b1f86" stroke-width="3"/>
        <text x="84" y="40" font-size="16" fill="#ffd54f">★</text><text x="108" y="22" font-size="12" fill="#ffd54f">★</text><text x="116" y="44" font-size="10" fill="#fff59d">✦</text></g>`;
    case 'coeur': {
      const h = (cx) => `<path d="M${cx} 108 C${cx - 26} 92 ${cx - 20} 66 ${cx} 80 C${cx + 20} 66 ${cx + 26} 92 ${cx} 108 Z"/>`;
      return `<g fill="rgba(255,82,120,.45)" stroke="#e91e63" stroke-width="4" stroke-linejoin="round">${h(73)}${h(127)}
        <path d="M92 86 Q100 80 108 86" fill="none"/></g>`;
    }
    case 'etoiles': {
      const st = (cx, cy) => Array.from({ length: 10 }, (_, k) => {
        const r = k % 2 ? 10 : 22, a = -Math.PI / 2 + (k * Math.PI) / 5;
        return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
      }).join(' ');
      return `<g fill="rgba(255,213,79,.55)" stroke="#f9a825" stroke-width="3.5" stroke-linejoin="round">
        <polygon points="${st(73, 93)}"/><polygon points="${st(127, 93)}"/><path d="M93 88 Q100 82 107 88" fill="none"/></g>`;
    }
    case 'masque':
      return `<path fill-rule="evenodd" d="M40 80 Q70 66 100 82 Q130 66 160 80 Q164 100 146 108 Q128 114 100 100 Q72 114 54 108 Q36 100 40 80 Z
        M73 80 a12 11 0 1 0 0.1 0 Z M127 80 a12 11 0 1 0 0.1 0 Z" fill="#e53935" stroke="#b71c1c" stroke-width="3"/>
        <path d="M40 82 L22 74 M40 86 L20 90" stroke="#e53935" stroke-width="5" stroke-linecap="round"/>`;
    case 'monocle':
      return `<g fill="none" stroke="#c99a2e" stroke-width="4">
        <circle cx="127" cy="91" r="17" fill="rgba(200,230,255,.3)"/>
        <path d="M140 103 Q150 130 142 158" stroke-width="2" stroke-dasharray="3 3"/></g>`;
    case 'papillon':
      return `<g transform="translate(100 176)">
        <path d="M0 0 L-26 -14 L-26 14 Z M0 0 L26 -14 L26 14 Z" fill="#e53935" stroke="#b71c1c" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="-16" cy="-3" r="2.5" fill="#fff"/><circle cx="-18" cy="6" r="2.5" fill="#fff"/><circle cx="16" cy="-3" r="2.5" fill="#fff"/><circle cx="18" cy="6" r="2.5" fill="#fff"/>
        <rect x="-6" y="-7" width="12" height="14" rx="4" fill="#c62828"/></g>`;
    case 'tricolore':
      return `<g fill="none" stroke-linejoin="round"><path d="M44 150 Q88 168 146 212" stroke="#7a5a12" stroke-width="31"/><path d="M41 157.500 Q84 176 139 219" stroke="#e23c43" stroke-width="9"/><path d="M44 150 Q88 168 146 212" stroke="#ffffff" stroke-width="9"/><path d="M47.500 142 Q92 160 152 204" stroke="#2a56c6" stroke-width="9"/></g>
        <path d="M128 206 L156 218 L150 226 L122 214 Z" fill="#ffd257" stroke="#7a5a12" stroke-width="2"/>`;
    case 'echarpe':
      return `<g stroke="#00796b" stroke-width="3" stroke-linejoin="round">
        <path d="M34 152 Q100 186 166 152 L170 170 Q100 204 30 170 Z" fill="#26a69a"/>
        <path d="M124 176 L120 200 L144 200 L146 172 Z" fill="#26a69a"/>
        <path d="M60 164 L56 182 M100 174 L100 192 M140 164 L144 182" stroke="#ffeb3b" stroke-width="5"/></g>`;
    case 'lei': {
      const cols = ['#ff8a80', '#ffd54f', '#f48fb1', '#ff7043', '#ffffff', '#f48fb1', '#ffd54f', '#ff8a80'];
      return cols.map((c, i) => {
        const t = i / (cols.length - 1), a = Math.PI * (0.92 - 0.84 * t);
        const x = 100 + Math.cos(a) * 66, y = 150 + Math.sin(a) * 36;
        return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
          ${[0, 1, 2, 3, 4].map((k) => `<ellipse cx="${(Math.cos(k * 1.2566) * 6).toFixed(1)}" cy="${(Math.sin(k * 1.2566) * 6).toFixed(1)}" rx="6" ry="5" fill="${c}" stroke="#e57373" stroke-width=".8"/>`).join('')}
          <circle r="3.5" fill="#ffeb3b"/></g>`;
      }).join('');
    }
    case 'perles':
      return Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI * (0.9 - 0.8 * (i / 12));
        return `<circle cx="${(100 + Math.cos(a) * 62).toFixed(1)}" cy="${(156 + Math.sin(a) * 30).toFixed(1)}" r="6" fill="#fffdf7" stroke="#d8cfc4" stroke-width="2"/>`;
      }).join('');
    case 'medaille':
      return `<g>
        <path d="M70 150 L96 184 L104 184 L130 150 L118 150 L100 176 L82 150 Z" fill="#1e88e5" stroke="#1565c0" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="100" cy="186" r="13" fill="#ffd54f" stroke="#f9a825" stroke-width="3"/>
        <path d="M100 179 l2.2 4.6 5 .7 -3.6 3.4 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.4 5 -.7 Z" fill="#f9a825"/></g>`;
    case 'coccinelle':
      return `<path d="M82 40 Q74 14 56 2 M118 40 Q126 14 144 2" fill="none" stroke="#33231f" stroke-width="5" stroke-linecap="round"/>
        <circle cx="55" cy="-4" r="14" fill="#e53935" stroke="#a31515" stroke-width="3"/><circle cx="145" cy="-4" r="14" fill="#e53935" stroke="#a31515" stroke-width="3"/>
        <g fill="#33231f"><circle cx="50" cy="-8" r="3"/><circle cx="60" cy="-6" r="3"/><circle cx="54" cy="3" r="3"/><circle cx="140" cy="-8" r="3"/><circle cx="150" cy="-6" r="3"/><circle cx="144" cy="3" r="3"/></g>
        <path d="M58 44 Q100 22 142 44" fill="none" stroke="#e53935" stroke-width="9" stroke-linecap="round"/>`;
    case 'pomme':
      return `<path d="M100 2 Q98 -12 106 -20" fill="none" stroke="#6d3f17" stroke-width="6" stroke-linecap="round"/>
        <path d="M106 -8 Q118 -28 140 -20 Q130 0 106 -8 Z" fill="#7cc576" stroke="#3f8f3a" stroke-width="2.5"/>
        <path d="M100 4 C82 -10 50 0 50 32 Q50 46 56 54 Q100 40 144 54 Q150 46 150 32 C150 0 118 -10 100 4 Z" fill="#e53935" stroke="#a31515" stroke-width="3" stroke-linejoin="round"/>
        <path d="M62 30 Q62 14 76 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
    case 'nid':
      return `<path d="M78 24 C76 -4 84 -18 100 -18 C116 -18 124 -4 122 24 Z" fill="#ffd54f" stroke="#e0a21b" stroke-width="3"/>
        <path d="M94 -17 Q92 -24 98 -22 Q100 -28 104 -21 Q110 -22 106 -16" fill="#ffd54f" stroke="#e0a21b" stroke-width="2.5"/>
        <circle cx="91" cy="0" r="3.6" fill="#33231f"/><circle cx="109" cy="0" r="3.6" fill="#33231f"/>
        <path d="M93 7 L107 7 L100 16 Z" fill="#f4812a" stroke="#c55c10" stroke-width="2" stroke-linejoin="round"/>
        <path d="M42 22 Q100 36 158 22 Q158 56 100 56 Q42 56 42 22 Z" fill="#a0703f" stroke="#6d4520" stroke-width="3" stroke-linejoin="round"/>
        <path d="M48 34 L86 46 M60 48 L104 34 M92 50 L138 34 M116 48 L154 32 M74 32 L122 48" stroke="#d9ab6c" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M42 24 L38 16 M158 24 L163 15" stroke="#6d4520" stroke-width="4" stroke-linecap="round"/>`;
    case 'renard':
      return two((t) => `<g ${t}><path d="M28 56 C24 26 32 -4 44 -14 C64 -4 82 16 88 36 Q54 38 28 56 Z" fill="#f0782c" stroke="#b04a10" stroke-width="3" stroke-linejoin="round"/>
        <path d="M34 14 C36 0 40 -10 44 -14 C52 -10 60 -4 66 3 Q48 2 34 14 Z" fill="#4a2c25"/>
        <path d="M42 40 C40 26 42 16 46 12 C56 16 66 24 72 32 Q56 32 42 40 Z" fill="#fff3e4"/></g>`);
    case 'perroquet':
      return `<path d="M88 30 C70 34 58 46 52 56 L72 52 L84 48 Z" fill="#1e88e5" stroke="#0d4f94" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M78 34 C72 0 90 -26 114 -24 C138 -22 142 4 130 24 C122 40 88 46 78 34 Z" fill="#e53935" stroke="#a31515" stroke-width="3"/>
        <path d="M80 12 C96 4 110 14 106 34 C98 42 86 42 78 34 C76 26 77 18 80 12 Z" fill="#ffd54f" stroke="#d99a14" stroke-width="2.5"/><path d="M78 30 C88 28 98 30 104 36 C96 42 86 42 78 34 Z" fill="#1e88e5"/>
        <ellipse cx="122" cy="-6" rx="11" ry="10" fill="#ffffff"/><circle cx="122" cy="-7" r="4.5" fill="#33231f"/><circle cx="120.5" cy="-9" r="1.5" fill="#ffffff"/>
        <path d="M133 -10 C150 -12 152 6 142 14 C142 6 138 4 131 4 Z" fill="#4a4a55" stroke="#26262e" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M100 40 V47 M112 38 V46" stroke="#8a6a2a" stroke-width="5" stroke-linecap="round"/>`;
    case 'explorateur':
      return `<path d="M52 42 Q52 -2 100 -2 Q148 -2 148 42 Z" fill="#dcc08a" stroke="#93733a" stroke-width="3"/>
        <path d="M100 -2 V34 M76 4 Q70 18 70 36 M124 4 Q130 18 130 36" fill="none" stroke="#b8995c" stroke-width="2.5"/>
        <path d="M22 50 Q50 32 100 32 Q150 32 178 50 Q150 58 100 56 Q50 58 22 50 Z" fill="#dcc08a" stroke="#93733a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M53 33 Q100 22 147 33 L148 42 Q100 30 52 42 Z" fill="#8a4b32"/>
        <circle cx="100" cy="30" r="8" fill="#ffd54f" stroke="#c98a12" stroke-width="2.5"/><path d="M100 25 L102 30 L100 35 L98 30 Z" fill="#c0392b"/>`;
    case 'champignon':
      return `<path d="M22 44 C22 4 58 -18 100 -18 C142 -18 178 4 178 44 Q178 54 166 54 Q100 40 34 54 Q22 54 22 44 Z" fill="#e53935" stroke="#a31515" stroke-width="3" stroke-linejoin="round"/>
        <g fill="#ffffff"><ellipse cx="100" cy="6" rx="16" ry="13"/><ellipse cx="56" cy="18" rx="11" ry="10"/><ellipse cx="144" cy="18" rx="11" ry="10"/><ellipse cx="78" cy="36" rx="7" ry="5"/><ellipse cx="124" cy="36" rx="7" ry="5"/><ellipse cx="34" cy="42" rx="6" ry="6"/><ellipse cx="166" cy="42" rx="6" ry="6"/></g>`;
    case 'papillons': {
      const bug = (x, y, r, a, b) => `<g transform="translate(${x} ${y}) rotate(${r})"><g stroke="#5d4037" stroke-width="1.5"><path d="M-1 -1 C-9 -18 -23 -13 -18 -2 C-15 4 -6 3 -1 0Z M1 -1 C9 -18 23 -13 18 -2 C15 4 6 3 1 0Z" fill="${a}"/><path d="M-1 1 C-11 4 -14 15 -7 15 C-3 15 -1 8 -1 1Z M1 1 C11 4 14 15 7 15 C3 15 1 8 1 1Z" fill="${b}"/></g>
        <path d="M0 -7 V11" stroke="#5d4037" stroke-width="4" stroke-linecap="round"/></g>`;
      return '<path d="M34 74 Q50 30 100 30 Q150 30 166 74" fill="none" stroke="#5aa845" stroke-width="7" stroke-linecap="round"/>'
        + bug(42, 56, -48, '#4fc3f7', '#fff176') + bug(67, 33, -22, '#ffb74d', '#ef6f8e') + bug(133, 33, 22, '#ffb74d', '#ef6f8e') + bug(158, 56, 48, '#4fc3f7', '#fff176') + bug(100, 20, 0, '#ba68c8', '#f48fb1');
    }
    case 'abeille':
      return `<path d="M82 38 Q78 14 58 4 M118 38 Q122 14 142 4" fill="none" stroke="#33231f" stroke-width="5" stroke-linecap="round"/>
        <circle cx="54" cy="-4" r="11" fill="#ffca28" stroke="#b97f00" stroke-width="3"/><circle cx="146" cy="-4" r="11" fill="#ffca28" stroke="#b97f00" stroke-width="3"/>
        <path d="M56 50 Q100 24 144 50" fill="none" stroke="#ffca28" stroke-width="13" stroke-linecap="round"/>
        <path d="M71 36 L76 49 M90 31 L92 44 M110 31 L108 44 M129 36 L124 49" stroke="#33231f" stroke-width="6"/>`;
    case 'veilleuse':
      return `<path d="M48 40 Q52 -16 104 -20 Q150 -18 166 26 Q146 12 132 14 Q150 26 152 40 Z" fill="#3b53a8" stroke="#1f2f6e" stroke-width="3" stroke-linejoin="round"/>
        <g fill="#ffe27a"><circle cx="78" cy="14" r="4"/><circle cx="102" cy="-4" r="3"/><circle cx="112" cy="20" r="4"/><circle cx="138" cy="4" r="3"/></g>
        <path d="M46 40 Q100 22 154 40 Q160 50 150 54 Q100 38 50 54 Q40 50 46 40 Z" fill="#fff8e8" stroke="#c9b98f" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="166" cy="50" r="19" fill="#ffd45c" opacity="0.4"/><path d="M166 26 V34" stroke="#8a5f1d" stroke-width="3"/>
        <rect x="156" y="36" width="20" height="26" rx="7" fill="#ffd45c" stroke="#8a5f1d" stroke-width="3"/><path d="M154 36 H178 M154 62 H178" stroke="#8a5f1d" stroke-width="4" stroke-linecap="round"/><circle cx="166" cy="49" r="5" fill="#fffbe0"/>`;
    case 'beret':
      return `<path d="M36 32 C30 4 66 -10 106 -8 C148 -6 172 12 164 32 C158 44 130 44 100 42 C70 44 40 44 36 32 Z" fill="#e2574c" stroke="#9c2c24" stroke-width="3" stroke-linejoin="round"/>
        <path d="M50 42 Q100 28 150 42 Q154 50 146 53 Q100 40 54 53 Q46 50 50 42 Z" fill="#b83c32" stroke="#9c2c24" stroke-width="3" stroke-linejoin="round"/>
        <g fill="none" stroke="#5aa845" stroke-width="6" stroke-linecap="round"><path d="M78 -10 Q58 -14 58 1 Q60 12 69 8 Q74 3 68 0"/><path d="M88 -8 L84 2 M112 -8 L117 2"/></g>
        <path d="M74 -9 Q78 -31 100 -30 Q113 -39 124 -29 Q140 -24 141 -15 Q134 -7 119 -8 Q98 0 74 -9 Z" fill="#8fd06f" stroke="#4f9438" stroke-width="2.5" stroke-linejoin="round"/>
        <g fill="#ffd54f"><circle cx="90" cy="-17" r="3"/><circle cx="101" cy="-21" r="2.5"/><circle cx="104" cy="-12" r="3"/></g><circle cx="122" cy="-20" r="6" fill="#ffffff"/><circle cx="123" cy="-20" r="3" fill="#33231f"/>`;
    case 'bain':
      return `<path d="M96 -12 Q104 -34 124 -26 Q118 -16 126 -4 Z" fill="#e97a4f" stroke="#b4522c" stroke-width="3" stroke-linejoin="round"/>
        <path d="M42 50 Q38 -14 100 -14 Q162 -14 158 50 Q100 30 42 50 Z" fill="#ff9f6b" stroke="#b4522c" stroke-width="3" stroke-linejoin="round"/>
        <g fill="none" stroke="#ffd2b3" stroke-width="4" stroke-linecap="round"><path d="M72 6 q8 9 16 0 M96 2 q8 9 16 0 M120 8 q8 9 16 0 M84 20 q8 9 16 0 M108 20 q8 9 16 0"/></g>
        <circle cx="62" cy="20" r="9" fill="#ffffff"/><circle cx="60" cy="20" r="4.5" fill="#33231f"/>
        <path d="M40 46 Q100 24 160 46 Q164 56 156 58 Q100 38 44 58 Q36 56 40 46 Z" fill="#2f9fd0" stroke="#1c6f96" stroke-width="3" stroke-linejoin="round"/>`;
    case 'pousse':
      return `<path d="M100 -6 V-22 M100 -8 Q78 -8 74 -28 Q96 -28 100 -8 Q104 -28 126 -28 Q122 -8 100 -8" fill="#7cc455" stroke="#3f7a2a" stroke-width="3" stroke-linejoin="round"/>
        <g fill="#f58fb0" stroke="#b8486f" stroke-width="2"><circle cx="100" cy="-36" r="6"/><circle cx="108" cy="-29" r="6"/><circle cx="105" cy="-20" r="6"/><circle cx="95" cy="-20" r="6"/><circle cx="92" cy="-29" r="6"/></g><circle cx="100" cy="-27" r="6" fill="#ffd45c"/>
        <path d="M58 6 H142 L152 50 Q100 30 48 50 Z" fill="#d9804f" stroke="#8a4a28" stroke-width="3" stroke-linejoin="round"/>
        <path d="M52 -8 H148 Q152 -8 152 -4 V6 Q152 10 148 10 H52 Q48 10 48 6 V-4 Q48 -8 52 -8 Z" fill="#ea9a68" stroke="#8a4a28" stroke-width="3"/><path d="M66 22 Q100 12 134 22" fill="none" stroke="#ffe0c2" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 9"/>`;
    case 'amitie':
      return `<path d="M46 46 L42 -6 L66 14 L82 -20 L100 8 L118 -20 L134 14 L158 -6 L154 46 Q100 26 46 46 Z" fill="#ffd45c" stroke="#a8740a" stroke-width="3" stroke-linejoin="round"/>
        <g fill="#8c5fc7" stroke="#4d2a80" stroke-width="2"><circle cx="42" cy="-10" r="6"/><circle cx="82" cy="-24" r="6"/><circle cx="118" cy="-24" r="6"/><circle cx="158" cy="-10" r="6"/></g>
        <g fill="#ef5f7e" stroke="#9c2743" stroke-width="2" stroke-linejoin="round"><path d="M100 32 q-16 -10 -10 -18 q6 -5 10 2 q4 -7 10 -2 q6 8 -10 18z"/><path d="M66 36 q-12 -7 -8 -13 q5 -4 8 2 q3 -6 8 -2 q4 6 -8 13z"/><path d="M134 36 q-12 -7 -8 -13 q5 -4 8 2 q3 -6 8 -2 q4 6 -8 13z"/></g>`;
    case 'montgolfiere':
      return `<path d="M84 10 L92 26 M116 10 L108 26" stroke="#7c5433" stroke-width="3"/><path d="M100 -58 C140 -58 148 -26 134 -8 Q126 4 116 12 H84 Q74 4 66 -8 C52 -26 60 -58 100 -58 Z" fill="#ef6a55" stroke="#8f2a1f" stroke-width="3" stroke-linejoin="round"/>
        <path d="M100 -58 C120 -50 120 -8 108 12 H92 C80 -8 80 -50 100 -58 Z" fill="#ffe08a"/><path d="M62 -26 Q100 -12 138 -26" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 11"/>
        <path d="M80 26 H120 L116 48 Q100 42 84 48 Z" fill="#c98a55" stroke="#7c5433" stroke-width="3" stroke-linejoin="round"/><path d="M82 34 H118" stroke="#7c5433" stroke-width="2"/>`;
    case 'chevalier':
      return `<path d="M100 -16 Q92 -44 122 -42 Q150 -38 156 -10 Q140 -24 122 -22 Q108 -20 100 -10 Z" fill="#d9534e" stroke="#8f2f2b" stroke-width="3" stroke-linejoin="round"/>
        <path d="M42 50 Q38 -14 100 -14 Q162 -14 158 50 Q100 30 42 50 Z" fill="#c3ccd8" stroke="#5f6c7d" stroke-width="3" stroke-linejoin="round"/>
        <path d="M94 -14 H106 V34 H94 Z" fill="#e8edf3" stroke="#5f6c7d" stroke-width="2"/><g stroke="#5f6c7d" stroke-width="4" stroke-linecap="round"><path d="M62 16 L84 11 M61 26 L84 21 M116 11 L138 16 M116 21 L139 26"/></g>
        <path d="M40 46 Q100 24 160 46 Q164 56 156 58 Q100 38 44 58 Q36 56 40 46 Z" fill="#8d99aa" stroke="#5f6c7d" stroke-width="3" stroke-linejoin="round"/><g fill="#ffd45c"><circle cx="58" cy="47" r="3"/><circle cx="79" cy="41" r="3"/><circle cx="121" cy="41" r="3"/><circle cx="142" cy="47" r="3"/></g>`;
    case 'aviatrice':
      return `<path d="M42 50 Q38 -14 100 -14 Q162 -14 158 50 Q100 30 42 50 Z" fill="#9a5f35" stroke="#5f3719" stroke-width="3" stroke-linejoin="round"/><path d="M100 -14 V36" stroke="#c98a55" stroke-width="3" stroke-dasharray="5 5"/>
        <path d="M46 22 Q100 -2 154 22 L156 34 Q100 10 44 34 Z" fill="#5f3719"/><g fill="#bfe6fa" stroke="#d9a441" stroke-width="6"><ellipse cx="78" cy="15" rx="18" ry="14"/><ellipse cx="122" cy="15" rx="18" ry="14"/></g><path d="M70 12 q5 -7 12 -6 M114 12 q5 -7 12 -6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
        <path d="M40 46 Q100 24 160 46 Q164 56 156 58 Q100 38 44 58 Q36 56 40 46 Z" fill="#f3dfc0" stroke="#5f3719" stroke-width="3" stroke-linejoin="round"/>`;
    case 'grenouille':
      return `<path d="M42 50 Q38 -14 100 -14 Q162 -14 158 50 Q100 30 42 50 Z" fill="#7cc455" stroke="#3f7a2a" stroke-width="3" stroke-linejoin="round"/>
        <g fill="#7cc455" stroke="#3f7a2a" stroke-width="3"><circle cx="68" cy="-12" r="19"/><circle cx="132" cy="-12" r="19"/></g><g fill="#ffffff"><circle cx="68" cy="-13" r="12"/><circle cx="132" cy="-13" r="12"/></g><g fill="#33231f"><circle cx="70" cy="-12" r="7"/><circle cx="130" cy="-12" r="7"/></g>
        <path d="M80 14 Q100 27 120 14" fill="none" stroke="#2f5a22" stroke-width="4" stroke-linecap="round"/><g fill="#f7a8b8"><ellipse cx="66" cy="16" rx="7" ry="5"/><ellipse cx="134" cy="16" rx="7" ry="5"/></g>
        <path d="M40 46 Q100 24 160 46 Q164 56 156 58 Q100 38 44 58 Q36 56 40 46 Z" fill="#c9e8a8" stroke="#3f7a2a" stroke-width="3" stroke-linejoin="round"/>`;
    case 'chouette':
      return `<path d="M50 -4 L42 -32 L74 -12 Z M150 -4 L158 -32 L126 -12 Z" fill="#80523f" stroke="#57362a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M42 50 Q38 -14 100 -14 Q162 -14 158 50 Q100 30 42 50 Z" fill="#a9745a" stroke="#57362a" stroke-width="3" stroke-linejoin="round"/>
        <g fill="#f7e3c8"><circle cx="80" cy="12" r="17"/><circle cx="120" cy="12" r="17"/></g><g fill="#33231f"><circle cx="82" cy="13" r="8.5"/><circle cx="118" cy="13" r="8.5"/></g><g fill="#ffffff"><circle cx="85" cy="10" r="3"/><circle cx="121" cy="10" r="3"/></g>
        <path d="M93 20 Q100 16 107 20 L100 32 Z" fill="#f3a22d" stroke="#a8650f" stroke-width="2" stroke-linejoin="round"/>
        <path d="M40 46 Q100 24 160 46 Q164 56 156 58 Q100 38 44 58 Q36 56 40 46 Z" fill="#6f5fb3" stroke="#463a80" stroke-width="3" stroke-linejoin="round"/>`;
    case 'capitaine':
      return `<path d="M34 24 Q22 -10 52 -16 Q100 -34 148 -16 Q178 -10 166 24 Q100 2 34 24 Z" fill="#ffffff" stroke="#b9c3d6" stroke-width="3" stroke-linejoin="round"/>
        <path d="M42 46 Q40 22 46 16 Q100 -2 154 16 Q160 22 158 46 Q100 24 42 46 Z" fill="#2b3f73" stroke="#1a294f" stroke-width="3" stroke-linejoin="round"/>
        <path d="M46 40 Q100 20 154 40" fill="none" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/>
        <path d="M40 48 Q100 24 160 48 Q152 62 134 58 Q100 44 66 58 Q48 62 40 48 Z" fill="#1a294f"/>
        <g fill="none" stroke="#ffc93c" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"><circle cx="100" cy="-13" r="5"/><path d="M100 -8 V17 M91 -2 H109 M84 5 Q86 17 100 17 Q114 17 116 5"/></g>`;
    case 'garde':
      return `<path d="M42 48 Q30 -8 54 -26 Q74 -42 100 -40 Q126 -42 146 -26 Q170 -8 158 48 Q100 26 42 48 Z" fill="#2c2a33" stroke="#15141a" stroke-width="3" stroke-linejoin="round"/>
        <g fill="none" stroke="#54505f" stroke-width="4" stroke-linecap="round"><path d="M64 -14 q-6 9 -6 18 M84 -26 q-6 9 -4 18 M106 -28 q-2 9 2 18 M126 -20 q0 9 6 16 M76 8 q-6 7 -4 16 M98 -4 q-4 9 0 18 M122 6 q0 9 6 16"/></g>
        <path d="M138 -30 Q158 -34 160 -8 Q151 6 145 -3 Q135 -16 138 -30 Z" fill="#e5484d" stroke="#8f1d25" stroke-width="3" stroke-linejoin="round"/>
        <path d="M38 58 Q26 126 74 154 M162 58 Q174 126 126 154" fill="none" stroke="#e0a21b" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 9"/>`;
    case 'chantier':
      return `<path d="M46 42 Q44 -14 100 -14 Q156 -14 154 42 Z" fill="#ffca28" stroke="#b97f00" stroke-width="3" stroke-linejoin="round"/>
        <path d="M66 36 Q62 6 74 -5 M134 36 Q138 6 126 -5" fill="none" stroke="#e0a21b" stroke-width="4" stroke-linecap="round"/>
        <path d="M89 34 V-16 Q100 -21 111 -16 V34 Z" fill="#ffe082" stroke="#b97f00" stroke-width="3" stroke-linejoin="round"/>
        <path d="M30 48 Q34 36 100 32 Q166 36 170 48 Q170 55 160 54 Q100 42 40 54 Q30 55 30 48 Z" fill="#ffb300" stroke="#b97f00" stroke-width="3" stroke-linejoin="round"/>`;
    case 'livres':
      return two((t) => `<g ${t}><path d="M44 78 Q58 70 73 78 Q88 70 96 76 L96 108 Q86 104 73 111 Q58 104 44 110 Z" fill="none" stroke="#2b72ad" stroke-width="6" stroke-linejoin="round"/>
        <path d="M44 78 Q58 70 73 78 Q88 70 96 76 L96 108 Q86 104 73 111 Q58 104 44 110 Z" fill="rgba(255,250,225,.5)" stroke="#8cc4ee" stroke-width="2" stroke-linejoin="round"/>
        <path d="M73 78 V111" stroke="#2b72ad" stroke-width="2.5"/></g>`) + '<path d="M95 86 Q100 82 105 86" fill="none" stroke="#2b72ad" stroke-width="5"/>';
    case 'ski':
      return `<path d="M20 84 L42 88 M180 84 L158 88" stroke="#e53935" stroke-width="13" stroke-linecap="round"/>
        <path d="M44 76 Q46 68 58 67 Q100 62 142 67 Q154 68 156 76 L158 98 Q156 114 140 114 L122 114 Q112 114 107 105 Q100 98 93 105 Q88 114 78 114 L60 114 Q44 114 42 98 Z" fill="rgba(255,160,60,.55)" stroke="#33415c" stroke-width="7" stroke-linejoin="round"/>
        <path d="M54 88 L68 75 M56 100 L82 76" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>`;
    case 'plongee':
      return `<path d="M158 102 Q184 104 184 78 L184 22" fill="none" stroke="#f4812a" stroke-width="10" stroke-linecap="round"/><path d="M184 32 V18" stroke="#ffd54f" stroke-width="10" stroke-linecap="round"/>
        <path d="M44 76 Q46 68 58 67 Q100 64 142 67 Q154 68 156 76 L156 96 Q154 113 138 113 L122 113 Q112 113 107 103 Q100 95 93 103 Q88 113 78 113 L62 113 Q46 113 44 96 Z" fill="rgba(140,220,245,.5)" stroke="#1c8fa3" stroke-width="7" stroke-linejoin="round"/>
        <path d="M56 86 L66 76 M58 98 L78 78" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
        <path d="M34 88 L44 88" stroke="#1c8fa3" stroke-width="9"/>`;
    case 'carottes':
      return '<path d="M34 152 Q100 200 166 152" fill="none" stroke="#5aa845" stroke-width="4" stroke-linecap="round"/>'
        + [[48, 162, 16], [74, 172, 8], [100, 176, 0], [126, 172, -8], [152, 162, -16]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">
          <path d="M0 2 Q-9 -8 -6 -12 M0 2 V-13 M0 2 Q9 -8 6 -12" fill="none" stroke="#4c9a3a" stroke-width="4" stroke-linecap="round"/>
          <path d="M-8 4 Q0 -3 8 4 Q7 20 0 32 Q-7 20 -8 4 Z" fill="#ff8a2b" stroke="#c55c10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-6 11 L0 12 M6 18 L1 19" stroke="#c55c10" stroke-width="2" stroke-linecap="round"/></g>`).join('');
    case 'gousset':
      return `<path d="M50 150 Q60 182 94 178 M150 150 Q140 182 106 178" fill="none" stroke="#c98a12" stroke-width="5" stroke-dasharray="7 4" stroke-linecap="round"/>
        <circle cx="100" cy="179" r="6" fill="none" stroke="#c98a12" stroke-width="4"/>
        <circle cx="100" cy="202" r="20" fill="#ffd54f" stroke="#c98a12" stroke-width="3"/><circle cx="100" cy="202" r="14" fill="#fffdf3"/>
        <path d="M100 191 V193 M100 211 V213 M89 202 H91 M109 202 H111" stroke="#8a6a2a" stroke-width="2.5" stroke-linecap="round"/><path d="M100 194 V202 L106 205" fill="none" stroke="#33231f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'noisettes':
      return '<path d="M34 152 Q100 196 166 152" fill="none" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/>'
        + [[48, 164, 18], [74, 176, 9], [100, 180, 0], [126, 176, -9], [152, 164, -18]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">
          <path d="M-12 2 Q-12 22 0 28 Q12 22 12 2 Z" fill="#b8733a" stroke="#7a4519" stroke-width="2.5" stroke-linejoin="round"/><path d="M-5 8 Q-6 15 -2 20" fill="none" stroke="#e9b683" stroke-width="3" stroke-linecap="round"/>
          <path d="M-14 4 Q-13 -9 0 -10 Q13 -9 14 4 L8 1 L4 6 L0 1 L-4 6 L-8 1 Z" fill="#8bbf4d" stroke="#54802a" stroke-width="2.5" stroke-linejoin="round"/></g>`).join('');
    case 'matelot':
      return `<path d="M36 26 Q30 -16 100 -18 Q170 -16 164 26 Q100 4 36 26 Z" fill="#ffffff" stroke="#8ea0b8" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="100" cy="-24" r="13" fill="#e5484d" stroke="#8f1d25" stroke-width="3"/><path d="M58 -2 Q76 -10 96 -11" fill="none" stroke="#dbe4ee" stroke-width="4" stroke-linecap="round"/>
        <path d="M42 50 Q38 26 44 20 Q100 0 156 20 Q162 26 158 50 Q100 28 42 50 Z" fill="#2b4f8f" stroke="#1a2f5c" stroke-width="3" stroke-linejoin="round"/>
        <path d="M46 40 Q100 19 154 40" fill="none" stroke="#ffffff" stroke-width="3"/>`;
    case 'meuniere':
      return `<path d="M46 34 Q18 20 30 -6 Q42 -26 66 -18 Q80 -40 108 -32 Q132 -36 140 -16 Q172 -14 170 12 Q168 30 152 36 Q100 14 46 34 Z" fill="#fffdf6" stroke="#b59a6a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M44 50 Q42 36 46 30 Q100 10 154 30 Q158 36 156 50 Q100 28 44 50 Z" fill="#f2c14e" stroke="#96590a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M100 24 V-6 M100 10 Q88 8 88 -2 Q98 0 100 10 M100 10 Q112 8 112 -2 Q102 0 100 10 M100 22 Q86 20 85 9 Q97 11 100 22 M100 22 Q114 20 115 9 Q103 11 100 22" fill="#f2c14e" stroke="#96590a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'poussin':
      return `<path d="M58 34 Q62 14 100 18 Q138 14 142 34 Q128 50 100 48 Q72 50 58 34 Z" fill="#d9a63a" stroke="#8a5f1c" stroke-width="3" stroke-linejoin="round"/><path d="M66 30 L82 40 M84 26 L104 42 M108 26 L122 40 M132 28 L118 44" stroke="#8a5f1c" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M72 24 Q66 -8 100 -12 Q134 -8 128 24 Q100 34 72 24 Z" fill="#ffd84d" stroke="#b07a10" stroke-width="3" stroke-linejoin="round"/>
        <path d="M94 -12 Q90 -24 98 -26 Q98 -20 101 -18 Q104 -28 111 -25 Q106 -18 106 -11" fill="#ffd84d" stroke="#b07a10" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="88" cy="3" r="4" fill="#33231f"/><circle cx="112" cy="3" r="4" fill="#33231f"/><path d="M93 9 H107 L100 18 Z" fill="#f28a2c" stroke="#a5520e" stroke-width="2" stroke-linejoin="round"/>
        <path d="M74 12 Q62 14 66 26 Q76 26 80 18 M126 12 Q138 14 134 26 Q124 26 120 18" fill="#ffca2e" stroke="#b07a10" stroke-width="2.5" stroke-linejoin="round"/>`;
    case 'loupe':
      return `<path d="M40 40 Q34 -22 100 -24 Q166 -22 160 40 Q100 14 40 40 Z" fill="#b98a55" stroke="#5d3a1a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M66 -14 Q58 6 62 26 M100 -24 V20 M134 -14 Q142 6 138 26 M44 14 Q100 -12 156 14" fill="none" stroke="#8a5f33" stroke-width="3"/>
        <path d="M34 46 Q24 60 52 58 Q100 34 148 58 Q176 60 166 46 Q100 14 34 46 Z" fill="#9c6f3e" stroke="#5d3a1a" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="100" cy="-26" r="6" fill="#7a4f28" stroke="#5d3a1a" stroke-width="2.5"/><path d="M100 -20 Q84 -30 80 -20 Q84 -10 100 -20 Q116 -30 120 -20 Q116 -10 100 -20" fill="#c8623c" stroke="#5d3a1a" stroke-width="2.5" stroke-linejoin="round"/>`;
    case 'pizza':
      return `<path d="M36 40 Q100 4 164 40 Q172 52 156 56 Q100 24 44 56 Q28 52 36 40 Z" fill="#d9954a" stroke="#8a4f1c" stroke-width="3" stroke-linejoin="round"/>
        <path d="M46 36 L98 -34 Q101 -38 104 -34 L154 36 Q100 6 46 36 Z" fill="#ffd45e" stroke="#b9822a" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="100" cy="-6" r="9" fill="#d8432f" stroke="#8f1d15" stroke-width="2.5"/><circle cx="78" cy="14" r="8" fill="#d8432f" stroke="#8f1d15" stroke-width="2.5"/><circle cx="122" cy="13" r="8" fill="#d8432f" stroke="#8f1d15" stroke-width="2.5"/>
        <path d="M97 9 Q104 4 108 10 Q102 15 97 9 M88 -4 Q82 -8 82 -1 Q87 2 88 -4" fill="#5cae5a" stroke="#2f6e33" stroke-width="2" stroke-linejoin="round"/>`;
    case 'rainette':
      return `<path d="M50 42 Q34 40 36 26 Q48 18 62 28 M150 42 Q166 40 164 26 Q152 18 138 28" fill="#6cb84f" stroke="#2f6e33" stroke-width="3" stroke-linejoin="round"/><path d="M52 38 Q48 -6 100 -8 Q152 -6 148 38 Q100 24 52 38 Z" fill="#7cc95c" stroke="#2f6e33" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="76" cy="-12" r="14" fill="#7cc95c" stroke="#2f6e33" stroke-width="3"/><circle cx="124" cy="-12" r="14" fill="#7cc95c" stroke="#2f6e33" stroke-width="3"/><circle cx="76" cy="-12" r="7" fill="#fff"/><circle cx="124" cy="-12" r="7" fill="#fff"/><circle cx="77" cy="-11" r="4" fill="#33231f"/><circle cx="123" cy="-11" r="4" fill="#33231f"/>
        <path d="M78 14 Q100 28 122 14" fill="none" stroke="#2f6e33" stroke-width="3" stroke-linecap="round"/><circle cx="68" cy="12" r="5" fill="#f7a1a1"/><circle cx="132" cy="12" r="5" fill="#f7a1a1"/>`;
    case 'coucou':
      return `<path d="M66 40 L58 52 M134 40 L142 52" stroke="#7a2f1c" stroke-width="7" stroke-linecap="round"/><path d="M58 -18 Q50 -34 68 -38 Q82 -36 82 -24 Z M142 -18 Q150 -34 132 -38 Q118 -36 118 -24 Z" fill="#ffc94d" stroke="#8a5f1c" stroke-width="3" stroke-linejoin="round"/><path d="M100 -30 V-40 M92 -41 H108" stroke="#8a5f1c" stroke-width="4" stroke-linecap="round"/>
        <circle cx="100" cy="10" r="40" fill="#e5533d" stroke="#7a2f1c" stroke-width="3"/><circle cx="100" cy="10" r="30" fill="#fffaf0" stroke="#7a2f1c" stroke-width="2.5"/>
        <path d="M100 -14 V-9 M100 29 V34 M76 10 H81 M119 10 H124" stroke="#33231f" stroke-width="3" stroke-linecap="round"/><path d="M100 10 V-4" stroke="#2f72c4" stroke-width="4" stroke-linecap="round"/><path d="M100 10 L111 16" stroke="#e8792b" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="10" r="3.5" fill="#33231f"/>`;
    case 'panier':
      return `<circle cx="78" cy="0" r="17" fill="#e5484d" stroke="#8f1d25" stroke-width="3"/><circle cx="108" cy="-10" r="18" fill="#f7a62b" stroke="#a5610e" stroke-width="3"/><path d="M122 6 Q150 -4 146 -30 Q154 -28 155 -18 Q156 12 126 18 Z" fill="#ffd84d" stroke="#a5800e" stroke-width="3" stroke-linejoin="round"/>
        <path d="M78 -16 Q80 -26 88 -28 M108 -28 Q106 -36 100 -38" fill="none" stroke="#5a3a1c" stroke-width="3" stroke-linecap="round"/><path d="M88 -28 Q98 -32 100 -24 Q92 -20 88 -28 Z" fill="#6cb84f" stroke="#2f6e33" stroke-width="2"/>
        <path d="M48 10 Q100 -4 152 10 L144 44 Q100 26 56 44 Z" fill="#c98a4b" stroke="#6b3f1a" stroke-width="3" stroke-linejoin="round"/><path d="M50 21 Q100 7 150 21 M53 32 Q100 17 147 32 M68 8 L72 38 M88 4 L89 33 M112 4 L111 33 M132 8 L128 38" fill="none" stroke="#8a5a2b" stroke-width="2.5"/>`;
    case 'robot':
      return `<path d="M100 -14V-34" stroke="#23466f" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="-38" r="8" fill="#e5484d" stroke="#8f1d25" stroke-width="3"/><rect x="50" y="-14" width="100" height="50" rx="16" fill="#5b95d8" stroke="#23466f" stroke-width="3.5"/>
        <rect x="36" y="4" width="16" height="22" rx="6" fill="#f7a62b" stroke="#23466f" stroke-width="3"/><rect x="148" y="4" width="16" height="22" rx="6" fill="#f7a62b" stroke="#23466f" stroke-width="3"/><rect x="66" y="-2" width="68" height="24" rx="10" fill="#12304f"/><circle cx="84" cy="10" r="6" fill="#7df0c4"/><circle cx="116" cy="10" r="6" fill="#7df0c4"/><path d="M62 -6h20" stroke="#cfe5fa" stroke-width="4" stroke-linecap="round"/>`;
    case 'ruche':
      return `<path d="M44 40 Q34 24 50 18 Q44 2 62 -2 Q60 -18 78 -20 Q84 -38 100 -38 Q116 -38 122 -20 Q140 -18 138 -2 Q156 2 150 18 Q166 24 156 40 Q100 22 44 40 Z" fill="#f5b829" stroke="#8a5200" stroke-width="3" stroke-linejoin="round"/>
        <path d="M50 18 Q100 4 150 18 M62 -2 Q100 -14 138 -2 M78 -20 Q100 -27 122 -20" fill="none" stroke="#8a5200" stroke-width="3" stroke-linecap="round"/><path d="M88 32 Q88 12 100 12 Q112 12 112 32 Q100 29 88 32 Z" fill="#4a2c08"/>
        <g stroke="#3a2b1c" stroke-width="2"><ellipse cx="146" cy="-28" rx="7" ry="9" fill="#e6f4fb" transform="rotate(20 146 -28)"/><ellipse cx="156" cy="-26" rx="7" ry="9" fill="#e6f4fb" transform="rotate(50 156 -26)"/><ellipse cx="148" cy="-16" rx="12" ry="8" fill="#ffd84d"/><path d="M144 -23v14M151 -23v14" stroke-width="4"/></g>`;
    case 'plume':
      return `<path d="M118 18 Q112 -34 158 -54 Q166 -20 128 20 Z" fill="#8fd0f2" stroke="#1f5f86" stroke-width="3" stroke-linejoin="round"/><path d="M121 20 Q130 -18 152 -44" fill="none" stroke="#1f5f86" stroke-width="3" stroke-linecap="round"/><path d="M128 -8l14-4M133 -20l13-5" stroke="#1f5f86" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="82" y="-6" width="36" height="14" rx="5" fill="#e8b04a" stroke="#6b4312" stroke-width="3"/><path d="M70 40 Q62 8 86 8 H114 Q138 8 130 40 Q100 28 70 40 Z" fill="#2f4f86" stroke="#162a4c" stroke-width="3" stroke-linejoin="round"/><path d="M78 30 Q74 16 86 15" fill="none" stroke="#a9c6f0" stroke-width="5" stroke-linecap="round"/>`;
    case 'pommier':
      return `<path d="M36 34 Q70 0 164 -6" fill="none" stroke="#7a4a1c" stroke-width="8" stroke-linecap="round"/><path d="M92 6 Q100 -20 120 -30" fill="none" stroke="#7a4a1c" stroke-width="5" stroke-linecap="round"/>
        <g fill="#6cb84f" stroke="#2f6b3a" stroke-width="2.5" stroke-linejoin="round"><path d="M60 12 Q50 -14 74 -16 Q82 4 60 12Z"/><path d="M118 -28 Q126 -52 146 -42 Q142 -22 118 -28Z"/><path d="M136 -4 Q142 -26 162 -20 Q160 -2 136 -4Z"/><path d="M46 26 Q28 20 30 4 Q48 4 46 26Z"/></g>
        <g stroke="#8f1d25" stroke-width="3"><circle cx="86" cy="22" r="15" fill="#e5484d"/><circle cx="126" cy="14" r="14" fill="#f0626a"/></g><path d="M80 16q3-5 8-5M121 9q3-4 7-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><g fill="#fff" stroke="#d58aa6" stroke-width="2"><circle cx="104" cy="-14" r="8"/><circle cx="104" cy="-14" r="2.5" fill="#ffd84d" stroke="none"/></g>`;
    case 'lanterne':
      return `<path d="M100 -46 V-36" stroke="#5d3a1a" stroke-width="4" stroke-linecap="round"/><path d="M44 24 Q100 2 156 24" fill="none" stroke="#5d3a1a" stroke-width="6" stroke-linecap="round"/>
        <circle cx="100" cy="-12" r="34" fill="#ffd45c" opacity="0.45"/><path d="M84 -34 H116 Q134 -12 116 12 H84 Q66 -12 84 -34Z" fill="#e5484d" stroke="#8f1d25" stroke-width="3" stroke-linejoin="round"/><path d="M92 -34 Q82 -12 92 12 M108 -34 Q118 -12 108 12 M100 -34 V12" fill="none" stroke="#ffb3a0" stroke-width="2.5"/>
        <path d="M82 -37 H118 V-31 H82Z M82 9 H118 V15 H82Z" fill="#ffd45c" stroke="#8a5f1d" stroke-width="2.5" stroke-linejoin="round"/>
        <g fill="#fff7c9" stroke="#b87400" stroke-width="2"><circle cx="52" cy="6" r="5"/><circle cx="148" cy="4" r="5"/><circle cx="134" cy="-34" r="4"/><circle cx="64" cy="-36" r="4"/></g>`;
    case 'palette':
      return `<path d="M150 -48 L122 14" stroke="#b98150" stroke-width="6" stroke-linecap="round"/><path d="M150 -48 l3 -7" stroke="#c9c9c9" stroke-width="8"/><path d="M148 -52 Q150 -64 162 -58 Q160 -46 154 -46Z" fill="#e5484d" stroke="#8f1d25" stroke-width="2"/>
        <path d="M44 24 Q34 -8 74 -20 Q128 -30 148 0 Q160 20 142 26 Q94 12 44 24Z" fill="#2f8f77" stroke="#1d5c4c" stroke-width="3" stroke-linejoin="round"/><path d="M46 22 Q94 8 144 24" fill="none" stroke="#1d5c4c" stroke-width="7" stroke-linecap="round"/><path d="M92 -23 Q92 -34 100 -36" fill="none" stroke="#1d5c4c" stroke-width="5" stroke-linecap="round"/>
        <g stroke="#fff" stroke-width="1.500"><circle cx="66" cy="0" r="6" fill="#ffcf4a"/><circle cx="86" cy="-8" r="6" fill="#f7a3bd"/><circle cx="108" cy="-8" r="6" fill="#86c5f4"/></g>`;
    case 'melon':
      return `<path d="M58 14 Q52 -44 100 -46 Q148 -44 142 14 Z" fill="#2b2d38" stroke="#14151c" stroke-width="3" stroke-linejoin="round"/><path d="M57 14 Q55 0 57 -8 Q100 6 143 -8 Q145 0 143 14 Q100 26 57 14Z" fill="#c8323a" stroke="#8f1d25" stroke-width="2"/>
        <path d="M36 18 Q30 8 40 8 Q100 30 160 8 Q170 8 164 18 Q132 34 100 34 Q68 34 36 18Z" fill="#2b2d38" stroke="#14151c" stroke-width="3" stroke-linejoin="round"/><path d="M74 -30 Q82 -38 94 -38" fill="none" stroke="#8a8fa3" stroke-width="4" stroke-linecap="round"/>`;
    case 'nenuphar':
      return `<path d="M36 16 Q34 -2 100 -4 Q166 -2 164 16 Q160 32 100 32 Q40 32 36 16Z" fill="#5fa83f" stroke="#2f6420" stroke-width="3" stroke-linejoin="round"/><path d="M100 30 L78 4 M100 30 L122 4 M100 30 L52 12 M100 30 L148 12" stroke="#2f6420" stroke-width="2.500" stroke-linecap="round" opacity=".6"/><path d="M100 2 Q66 -2 66 -22 Q86 -20 100 2 Q114 -20 134 -22 Q134 -2 100 2Z" fill="#f28cb0" stroke="#a83f6b" stroke-width="2.500" stroke-linejoin="round"/><path d="M100 4 Q78 -18 86 -38 Q102 -24 100 4 Q98 -24 114 -38 Q122 -18 100 4Z" fill="#ffc2d6" stroke="#a83f6b" stroke-width="2.500" stroke-linejoin="round"/><path d="M100 2 Q88 -20 100 -44 Q112 -20 100 2Z" fill="#fff0f5" stroke="#a83f6b" stroke-width="2.500" stroke-linejoin="round"/>`;
    case 'facteur':
      return `<path d="M44 14 Q34 -20 62 -34 Q100 -50 138 -34 Q166 -20 156 14 Q100 -2 44 14Z" fill="#2f5fa8" stroke="#1b3a6b" stroke-width="3" stroke-linejoin="round"/><path d="M46 16 Q44 4 48 -4 Q100 -22 152 -4 Q156 4 154 16 Q100 -2 46 16Z" fill="#1b3a6b"/><path d="M50 16 Q100 -2 150 16 Q154 28 144 32 Q100 14 56 32 Q46 28 50 16Z" fill="#26262e" stroke="#111118" stroke-width="2.500" stroke-linejoin="round"/><rect x="82" y="-34" width="36" height="24" rx="3" fill="#ffe08a" stroke="#8a5f00" stroke-width="2.500"/><path d="M84 -32 L100 -20 L116 -32" fill="none" stroke="#8a5f00" stroke-width="2.500" stroke-linejoin="round"/>`;
    case 'pompiere':
      return `<path d="M48 14 Q44 -40 100 -44 Q156 -40 152 14 Z" fill="#d8322c" stroke="#8f1d18" stroke-width="3" stroke-linejoin="round"/><path d="M92 -44 Q100 -54 108 -44 L110 10 H90Z" fill="#ffd45c" stroke="#8a5f00" stroke-width="2.500" stroke-linejoin="round"/><path d="M36 16 Q34 6 46 8 Q100 -2 154 8 Q166 6 164 16 Q160 28 100 26 Q40 28 36 16Z" fill="#d8322c" stroke="#8f1d18" stroke-width="3" stroke-linejoin="round"/><path d="M100 -26 L120 -18 Q120 0 100 10 Q80 0 80 -18Z" fill="#fff6d6" stroke="#8a5f00" stroke-width="2.500" stroke-linejoin="round"/><path d="M100 -20 Q110 -8 104 2 Q102 6 98 4 Q90 -2 95 -10 Q97 -6 99 -8 Q98 -14 100 -20Z" fill="#ef7f2f"/>`;
    default:
      return '';
  }
}

// Le dessin d'un objet, pour sa case de la garde-robe
export const itemSVG = (a) => objetSVG(accessory(a.id), a.box);

const panda = (F) => (k, m) => ({ head: F.face, limb: F.dark, band: F.dark, pad: F.inner,
    back: two((t) => `<g ${t}><circle cx="44" cy="50" r="26" fill="${k(F.dark)}"/><circle cx="47" cy="54" r="13" fill="${F.inner}"/></g>`),
    face: two((t) => `<path ${t} d="M82 76 C94 86 92 112 76 120 C58 128 44 116 48 100 C52 84 70 68 82 76Z" fill="${k(F.dark)}"/>`)
      + eyes(m, { white: true, arc: '#fff' }) + nose() + mouth(m) });

// hat / eyes / neck : un objet par onglet (look(p) les donne pour un joueur). Sans rien : la feuille de bambou.
export function mahanaSVG({ mood, hat, eyes: glasses, neck, fur = 'noir', size = 120, corps } = {}) {
  if (hat === undefined && glasses === undefined && neck === undefined) hat = 'feuille';
  return peluche(panda(furOf(fur)), { mood, size, corps, cls: 'mahana', label: 'Mahana la panda', tenue: accessory(neck) + accessory(glasses) + accessory(hat) });
}

// Le coffre au bout de chaque chapitre ; ouvert, le couvercle basculé en arrière montre son intérieur, derrière les pièces
export const coffreSVG = (open) => objetSVG(`${open ? `<path d="M25 42 C13 34 8 20 13 9 Q15 5 20 5 H100 Q105 5 107 9 C112 20 107 34 95 42 Z" fill="#a86b34" stroke="#5d3a1a" stroke-width="4" stroke-linejoin="round"/>
  <path d="M30 42 C21 35 17 24 20 16 H100 C103 24 99 35 90 42 Z" fill="#6b3a1c"/><path d="M34 7 V14 M86 7 V14" stroke="#ffca28" stroke-width="8"/>
  <path d="M14 52 L25 40 H95 L106 52 Z" fill="#3b2110" stroke="#5d3a1a" stroke-width="4" stroke-linejoin="round"/>
  <g fill="#ffd54f" stroke="#d99a14" stroke-width="2">${[[46, 34], [74, 34], [60, 29], [32, 43], [88, 43], [52, 42], [70, 43]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>`
  : '<path d="M14 50 Q14 14 60 14 Q106 14 106 50 Z" fill="#a86b34" stroke="#5d3a1a" stroke-width="4" stroke-linejoin="round"/>'}
  <path d="M14 48 H106 V84 Q106 92 98 92 H22 Q14 92 14 84 Z" fill="#a86b34" stroke="#5d3a1a" stroke-width="4" stroke-linejoin="round"/>
  <path d="M32 50 V90 M88 50 V90${open ? '' : ' M32 23 V48 M88 23 V48'}" stroke="#ffca28" stroke-width="8"/><path d="M14 50 H106" stroke="#5d3a1a" stroke-width="4"/>
  <rect x="50" y="${open ? 50 : 44}" width="20" height="22" rx="5" fill="#ffd54f" stroke="#b97f00" stroke-width="3"/><circle cx="60" cy="${open ? 60 : 54}" r="3.5" fill="#5d3a1a"/>`, '8 2 104 94');
