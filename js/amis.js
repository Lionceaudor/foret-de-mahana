// Les amis de Mahana : ils se gagnent en apprenant (étoiles, mondes finis, badges, régularité), pas avec des pièces.
import { LEVELS as HEURE } from './heure/levels.js';
import { LEVELS as ANGLAIS, CHAPTERS } from './anglais/levels.js';
import { LEVELS as MATHS_CP } from './cp/maths.js';
import { LEVELS as FRANCAIS_CP } from './cp/francais.js';
import { CE1 } from './ce1/mondes.js';
import { peluche, two, eyes, mouth, nose, INK } from './dessin.js';
import { badgesFor } from './badges.js';
import { totalStars, classeOf } from './store.js';

const playable = (L) => L.filter((l) => !l.soon);
const done = (p, L) => playable(L).filter((l) => p.levels[l.id]?.stars).length;
const chaptersDone = (p) => CHAPTERS.filter((c) => ANGLAIS.filter((l) => l.chapter === c.id && !l.soon).every((l) => p.levels[l.id]?.stars)).length;
const chapitresCE1 = (p) => CE1.flatMap((w) => w.chapters.map((c) => w.levels.filter((l) => l.chapter === c.id))).filter((L) => L.every((l) => p.levels[l.id]?.stars)).length;
const mondeCP = (p, L, id) => { const l = L.filter((x) => x.world === id); return [done(p, l), l.length, 'niveaux']; }; // x.world : posé par worlds.js
const parClasse = (p, cp, ce2) => (classeOf(p) === 'CP' ? cp : ce2);
// progrès vers le déblocage : [valeur, objectif, unité]
const PROGRESS = {
  bao: (p) => [totalStars(p), 10, '⭐'],
  lani: (p) => [totalStars(p), 25, '⭐'],
  // Hina et Momo : finir un monde de sa classe (au CP, la Prairie des Nombres et la Cabane des Mots) ; au CE1, le Port des Centaines, puis 4 chapitres au choix
  hina: (p) => (classeOf(p) === 'CP' ? mondeCP(p, MATHS_CP, 'maths-cp') : classeOf(p) === 'CE1' ? mondeCP(p, CE1.flatMap((w) => w.levels), 'nombres-ce1') : [done(p, HEURE), playable(HEURE).length, 'niveaux']),
  nalu: (p) => [totalStars(p), 40, '⭐'],
  momo: (p) => (classeOf(p) === 'CP' ? mondeCP(p, FRANCAIS_CP, 'francais-cp') : classeOf(p) === 'CE1' ? [chapitresCE1(p), 4, 'chapitres'] : [chaptersDone(p), CHAPTERS.length, 'chapitres']),
  poe: (p) => [p.badges.length, 6, 'badges'],
  vai: (p) => [(p.days || []).length, 7, 'jours'],
  koa: (p) => [totalStars(p), 80, '⭐'],
  // paliers propres à chaque classe : le CP a moins de niveaux
  hoku: (p) => [totalStars(p), parClasse(p, 100, 130), '⭐'],
  yuki: (p) => [totalStars(p), parClasse(p, 120, 200), '⭐'],
  kai: (p) => [totalStars(p), parClasse(p, 140, 280), '⭐'],
  lulu: (p) => [totalStars(p), parClasse(p, 160, 360), '⭐'],
  ahi: (p) => [badgesFor(p).filter((b) => p.badges.includes(b.id)).length, parClasse(p, 12, 18), 'badges'],
};
const stripes = (d, c, w = 7) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export const AMIS = [
  {
    id: 'bao', name: 'Bao', animal: 'le panda roux', sens: '« trésor » en chinois', unlock: '⭐ 10 étoiles',
    fact: 'Le panda roux mange du bambou, comme Mahana, et dort enroulé dans sa queue touffue.',
    dessin: (k, m) => ({ head: '#e8773a', limb: '#5b2b20', belly: '#6e3526', pad: '#a4604b', tail: '#e8773a', tip: '#a43f1c',
      back: two((t) => `<g ${t}><path d="M28 78 C14 40 22 18 34 16 C52 16 74 30 82 46Z" fill="${k('#d9652b')}"/><path d="M36 60 C28 40 32 30 38 29 C48 30 60 38 66 46Z" fill="#fff3e4"/></g>`),
      face: two((t) => `<g ${t}><ellipse cx="68" cy="70" rx="15" ry="9.5" transform="rotate(-14 68 70)" fill="#fff6ea"/><path d="M24 104 C40 100 60 112 66 128 C70 148 52 154 44 146 C30 138 22 122 24 104Z" fill="#fff6ea"/><path d="M58 104 C52 122 56 140 70 150 C74 138 72 116 70 106Z" fill="#b34a1e"/></g>`)
        + `<ellipse cx="100" cy="127" rx="31" ry="25" fill="${k('#fff6ea')}"/>` + eyes(m) + nose(114) + mouth(m, 125) }),
  },
  {
    id: 'lani', name: 'Lani', animal: 'la lapine', sens: '« le ciel »', unlock: '⭐ 25 étoiles',
    fact: "Le lapin peut tourner ses longues oreilles dans tous les sens pour mieux entendre.",
    dessin: (k, m) => ({ box: '-6 -36 212 212', head: '#fbeee6', limb: '#fbeee6', belly: '#ffffff', pad: '#f7a9bf',
      back: two((t) => `<g ${t}><path d="M58 58 C36 20 40 -28 58 -32 C80 -34 90 10 86 50Z" fill="${k('#fbeee6')}"/><path d="M66 44 C52 14 52 -14 60 -18 C72 -16 78 14 77 42Z" fill="#f9b2c6"/></g>`),
      face: `<path d="M86 40 Q92 26 100 36 Q110 24 114 40 Q104 48 100 42 Q94 50 86 40Z" fill="${k('#ffffff')}"/><ellipse cx="88" cy="124" rx="17" ry="14" fill="#fff"/><ellipse cx="112" cy="124" rx="17" ry="14" fill="#fff"/>`
        + (m === 'cheer' ? '' : '<path d="M94 126 h12 v9 q0 3 -6 3 q-6 0 -6 -3Z" fill="#fff" stroke="#dccbd0" stroke-width="1.6"/>') + eyes(m, { iris: '#7a4a86' }) + nose(112, '#ef6f95') + mouth(m, 122, 12) }),
  },
  {
    id: 'hina', name: 'Hina', animal: 'la chouette', sens: '« la lune »', unlock: '🕐 Finir la Clairière du Temps', unlockCP: '🐞 Finir la Prairie des Nombres', unlockCE1: '⚓ Finir le Port des Centaines',
    fact: "La chouette ne peut pas bouger ses yeux : elle tourne la tête, presque jusque derrière elle !",
    dessin: (k, m) => ({ head: '#a9745a', limb: '#80523f', belly: '#f7e3c8', pad: '#f3a22d',
      back: two((t) => `<path ${t} d="M30 82 C18 50 20 26 28 20 C46 26 66 34 80 46Z" fill="${k('#80523f')}"/>`),
      face: `<path d="M100 74 C88 56 56 52 42 76 C28 104 48 136 76 134 C88 133 96 126 100 116 C104 126 112 133 124 134 C152 136 172 104 158 76 C144 52 112 56 100 74Z" fill="${k('#fbe8cd')}"/><path d="M84 38 Q100 60 116 38 Q108 66 100 72 Q92 66 84 38Z" fill="#80523f"/>`
        + eyes(m, { r: 1.45, y: 94, iris: '#f0992a' }) + `<path d="M90 112 Q100 104 110 112 Q108 126 100 133 Q92 126 90 112Z" fill="${k('#f7a823')}"/>` }),
  },
  {
    id: 'nalu', name: 'Nalu', animal: 'la loutre', sens: '« la vague »', unlock: '⭐ 40 étoiles',
    fact: 'Pour dormir sur l’eau sans dériver, les loutres se tiennent par la main.',
    dessin: (k, m) => ({ head: '#96623f', limb: '#7b4c2e', belly: '#efd5b4', pad: '#c08a62', tail: '#7b4c2e',
      back: two((t) => `<g ${t}><circle cx="34" cy="68" r="17" fill="${k('#7b4c2e')}"/><circle cx="36" cy="70" r="8" fill="#c08a62"/></g>`),
      face: `<path d="M100 100 C116 92 150 104 150 132 C150 156 122 166 100 166 C78 166 50 156 50 132 C50 104 84 92 100 100Z" fill="${k('#f3dcbd')}"/>`
        + two((t) => `<path ${t} d="M62 126 L38 121 M62 134 L38 136" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`) + eyes(m, { y: 92 }) + nose(113) + mouth(m, 124) }),
  },
  {
    id: 'momo', name: 'Momo', animal: 'le petit singe des neiges', sens: '« la pêche » en japonais', unlock: '🧭 Finir le Sentier de la Découverte', unlockCP: '🏡 Finir la Cabane des Mots', unlockCE1: '📚 Finir 4 chapitres',
    fact: "Au Japon, les singes des neiges se réchauffent l’hiver dans des bains d’eau chaude.",
    dessin: (k, m) => ({ head: '#cdbfb6', limb: '#b3a298', belly: '#efe4dc', pad: '#f3a396',
      back: two((t) => `<g ${t}><circle cx="24" cy="106" r="19" fill="${k('#f3a396')}"/><circle cx="25" cy="107" r="9" fill="#e08377"/></g>`)
        + `<path d="M70 46 Q74 20 90 30 Q100 10 110 30 Q128 20 130 46Z" fill="${k('#cdbfb6')}"/>`,
      face: `<path d="M100 74 C112 58 146 60 150 92 C152 108 146 112 148 126 C146 150 122 158 100 158 C78 158 54 150 52 126 C54 112 48 108 50 92 C54 60 88 58 100 74Z" fill="${k('#f9b9a9')}"/>`
        + eyes(m, { x: 25 }) + '<ellipse cx="95" cy="115" rx="2.8" ry="3.6" fill="#a8483f"/><ellipse cx="105" cy="115" rx="2.8" ry="3.6" fill="#a8483f"/>' + mouth(m, 127, 12) }),
  },
  {
    id: 'poe', name: 'Poe', animal: 'la tortue', sens: '« la perle »', unlock: '🏆 6 badges',
    fact: "La tortue existe depuis plus de 200 millions d’années : elle a connu les dinosaures !",
    dessin: (k, m) => ({ head: '#9ed36a', limb: '#86c04f', pad: '#cdeaa6', belly: '#e9dc9a', shell: true,
      face: two((t) => `<g ${t} fill="#7bb545" opacity=".6"><circle cx="52" cy="66" r="7"/><circle cx="66" cy="54" r="5"/><circle cx="44" cy="80" r="4"/></g>`)
        + eyes(m, { y: 98, r: 1.1, iris: '#3f7a3a' }) + '<circle cx="95" cy="117" r="2.2" fill="#4d7a2b"/><circle cx="105" cy="117" r="2.2" fill="#4d7a2b"/>' + mouth(m, 128, 13) }),
  },
  {
    id: 'vai', name: 'Vai', animal: 'la grenouille', sens: '« l’eau »', unlock: '📅 Jouer 7 jours différents',
    fact: "La grenouille boit… par la peau ! Elle n’a pas besoin d’ouvrir la bouche.",
    dessin: (k, m) => ({ head: '#74cc5a', limb: '#5fb946', belly: '#e9f7b8', pad: '#bfeb9c',
      back: two((t) => `<circle ${t} cx="58" cy="56" r="31" fill="${k('#74cc5a')}"/>`),
      face: `<path d="M34 128 Q100 112 166 128 Q152 166 100 166 Q48 166 34 128Z" fill="#e9f7b8" opacity=".85"/>` + two((t) => `<circle ${t} cx="58" cy="56" r="21" fill="#fff"/>`)
        + eyes(m, { x: 42, y: 57, r: 1.3, iris: '#c98a1c' }) + '<circle cx="94" cy="102" r="2.4" fill="#3f7f2c"/><circle cx="106" cy="102" r="2.4" fill="#3f7f2c"/>'
        + (m === 'cheer' ? mouth(m, 122, 26) : `<path d="M62 118 Q100 146 138 118" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`) }),
  },
  {
    id: 'koa', name: 'Koa', animal: 'le bébé tigre', sens: '« courageux »', unlock: '⭐ 80 étoiles',
    fact: "Les rayures du tigre sont comme nos empreintes : il n’y en a pas deux pareilles.",
    dessin: (k, m) => ({ head: '#ffa53e', limb: '#ffa53e', belly: '#fff3e0', pad: '#f78f8f', tail: '#ffa53e', tip: '#4a2c25',
      back: two((t) => `<g ${t}><circle cx="44" cy="50" r="25" fill="${k('#f58f28')}"/><circle cx="47" cy="54" r="13" fill="#ffe9d2"/></g>`),
      face: two((t) => `<g ${t}><ellipse cx="68" cy="72" rx="14" ry="9" transform="rotate(-10 68 72)" fill="#fff3e0"/>${stripes('M25 92 Q36 92 44 98 M22 112 Q32 110 41 113 M28 132 Q36 127 44 128', '#4a2c25')}</g>`)
        + stripes('M100 38 L100 58 M83 41 L88 55 M117 41 L112 55', '#4a2c25')
        + `<ellipse cx="85" cy="126" rx="21" ry="18" fill="#fff8ee"/><ellipse cx="115" cy="126" rx="21" ry="18" fill="#fff8ee"/><ellipse cx="100" cy="140" rx="22" ry="15" fill="#fff8ee"/>` + eyes(m) + nose(113, '#e8647a') + mouth(m, 123) }),
  },
  {
    id: 'hoku', name: 'Hoku', animal: 'le hérisson', sens: '« l’étoile »', unlock: '⭐ 130 étoiles', unlockCP: '⭐ 100 étoiles',
    fact: 'Quand il a peur, le hérisson se roule en boule : ses milliers de piquants le protègent.',
    dessin: (k, m) => ({ head: '#f6dfc2', limb: '#e6bf97', belly: '#fff3e2', pad: '#f3a396',
      back: `<path d="${Array.from({ length: 31 }, (_, i) => { const a = Math.PI * (0.86 + (1.28 * i) / 30), r = i % 2 ? 84 : 106; return `${i ? 'L' : 'M'}${(100 + Math.cos(a) * r).toFixed(1)} ${(100 + Math.sin(a) * r).toFixed(1)}`; }).join(' ')} Z" fill="${k('#7a5138')}" stroke="#7a5138" stroke-width="5" stroke-linejoin="round"/>`
        + two((t) => `<g ${t}><circle cx="32" cy="66" r="17" fill="${k('#e6bf97')}"/><circle cx="33" cy="68" r="9" fill="#f3a396"/></g>`),
      face: `<path d="M34 72 C44 44 70 32 100 32 C130 32 156 44 166 72 L150 62 L142 76 L128 60 L116 74 L100 58 L84 74 L72 60 L58 76 L50 62 Z" fill="${k('#7a5138')}" stroke="#7a5138" stroke-width="4" stroke-linejoin="round"/>`
        + `<ellipse cx="100" cy="126" rx="28" ry="22" fill="#fff3e2"/>` + eyes(m, { y: 98 }) + nose(114) + mouth(m, 125) }),
  },
  {
    id: 'yuki', name: 'Yuki', animal: 'la renarde polaire', sens: '« la neige » en japonais', unlock: '⭐ 200 étoiles', unlockCP: '⭐ 120 étoiles',
    fact: 'Le renard polaire est blanc en hiver et brun en été : il se cache dans la neige, puis dans les rochers.',
    dessin: (k, m) => ({ head: '#f2f6fd', limb: '#dbe5f4', belly: '#ffffff', pad: '#9db4d6', tail: '#f2f6fd', tip: '#c3d3ea',
      back: two((t) => `<g ${t}><path d="M26 82 C16 46 24 14 38 8 C56 12 76 30 86 48Z" fill="${k('#e6eefa')}"/><path d="M36 62 C30 40 34 26 41 22 C52 26 64 38 70 48Z" fill="#a9bfe0"/><path d="M26 100 L6 116 L22 118 L10 134 L32 134 L44 150 Z" fill="${k('#e6eefa')}"/></g>`),
      face: `<path d="M100 104 C84 96 40 104 34 128 C46 158 72 168 100 168 C128 168 154 158 166 128 C160 104 116 96 100 104Z" fill="#fff"/><path d="M86 40 Q100 62 114 40 Q108 68 100 74 Q92 68 86 40Z" fill="#c3d3ea"/>`
        + eyes(m, { iris: '#3f86c9' }) + nose(114) + mouth(m, 125) }),
  },
  {
    id: 'kai', name: 'Kai', animal: 'le dauphin', sens: '« la mer »', unlock: '⭐ 280 étoiles', unlockCP: '⭐ 140 étoiles',
    fact: 'Le dauphin ne dort que d’une moitié de cerveau à la fois : l’autre reste réveillée pour respirer !',
    dessin: (k, m) => ({ head: '#5aa9e0', limb: '#3f8fcb', belly: '#e6f5ff', pad: '#a9d8f5',
      back: `<path d="M84 44 C84 20 100 2 128 0 C118 14 118 30 124 46Z" fill="${k('#3f8fcb')}"/>` + two((t) => `<path ${t} d="M30 96 C12 96 -2 108 -6 126 C10 130 28 128 38 118Z" fill="${k('#3f8fcb')}"/>`),
      face: `<path d="M26 118 C44 104 70 112 100 112 C130 112 156 104 174 118 C166 156 134 171 100 171 C66 171 34 156 26 118Z" fill="${k('#e6f5ff')}"/>`
        + `<path d="M66 120 C70 104 86 100 100 100 C114 100 130 104 134 120 C134 130 118 134 100 134 C82 134 66 130 66 120Z" fill="${k('#5aa9e0')}"/><ellipse cx="88" cy="108" rx="9" ry="3.5" fill="#fff" opacity=".4"/>`
        + eyes(m, { y: 88, x: 34, iris: '#1f5f9e' }) + mouth(m, 137, 15) }),
  },
  {
    id: 'lulu', name: 'Lulu', animal: 'le koala', sens: '« le calme »', unlock: '⭐ 360 étoiles', unlockCP: '⭐ 160 étoiles',
    fact: 'Le koala est un champion de la sieste : il peut dormir vingt heures par jour !',
    dessin: (k, m) => ({ head: '#a9afc0', limb: '#8f96a9', belly: '#f1f2f7', pad: '#f3b3bd',
      back: two((t) => `<g ${t}><path d="M50 26 C30 14 6 24 2 46 C-10 56 -6 76 6 82 C10 98 34 102 48 90 C70 80 74 40 50 26Z" fill="${k('#a9afc0')}"/><path d="M46 42 C32 34 18 42 18 54 C10 62 16 76 26 76 C36 84 50 76 52 66 C58 56 56 46 46 42Z" fill="#f6cbd2"/></g>`),
      face: `<path d="M62 136 C70 122 130 122 138 136 C136 158 118 166 100 166 C82 166 64 158 62 136Z" fill="#f1f2f7"/>` + eyes(m, { x: 34, y: 98 })
        + `<path d="M100 82 C114 82 119 98 118 112 C117 124 109 129 100 129 C91 129 83 124 82 112 C81 98 86 82 100 82Z" fill="${k('#3d3a48')}"/><ellipse cx="94" cy="93" rx="5" ry="7" fill="#fff" opacity=".35"/>` + mouth(m, 137, 12) }),
  },
  {
    id: 'ahi', name: 'Ahi', animal: 'le petit dragon', sens: '« le feu »', unlock: '🏆 18 badges', unlockCP: '🏆 12 badges',
    fact: 'Le dragon n’existe que dans les légendes… mais le dragon de Komodo, un lézard géant, existe vraiment !',
    dessin: (k, m) => ({ head: '#45bfb0', limb: '#2fa597', belly: '#fff0b8', pad: '#a5e8de', tail: '#45bfb0', tip: '#ff8a5c', wings: '#a783dd',
      back: two((t) => `<g ${t}><path d="M62 52 C44 34 42 10 50 0 C62 8 78 24 84 42Z" fill="${k('#ffd257')}"/><path d="M30 92 C14 88 4 74 2 60 C16 58 34 66 42 80Z M28 104 C14 108 4 104 -2 96 C8 90 22 88 32 92Z" fill="${k('#a783dd')}"/></g>`)
        + `<path d="M78 42 Q82 18 92 28 Q100 6 108 28 Q118 18 122 42Z" fill="${k('#ff8a5c')}"/>`,
      face: `<path d="M100 104 C124 100 150 112 148 134 C146 156 122 166 100 166 C78 166 54 156 52 134 C50 112 76 100 100 104Z" fill="${k('#b9efe5')}"/>` + two((t) => `<g ${t} fill="#2fa597" opacity=".55"><circle cx="50" cy="72" r="6"/><circle cx="64" cy="58" r="4.5"/></g>`)
        + eyes(m, { r: 1.1, y: 92, iris: '#d9702b' }) + '<ellipse cx="92" cy="117" rx="3" ry="2.4" fill="#1f7d72"/><ellipse cx="108" cy="117" rx="3" ry="2.4" fill="#1f7d72"/>' + mouth(m, 129, 13) + (m === 'cheer' ? '' : '<path d="M85 131 l4 7 l4 -4Z" fill="#fff"/>') }),
  },
];

// Condition affichée : certaines changent au CP et au CE1
export const unlockOf = (p, a) => a[`unlock${classeOf(p)}`] || a.unlock;

export const amiOf = (id) => AMIS.find((a) => a.id === id);

export function amiSVG(a, size = 100, { locked = false, cls = '', corps = false } = {}) {
  return peluche(a.dessin, { size, corps, cls: `ami ${cls} ${locked ? 'ami--locked' : ''}`, label: locked ? 'Ami secret' : `${a.name}, ${a.animal}` });
}

export function amiProgress(p, a) {
  const [n, goal, unit] = PROGRESS[a.id](p);
  return { n: Math.min(n, goal), goal, unit, ok: n >= goal };
}

// Renvoie les amis nouvellement gagnés (et les enregistre)
export function checkAmis(p) {
  p.amis = p.amis || [];
  const fresh = AMIS.filter((a) => !p.amis.includes(a.id) && amiProgress(p, a).ok);
  fresh.forEach((a) => p.amis.push(a.id));
  if (fresh.length && !p.friend) p.friend = fresh[0].id; // le premier ami accompagne Mahana tout de suite
  return fresh;
}
