// Le dessin « peluche » de Mahana et de ses amis : une tête, un corps facultatif, 4 humeurs.
// mood : 'happy' | 'cheer' | 'think' | 'cheerup' (encourage après une erreur)
export const INK = '#33231f';

const rgb = (h) => [1, 3, 5].map((i) => parseInt((h.length === 4 ? h.replace(/\w/g, '$&$&') : h).slice(i, i + 2), 16));
export const mix = (a, b, t) => `#${rgb(a).map((x, i) => Math.round(x + (rgb(b)[i] - x) * t).toString(16).padStart(2, '0')).join('')}`;

// Le pinceau : k('#couleur') donne un remplissage en volume (clair en haut à gauche, ombré en bas à droite)
// pale (0 à 1) éclaircit toutes les couleurs
let uid = 0;
export function brush(pale = 0) {
  const ids = new Map(), n = uid++;
  const k = (c) => {
    if (!ids.has(c)) ids.set(c, `g${n}_${ids.size}`);
    return `url(#${ids.get(c)})`;
  };
  k.defs = () => `<defs>${[...ids].map(([color, id]) => {
    const c = mix(color, '#ffffff', pale), [r, g, b] = rgb(c), light = (r * 0.3 + g * 0.59 + b * 0.11) / 255;
    return `<radialGradient id="${id}" cx=".36" cy=".24" r=".88"><stop offset="0" stop-color="${mix(c, '#ffffff', 0.38)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${light > 0.85 ? mix(c, '#a08cc8', 0.34) : mix(c, '#5a1a3a', 0.24)}"/></radialGradient>`;
  }).join('')}</defs>`;
  k.pale = pale;
  return k;
}

// Dessin à plat (objets de la garde-robe) mis en volume
const volume = (svg, k) => svg.replace(/fill="(#[0-9a-f]{3,6})"/gi, (_, c) => `fill="${k(c)}"`);

// L'original et son reflet de l'autre côté
export const two = (fn) => fn('') + fn('transform="translate(200 0) scale(-1 1)"');

export function eyes(mood, { x = 28, y = 95, white = false, arc = INK, r = 1, iris = '#6b3f2a' } = {}) {
  if (mood === 'cheer') { // yeux fermés, en arc
    return [100 - x, 100 + x].map((c) => `<path d="M${c - 11} ${y + 4} Q${c} ${y - 13} ${c + 11} ${y + 4}" fill="none" stroke="${arc}" stroke-width="5.5" stroke-linecap="round"/>`).join('');
  }
  const dy = mood === 'think' ? -3 : 0, dx = mood === 'think' ? 3 : 0;
  return [100 - x, 100 + x].map((c) => `<g transform="translate(${c + (white ? 0 : dx)} ${y + (white ? 0 : dy)}) scale(${r})">
    ${white ? '<ellipse rx="13.5" ry="15" fill="#fff"/>' : ''}
    <g transform="translate(${white ? dx : 0} ${white ? dy : 0})"><ellipse rx="11" ry="12.8" fill="#24140f"/><ellipse cy="4.5" rx="7.8" ry="7" fill="${iris}"/><ellipse cy="1.5" rx="6" ry="7" fill="#24140f"/>
    <ellipse cx="-3.6" cy="-5" rx="4.2" ry="4.6" fill="#fff"/><circle cx="4.2" cy="5" r="2.1" fill="#fff" opacity=".9"/></g></g>`).join('')
    + (mood === 'cheerup' ? `<path d="M${88 - x} ${y - 22} Q${98 - x} ${y - 30} ${110 - x} ${y - 25} M${112 + x} ${y - 22} Q${102 + x} ${y - 30} ${90 + x} ${y - 25}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>` : '');
}

export function mouth(mood, y = 124, w = 13) {
  if (mood === 'cheer') return `<path d="M${100 - w - 3} ${y - 1} Q100 ${y + 4} ${100 + w + 3} ${y - 1} Q${100 + w} ${y + 21} 100 ${y + 21} Q${100 - w} ${y + 21} ${100 - w - 3} ${y - 1} Z" fill="#8e1f3f"/><path d="M${100 - w + 2} ${y + 14} Q100 ${y + 5} ${100 + w - 2} ${y + 14} Q100 ${y + 25} ${100 - w + 2} ${y + 14}Z" fill="#ff8fa0"/>`;
  if (mood === 'think') return `<ellipse cx="104" cy="${y + 5}" rx="4.5" ry="4" fill="#8e1f3f"/>`;
  return `<path d="M${100 - w} ${y} Q${100 - w / 2} ${y + 9} 100 ${y} Q${100 + w / 2} ${y + 9} ${100 + w} ${y}" stroke="${INK}" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
}

export const nose = (y = 112, c = INK) => `<path d="M89 ${y - 3} Q89 ${y - 8} 100 ${y - 8} Q111 ${y - 8} 111 ${y - 3} Q110 ${y + 5} 100 ${y + 7} Q90 ${y + 5} 89 ${y - 3}Z" fill="${c}"/><ellipse cx="96" cy="${y - 4}" rx="4" ry="1.8" fill="#fff" opacity=".55"/>`;

// Le corps assis ; les bras se lèvent pour « bravo »
function body(k, a, mood) {
  // band (le panda) : épaules et bras d'un seul morceau ; sinon deux bras qui partent de sous la tête
  const arms = !a.band ? two((t) => `<path ${t} d="M68 160 C46 172 30 208 35 232 C38 246 57 246 60 232 C63 214 74 204 82 188 C88 174 82 160 68 160Z" fill="${k(a.limb)}"/>`)
    : `<path d="${mood === 'cheer'
      ? 'M35 145 C27 133 10 141 13 156 C17 175 29 191 43 202 C47 205 52 205 56 203 C68 196 82 193 100 193 C118 193 132 196 144 203 C148 205 153 205 157 202 C171 191 183 175 187 156 C190 141 173 133 165 145 C162 150 150 150 136 150 H64 C50 150 38 150 35 145Z'
      : 'M100 154 C78 154 62 163 53 179 C42 197 32 214 35 232 C38 246 57 246 60 232 C62 216 68 205 79 198 C85 194 92 192 100 192 C108 192 115 194 121 198 C132 205 138 216 140 232 C143 246 162 246 165 232 C168 214 158 197 147 179 C138 163 122 154 100 154Z'}" fill="${k(a.band)}"/>`;
  return `<ellipse cx="100" cy="270" rx="70" ry="8" fill="#3b5a2a" opacity=".18"/>
    ${a.tail ? `<g fill="none" stroke-width="${a.tip ? 26 : 20}" stroke-linecap="round"><path d="M140 238 C176 246 194 226 188 200" stroke="${a.tail}"/>${a.tip ? `<path d="M188 206 L188 200" stroke="${a.tip}"/>` : ''}</g>` : ''}
    ${a.shell ? `<ellipse cx="100" cy="206" rx="78" ry="58" fill="${k('#5f9440')}"/><ellipse cx="100" cy="206" rx="66" ry="47" fill="${k('#7db352')}"/>` : ''}
    ${a.wings ? two((t) => `<path ${t} d="M52 200 C22 190 4 166 0 148 C-6 176 -4 214 14 226 C20 218 28 218 32 228 C38 222 48 222 54 226Z" fill="${k(a.wings)}"/>`) : ''}
    <path d="M100 158 C140 158 158 194 156 222 C154 250 130 262 100 262 C70 262 46 250 44 222 C42 194 60 158 100 158Z" fill="${k(a.head)}"/>
    ${a.belly ? `<ellipse cx="100" cy="222" rx="36" ry="34" fill="${k(a.belly)}"/>` : ''}
    ${arms}
    ${two((t) => `<g ${t}><ellipse cx="62" cy="250" rx="24" ry="22" fill="${k(a.limb)}"/>
      <g fill="${a.pad}"><ellipse cx="61" cy="254" rx="11" ry="9.5"/><circle cx="50" cy="240" r="4"/><circle cx="61" cy="236.5" r="4"/><circle cx="72" cy="240" r="4"/></g></g>`)}`;
}

// a(k, mood) décrit l'animal : couleurs (head, limb, belly, pad, tail…), back (derrière la tête) et face.
// corps : ajoute le corps (grands écrans) · tenue : objets portés
export function peluche(a, { mood = 'happy', size, cls, label, corps = false, tenue = '' }) {
  const k = brush(), d = a(k, mood);
  const inner = `${corps ? body(k, d, mood) : d.shell ? `<ellipse cx="100" cy="118" rx="96" ry="62" fill="${k('#5f9440')}"/><ellipse cx="100" cy="118" rx="85" ry="51" fill="${k('#7db352')}"/>` : ''}
    ${d.back || ''}<path d="M100 34 C146 34 172 62 178 100 C184 146 146 171 100 171 C54 171 16 146 22 100 C28 62 54 34 100 34 Z" fill="${k(d.head)}"/>
    <path d="M44 74 Q58 50 84 44" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".38"/>${d.face}
    <g fill="#ff7f8f" opacity=".42"><ellipse cx="46" cy="124" rx="13" ry="8"/><ellipse cx="154" cy="124" rx="13" ry="8"/></g>
    ${volume(tenue, k)}`;
  const box = corps ? '-16 -36 232 320' : d.box || '0 0 200 200';
  return `<svg class="${cls}" width="${size}" height="${corps ? Math.round(size * 320 / 232) : size}" viewBox="${box}" overflow="visible" role="img" aria-label="${label}">${k.defs()}${inner}</svg>`;
}

// Un objet de la garde-robe tout seul (box : le cadre serré autour de lui)
export function objetSVG(svg, box) {
  const k = brush(), g = volume(svg, k);
  return `<svg class="item__objet" viewBox="${box}" aria-hidden="true">${k.defs()}${g}</svg>`;
}
