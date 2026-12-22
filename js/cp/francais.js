// La Cabane des Mots (français CP) : sons, syllabes, lecture de mots, mots-outils, un/une, un/des, phrases et petites histoires.
// D'après le programme de français du cycle 2 (2024), attendus du CP. L'enfant ne sait pas encore bien lire :
// toutes les consignes sont lues par la voix française de l'appareil.
import { pick, shuffle, rand } from './pics.js';

export const CHAPTERS = [
  { id: 'sons', emoji: '👂', title: 'Les sons', subtitle: 'Premier son, syllabes' },
  { id: 'lire', emoji: '📖', title: 'Je lis', subtitle: 'Des mots et des mots-outils' },
  { id: 'petits-mots', emoji: '🔤', title: 'Un, une, des', subtitle: 'Les petits mots devant les noms' },
  { id: 'phrases', emoji: '💬', title: 'Je lis des phrases', subtitle: 'Phrases et petites histoires' },
];

// ---------- Les mots illustrés ----------
// m : le mot · e : l'image · g : masculin/féminin · son : le premier son · l : la première lettre (si elle fait ce son)
// syl : les syllabes orales (pour les compter ; absent si le compte varie selon l'accent, ex. « pomme »)
// dit : les syllabes telles que la voix doit les prononcer · lire : 1 = mot simple, 2 = mot avec ou, on, ch, eau…
// pl : le pluriel s'il ne prend pas juste un s
const W = (m, e, g, son, l, syl, extra = {}) => ({ m, e, g, son, l, syl: syl && syl.split('-'), ...extra });
export const WORDS = [
  W('lapin', '🐰', 'm', 'l', 'l', 'la-pin', { lire: 2 }),
  W('lune', '🌙', 'f', 'l', 'l', null, { lire: 1, s1: 'lu' }),
  W('lit', '🛏️', 'm', 'l', 'l', 'lit', { lire: 1 }),
  W('loup', '🐺', 'm', 'l', 'l', 'loup', { lire: 2 }),
  W('lion', '🦁', 'm', 'l', 'l', null),
  W('livre', '📖', 'm', 'l', 'l', null, { lire: 2 }),
  W('moto', '🏍️', 'f', 'm', 'm', 'mo-to', { lire: 1 }),
  W('mouton', '🐑', 'm', 'm', 'm', 'mou-ton', { lire: 2 }),
  W('maison', '🏠', 'f', 'm', 'm', 'mai-son', { lire: 2, dit: ['mè', 'zon'] }),
  W('main', '✋', 'f', 'm', 'm', 'main'),
  W('micro', '🎤', 'm', 'm', 'm', 'mi-cro'),
  W('souris', '🐭', 'f', 's', 's', 'sou-ris', { pl: 'souris', dit: ['sou', 'ri'] }),
  W('sapin', '🎄', 'm', 's', 's', 'sa-pin', { lire: 2 }),
  W('soleil', '🌞', 'm', 's', 's', 'so-leil', { lire: 2, dit: ['so', 'lèye'] }),
  W('serpent', '🐍', 'm', 's', 's', 'ser-pent', { lire: 2, dit: ['sèr', 'pan'] }),
  W('singe', '🐒', 'm', 's', 's', null),
  W('citron', '🍋', 'm', 's', null, 'ci-tron', { dit: ['si', 'tron'] }),
  W('ballon', '🎈', 'm', 'b', 'b', 'ba-llon', { dit: ['ba', 'lon'] }),
  W('bateau', '⛵', 'm', 'b', 'b', 'ba-teau', { lire: 2, pl: 'bateaux', dit: ['ba', 'to'] }),
  W('banane', '🍌', 'f', 'b', 'b', null, { lire: 2, s1: 'ba' }),
  W('bébé', '👶', 'm', 'b', 'b', 'bé-bé', { lire: 1 }),
  W('bus', '🚌', 'm', 'b', 'b', 'bus', { lire: 1, pl: 'bus' }),
  W('bougie', '🕯️', 'f', 'b', 'b', 'bou-gie', { dit: ['bou', 'ji'] }),
  W('vélo', '🚲', 'm', 'v', 'v', 'vé-lo', { lire: 1 }),
  W('vache', '🐄', 'f', 'v', 'v', null),
  W('valise', '🧳', 'f', 'v', 'v', null, { s1: 'va' }),
  W('fusée', '🚀', 'f', 'f', 'f', 'fu-sée', { dit: ['fu', 'zé'] }),
  W('feu', '🔥', 'm', 'f', 'f', 'feu', { pl: 'feux' }),
  W('fleur', '🌸', 'f', 'f', 'f', 'fleur', { lire: 2 }),
  W('fraise', '🍓', 'f', 'f', 'f', null),
  W('poisson', '🐟', 'm', 'p', 'p', 'poi-sson', { lire: 2, dit: ['poi', 'son'] }),
  W('pomme', '🍎', 'f', 'p', 'p', null, { lire: 1 }),
  W('pied', '🦶', 'm', 'p', 'p', 'pied'),
  W('papillon', '🦋', 'm', 'p', 'p', 'pa-pi-llon', { dit: ['pa', 'pi', 'yon'] }),
  W('parapluie', '☂️', 'm', 'p', 'p', 'pa-ra-pluie'),
  W('poule', '🐔', 'f', 'p', 'p', null, { lire: 2, s1: 'pou' }),
  W('poussin', '🐤', 'm', 'p', 'p', 'pou-ssin', { lire: 2, dit: ['pou', 'sin'] }),
  W('pantalon', '👖', 'm', 'p', 'p', 'pan-ta-lon'),
  W('tortue', '🐢', 'f', 't', 't', 'tor-tue', { dit: ['tor', 'tu'] }),
  W('tomate', '🍅', 'f', 't', 't', null, { lire: 1, s1: 'to' }),
  W('train', '🚂', 'm', 't', 't', 'train', { lire: 2 }),
  W('tambour', '🥁', 'm', 't', 't', 'tam-bour', { dit: ['tan', 'bour'] }),
  W('robot', '🤖', 'm', 'r', 'r', 'ro-bot', { lire: 1, dit: ['ro', 'bo'] }),
  W('renard', '🦊', 'm', 'r', 'r', 're-nard', { lire: 2, dit: ['reu', 'nar'] }),
  W('requin', '🦈', 'm', 'r', 'r', 're-quin', { lire: 2, dit: ['reu', 'kin'] }),
  W('robe', '👗', 'f', 'r', 'r', null, { lire: 1 }),
  W('nez', '👃', 'm', 'n', 'n', 'nez', { pl: 'nez' }),
  W('nid', '🪺', 'm', 'n', 'n', 'nid'),
  W('nuage', '☁️', 'm', 'n', 'n', null),
  W('chat', '🐱', 'm', 'ch', 'ch', 'chat', { lire: 2 }),
  W('chien', '🐶', 'm', 'ch', 'ch', 'chien', { lire: 2 }),
  W('château', '🏰', 'm', 'ch', 'ch', 'châ-teau', { lire: 2, pl: 'châteaux', dit: ['cha', 'to'] }),
  W('chocolat', '🍫', 'm', 'ch', 'ch', 'cho-co-lat', { lire: 2, dit: ['cho', 'co', 'la'] }),
  W('cadeau', '🎁', 'm', 'k', 'c', 'ca-deau', { lire: 2, pl: 'cadeaux', dit: ['ca', 'do'] }),
  W('canard', '🦆', 'm', 'k', 'c', 'ca-nard', { lire: 2, dit: ['ca', 'nar'] }),
  W('cochon', '🐷', 'm', 'k', 'c', 'co-chon', { lire: 2 }),
  W('koala', '🐨', 'm', 'k', 'k', 'ko-a-la'),
  W('kangourou', '🦘', 'm', 'k', 'k', 'kan-gou-rou', { dit: ['kan', 'gou', 'rou'] }),
  W('gâteau', '🎂', 'm', 'g', 'g', 'gâ-teau', { lire: 2, pl: 'gâteaux', dit: ['ga', 'to'] }),
  W('dé', '🎲', 'm', 'd', 'd', 'dé', { lire: 1 }),
  W('dauphin', '🐬', 'm', 'd', 'd', 'dau-phin', { dit: ['do', 'fin'] }),
  W('dinosaure', '🦕', 'm', 'd', 'd', null, { s1: 'di' }),
  W('ananas', '🍍', 'm', 'a', 'a', 'a-na-nas', { lire: 1, pl: 'ananas', dit: ['a', 'na', 'nasse'] }),
  W('abeille', '🐝', 'f', 'a', 'a', null),
  W('arbre', '🌳', 'm', 'a', 'a', null),
  W('avion', '✈️', 'm', 'a', 'a', null),
  W('éléphant', '🐘', 'm', 'é', 'é', 'é-lé-phant', { dit: ['é', 'lé', 'fan'] }),
  W('écureuil', '🐿️', 'm', 'é', 'é', 'é-cu-reuil', { dit: ['é', 'ku', 'reuye'] }),
  W('étoile', '⭐', 'f', 'é', 'é', null),
  W('orange', '🍊', 'f', 'o', 'o', null),
  W('olive', '🫒', 'f', 'o', 'o', null, { lire: 1 }),
  W('ordinateur', '💻', 'm', 'o', 'o', 'or-di-na-teur'),
  W('île', '🏝️', 'f', 'i', 'i', null),
  W('zèbre', '🦓', 'm', 'z', 'z', null),
  W('girafe', '🦒', 'f', 'j', null, null),
  W('cerise', '🍒', 'f', 's', null, null),
];
// Première syllabe écrite (pour le jeu « première syllabe ») : celle de syl, ou s1 si le compte varie
WORDS.forEach((w) => { w.s1 = w.s1 || (w.syl && w.syl.length > 1 ? w.syl[0] : null); w.dit = w.dit || w.syl; });

const art = (w) => (w.g === 'f' ? 'une' : 'un');
const plur = (w) => w.pl || `${w.m}s`;
const pic = (w, cls = '') => `<span class="pic-emoji ${cls}">${w.e}</span>`;
const picOpt = (w, correct) => ({ key: w.m, html: `<span class="opt-pic">${pic(w)}</span>`, correct, say: w.m });
const word = (s, cls = '') => `<span class="cp-word ${cls}">${s}</span>`;
const stageWord = (w) => `<div class="cp-pic">${pic(w)}</div>`;

// ---------- Les sons ----------

function memeSon() {
  const sons = [...new Set(WORDS.map((w) => w.son))].filter((s) => WORDS.filter((w) => w.son === s).length >= 2);
  const son = pick(sons);
  const [ref, good] = shuffle(WORDS.filter((w) => w.son === son));
  const others = shuffle(WORDS.filter((w) => w.son !== son)).filter((w, i, a) => a.findIndex((x) => x.son === w.son) === i).slice(0, 3);
  return {
    say: `Quelle image commence par le même son que : ${ref.m} ?`,
    goal: `Même premier son que <b>${ref.m}</b> ${ref.e}`,
    stage: stageWord(ref),
    audio: ref.m,
    layout: 'pics', optSay: true,
    options: shuffle([picOpt(good, true), ...others.map((o) => picOpt(o, false))]),
    answer: good.m,
    good: { html: `<b>${ref.m}</b> et <b>${good.m}</b> commencent par le même son !`, say: `${ref.m}, ${good.m}. Ils commencent par le même son.` },
    hint: (k) => ({ html: `Ça, c'est <b>${k}</b>.<br>Écoute bien le début : <b>${ref.m}</b>…`, say: `Ça, c'est ${k}. ${k}, ${ref.m}. Ça ne commence pas pareil.` }),
  };
}

const LETTERS = ['a', 'b', 'c', 'ch', 'd', 'é', 'f', 'g', 'i', 'k', 'l', 'm', 'n', 'o', 'p', 'r', 's', 't', 'v', 'z'];
// Lettre jamais proposée en piège, car elle serait juste aussi : « k » pour cadeau, « c » pour chat
const AUSSI_JUSTE = { c: 'k', k: 'c', ch: 'c' };
const letterHTML = (l) => `<span class="cp-letter">${l}<small>${l.toUpperCase()}</small></span>`;

function premiereLettre() {
  const w = pick(WORDS.filter((x) => x.l));
  const wrong = shuffle(LETTERS.filter((l) => l !== w.l && l !== AUSSI_JUSTE[w.l])).slice(0, 3);
  const debut = w.dit?.[0] || w.s1 || w.m;
  return {
    say: `Par quelle lettre commence le mot : ${w.m} ?`,
    goal: `Par quelle lettre commence <b>${w.m}</b> ?`,
    stage: stageWord(w),
    audio: w.m,
    options: shuffle([w.l, ...wrong]).map((l) => ({ key: l, html: letterHTML(l), correct: l === w.l })),
    answer: w.l,
    good: { html: `<b>${w.m}</b> commence par <b>${w.l}</b> : <b>${w.l}</b>${w.m.slice(w.l.length)}`, say: `${w.m} commence par la lettre ${w.l === 'ch' ? 'c h' : w.l}.` },
    hint: () => ({ html: `Écoute bien le début du mot : <b>${w.m}</b>…`, say: `Écoute bien le début : ${debut}… ${w.m}.` }),
  };
}

function compterSyllabes() {
  const w = pick(WORDS.filter((x) => x.syl));
  const n = w.syl.length;
  const claps = (k) => `<span class="cp-claps"><b>${k}</b>${'👏'.repeat(k)}</span>`;
  return {
    say: `Combien de syllabes entends-tu dans : ${w.m} ? Frappe dans tes mains.`,
    goal: `Combien de syllabes dans <b>${w.m}</b> ? 👏`,
    stage: stageWord(w),
    audio: w.m,
    options: [1, 2, 3, 4].map((k) => ({ key: String(k), html: claps(k), correct: k === n })),
    answer: String(n),
    good: { html: `<span class="cp-syl">${w.syl.map((s) => `<i>${s}</i>`).join('')}</span><br><b>${n}</b> syllabe${n > 1 ? 's' : ''} !`, say: `${w.dit.join(', ')}. ${n} syllabe${n > 1 ? 's' : ''}.` },
    hint: () => ({ html: 'Dis le mot doucement en frappant dans tes mains à chaque morceau 👏', say: `Dis le mot doucement, en frappant dans tes mains. ${w.m}.` }),
  };
}

// Pour lire des syllabes proches : même consonne avec une autre voyelle, ou même voyelle avec une autre consonne
const VOW = ['a', 'i', 'o', 'u', 'é', 'ou', 'on', 'an'];
const CONS = ['b', 'ch', 'd', 'f', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v'];
// Deux syllabes qui se prononcent pareil (ca/ka, dau/do, tam/tan…) ne peuvent pas être une bonne et une mauvaise réponse
const sound = (s) => s.replace(/^c(?=[aou])/, 'k').replace(/^qu/, 'k').replace(/â/g, 'a').replace(/^rh/, 'r')
  .replace(/eau|au/g, 'o').replace(/[ae][mn]$/, 'an').replace(/ai|ê/g, 'è');
function premiereSyllabe() {
  const w = pick(WORDS.filter((x) => x.s1 && x.s1.length >= 2));
  const s = w.s1;
  const m = s.match(/^(ch|[bcdfgklmnprstvz])(.+)$/);
  const pool = new Set();
  if (m) {
    VOW.forEach((v) => pool.add(m[1] + v));
    CONS.forEach((c) => pool.add(c + m[2]));
  }
  WORDS.forEach((x) => x.s1 && pool.add(x.s1));
  const wrong = shuffle([...pool].filter((x) => sound(x) !== sound(s) && x !== s));
  // de préférence des syllabes qui se ressemblent (même début ou même fin)
  wrong.sort((a, b) => (b[0] === s[0]) + (b.slice(-1) === s.slice(-1)) - ((a[0] === s[0]) + (a.slice(-1) === s.slice(-1))));
  const opts = shuffle([s, ...wrong.slice(0, 3)]);
  return {
    say: `Quelle est la première syllabe de : ${w.m} ?`,
    goal: `La première syllabe de <b>${w.m}</b> ?`,
    stage: stageWord(w),
    audio: w.m,
    options: opts.map((x) => ({ key: x, html: word(x, 'cp-word--opt'), correct: x === s })),
    answer: s,
    good: { html: `<b>${s}</b> comme dans <b>${s}</b>${w.m.slice(s.length)}`, say: `${w.dit?.[0] || s}, comme dans ${w.m}.` },
    hint: (k) => ({ html: `Ça, c'est <b>${k}</b>.<br>Écoute le début du mot : <b>${w.m}</b>…`, say: `Écoute le début du mot : ${w.m}.` }),
  };
}

// ---------- Je lis ----------

function lireMot(level) {
  return () => {
    const pool = WORDS.filter((x) => x.lire === level);
    const w = pick(pool);
    // pièges : des mots qui commencent pareil, pour obliger à lire jusqu'au bout
    const near = shuffle(WORDS.filter((x) => x !== w && x.lire && x.m[0] === w.m[0]));
    const far = shuffle(WORDS.filter((x) => x !== w && x.lire && x.m[0] !== w.m[0]));
    const others = [...near.slice(0, 2), ...far].slice(0, 3);
    return {
      say: 'Lis le mot, et touche la bonne image.',
      goal: 'Lis le mot et touche la bonne image 👀',
      stage: `<div class="cp-big">${word(w.m, 'cp-word--read')}</div>`,
      layout: 'pics',
      options: shuffle([picOpt(w, true), ...others.map((o) => picOpt(o, false))]),
      answer: w.m,
      good: { html: `<b>${w.m}</b> ${w.e}`, say: `${w.m}.` },
      hint: (k) => ({ html: `Ça, c'est <b>${k}</b>.<br>Lis le mot doucement, une syllabe après l'autre.`, say: `Ça, c'est ${k}. Lis le mot doucement, une syllabe après l'autre.` }),
    };
  };
}

export const MOTS_OUTILS = [
  ['le', 'Le chat dort.'], ['la', 'La lune brille.'], ['les', 'Les enfants jouent.'], ['un', 'Un oiseau chante.'],
  ['une', 'Une fleur pousse.'], ['des', 'Des amis arrivent.'], ['et', 'Le chat et le chien.'], ['il', 'Il fait beau.'],
  ['elle', 'Elle danse.'], ['dans', 'Le poisson est dans l\'eau.'], ['sur', 'Le livre est sur la table.'],
  ['sous', 'Le chat dort sous le lit.'], ['avec', 'Je joue avec Mahana.'], ['pour', 'Un cadeau pour toi.'],
  ['je', 'Je mange une pomme.'], ['tu', 'Tu chantes bien.'], ['on', 'On va au parc.'], ['nous', 'Nous allons à l\'école.'],
  ['qui', 'Qui est là ?'], ['pas', 'Je ne dors pas.'], ['mais', 'Il pleut, mais je joue.'], ['très', 'Mahana est très gentil.'],
];

function motsOutils() {
  const [m, ex] = pick(MOTS_OUTILS);
  const near = shuffle(MOTS_OUTILS.filter(([x]) => x !== m && (x[0] === m[0] || x.length === m.length)));
  const far = shuffle(MOTS_OUTILS.filter(([x]) => x !== m && !near.some(([y]) => y === x)));
  const opts = shuffle([m, ...[...near.slice(0, 2), ...far].slice(0, 3).map(([x]) => x)]);
  return {
    say: `Touche le mot : ${m}. ${ex}`,
    goal: 'Écoute et touche le bon mot 👂',
    stage: '',
    audio: `${m}. ${ex}`,
    big: true,
    options: opts.map((x) => ({ key: x, html: word(x, 'cp-word--opt'), correct: x === m })),
    answer: m,
    good: { html: `<b>${m}</b> : ${ex.replace(new RegExp(`(^|[^a-zà-ÿ])(${m})(?![a-zà-ÿ])`, 'i'), '$1<u>$2</u>')}`, say: `${m}. ${ex}` },
    hint: (k) => ({ html: `Ça, c'est <b>${k}</b>.`, say: `Ça, c'est ${k}. Écoute encore : ${m}.` }),
  };
}

// ---------- Un, une, des ----------

function unUne() {
  const w = pick(WORDS.filter((x) => !/^[aeiouéèêîh]/.test(x.m)));
  const a = art(w);
  return {
    say: `On dit un, ou une : ${w.m} ?`,
    goal: `<b>Un</b> ou <b>une</b> ?`,
    stage: `${stageWord(w)}<div class="cp-sentence"><span class="blank">?</span> ${w.m}</div>`,
    audio: w.m,
    layout: 'two',
    options: ['un', 'une'].map((x) => ({ key: x, html: word(x, 'cp-word--opt'), correct: x === a })),
    answer: a, fill: a,
    good: { html: `<b>${a} ${w.m}</b>`, say: `${a} ${w.m}.` },
    hint: () => ({ html: '', say: '' }),
  };
}

function unDes() {
  const w = pick(WORDS.filter((x) => plur(x) !== x.m));
  const many = Math.random() < 0.5;
  const n = many ? rand(2, 4) : 1;
  const a = art(w);
  const ans = many ? 'des' : a;
  const shown = many ? `des ${plur(w).slice(0, w.m.length)}<u>${plur(w).slice(w.m.length)}</u>` : `${a} ${w.m}`;
  return {
    say: `Regarde bien. ${a === 'un' ? 'Un' : 'Une'}, ou des ?`,
    goal: `Un seul ou plusieurs ?`,
    stage: `<div class="cp-pic cp-pic--many">${pic(w).repeat(n)}</div><div class="cp-sentence"><span class="blank">?</span> ${many ? plur(w) : w.m}</div>`,
    layout: 'two',
    options: [a, 'des'].map((x) => ({ key: x, html: word(x, 'cp-word--opt'), correct: x === ans })),
    answer: ans, fill: ans,
    good: {
      html: `<b>${shown}</b>${many ? `<br><small>Plusieurs : on ajoute un <b>${plur(w).slice(-1)}</b> qu'on n'entend pas !</small>` : ''}`,
      say: many ? `${n} ${plur(w)}. Des ${plur(w)}. On ajoute un ${plur(w).slice(-1)} qu'on n'entend pas.` : `${a} ${w.m}.`,
    },
    hint: () => ({ html: '', say: '' }),
  };
}

// ---------- Je lis des phrases ----------
// La voix lit la consigne, mais la phrase seulement après la réponse : c'est l'enfant qui la lit.

const ANIMAUX = WORDS.filter((w) => ['chat', 'chien', 'lapin', 'loup', 'lion', 'poule', 'canard', 'souris', 'renard', 'mouton', 'cochon', 'vache', 'singe'].includes(w.m));
// t : la fin de la phrase (son dernier mot peut être caché) · e : l'image · pos : l'animal est dessiné sur ou sous l'image
const ACTIONS = [
  ...[['le lit', '🛏️'], ['la chaise', '🪑'], ['la voiture', '🚗'], ['le sapin', '🎄']].flatMap(([o, e]) => ['sur', 'sous'].map((pos) => ({ t: `est ${pos} ${o}`, e, pos }))),
  { t: 'mange une pomme', e: '🍎' }, { t: 'mange une banane', e: '🍌' }, { t: 'mange une tomate', e: '🍅' }, { t: 'mange un gâteau', e: '🎂' },
  { t: 'joue au ballon', e: '⚽' }, { t: 'joue du tambour', e: '🥁' },
  { t: 'regarde la lune', e: '🌙' }, { t: 'regarde un papillon', e: '🦋' },
  { t: 'a un vélo', e: '🚲' }, { t: 'a un cadeau', e: '🎁' }, { t: 'a un robot', e: '🤖' },
];
const phrase = ({ w, a }) => `${w.g === 'f' ? 'La' : 'Le'} ${w.m} ${a.t}.`;
const scene = ({ w, a }) => `<span class="cp-scene cp-scene--${a.pos || 'avec'}"><i>${w.e}</i><i>${a.e}</i></span>`;

// La bonne scène, puis trois presque pareilles : autre action, autre animal, ou les deux. Il faut lire toute la phrase.
function scenes() {
  const [w, w2] = shuffle(ANIMAUX);
  const a = pick(ACTIONS);
  const proche = (x) => (x.e === a.e) * 2 + (x.t.split(' ')[0] === a.t.split(' ')[0]);
  const [a2] = shuffle(ACTIONS.filter((x) => x !== a)).sort((x, y) => proche(y) - proche(x));
  return [{ w, a }, { w, a: a2 }, { w: w2, a }, { w: w2, a: a2 }];
}

function bonneImage() {
  const all = scenes(), s = phrase(all[0]);
  return {
    say: 'Lis la phrase, et touche la bonne image.',
    goal: 'Lis la phrase et touche la bonne image 👀',
    stage: `<div class="cp-sentence">${s}</div>`,
    layout: 'pics',
    options: shuffle(all.map((x, i) => ({ key: phrase(x), html: scene(x), correct: !i }))),
    answer: s,
    good: { html: `<b>${s}</b>`, say: s },
    hint: (k) => ({ html: `Ça, c'est : <b>${k}</b><br>Relis la phrase jusqu'au bout.`, say: `Ça, c'est : ${k} Relis la phrase jusqu'au bout.` }),
  };
}

function bonnePhrase() {
  const all = scenes(), s = phrase(all[0]);
  return {
    say: 'Regarde l\'image, et touche la bonne phrase.',
    goal: 'Touche la phrase qui va avec l\'image 👀',
    stage: `<div class="cp-big">${scene(all[0])}</div>`,
    layout: 'words',
    options: shuffle(all.map((x, i) => ({ key: phrase(x), html: word(phrase(x), 'cp-word--opt'), correct: !i }))),
    answer: s,
    good: { html: `<b>${s}</b>`, say: s },
    hint: (k) => ({ html: `Tu as lu : <b>${k}</b><br>Regarde bien l'image.`, say: `Tu as lu : ${k} Regarde bien l'image.` }),
  };
}

function vraiFaux() {
  const [vraie, ...fausses] = scenes();
  const vrai = Math.random() < 0.5;
  const s = phrase(vraie);
  return {
    say: 'Lis la phrase. Est-ce que c\'est vrai, ou faux ?',
    goal: 'La phrase va avec l\'image : vrai ou faux ?',
    stage: `<div class="cp-big">${scene(vraie)}</div><div class="cp-sentence">${vrai ? s : phrase(pick(fausses))}</div>`,
    layout: 'two',
    options: [['vrai', '👍 Vrai'], ['faux', '👎 Faux']].map(([key, t]) => ({ key, html: word(t, 'cp-word--opt'), correct: (key === 'vrai') === vrai })),
    answer: vrai ? 'vrai' : 'faux',
    good: { html: `C'est <b>${vrai ? 'vrai' : 'faux'}</b> : <b>${s}</b>`, say: `C'est ${vrai ? 'vrai' : 'faux'}. ${s}` },
    hint: () => ({ html: '', say: '' }),
  };
}

function motManquant() {
  const [x] = scenes(), s = phrase(x);
  const m = x.a.t.split(' ').pop();
  const g = / (une|la) /.test(x.a.t) ? 'f' : 'm';
  // pièges : du même genre (l'article n'aide pas), et de préférence avec la même première lettre
  const wrong = shuffle(WORDS.filter((w) => w.lire && w.g === g && w.m !== m && w !== x.w && !/^[aéo]/.test(w.m)))
    .sort((a, b) => (b.m[0] === m[0]) - (a.m[0] === m[0])).slice(0, 3).map((w) => w.m);
  return {
    say: 'Regarde l\'image. Quel mot manque dans la phrase ?',
    goal: 'Quel mot manque ? 🔎',
    stage: `<div class="cp-big">${scene(x)}</div><div class="cp-sentence">${s.replace(`${m}.`, '<span class="blank">?</span>.')}</div>`,
    options: shuffle([m, ...wrong]).map((k) => ({ key: k, html: word(k, 'cp-word--opt'), correct: k === m })),
    answer: m, fill: m,
    good: { html: `<b>${s}</b>`, say: s },
    hint: (k) => ({ html: `Ça, c'est <b>${k}</b>.<br>Regarde bien l'image.`, say: `Ça, c'est ${k}. Regarde bien l'image.` }),
  };
}

// Une histoire : le titre, les phrases, puis des questions [question, bonne réponse, deux mauvaises]
export const HISTOIRES = [
  ['🎈 Le ballon', ['Mahana a un ballon rouge.', 'Le ballon tombe dans l\'eau.', 'Nalu nage et ramène le ballon.'],
    [['Où tombe le ballon ?', 'dans l\'eau', 'sur le lit', 'dans un arbre'], ['Qui ramène le ballon ?', 'Nalu', 'Mahana', 'Momo']]],
  ['🎂 Le gâteau', ['Lani fait un gâteau.', 'Elle met des fraises dessus.', 'Bao arrive et mange tout !'],
    [['Que met Lani sur le gâteau ?', 'des fraises', 'des carottes', 'du chocolat'], ['Qui mange tout ?', 'Bao', 'Lani', 'Mahana']]],
  ['🌧️ La pluie', ['Il pleut dans la forêt.', 'Mahana a un grand parapluie.', 'Poe se met à l\'abri avec Mahana.'],
    [['Quel temps fait-il ?', 'Il pleut', 'Il neige', 'Il fait beau'], ['Qui a un parapluie ?', 'Mahana', 'Poe', 'Koa']]],
  ['🌙 La nuit', ['C\'est la nuit.', 'Mahana dort dans son lit.', 'Hina ne dort pas : elle regarde la lune.'],
    [['Que fait Mahana ?', 'Mahana dort', 'Mahana joue', 'Mahana mange'], ['Que regarde Hina ?', 'la lune', 'un livre', 'le soleil']]],
  ['🍌 La banane', ['Momo a une banane.', 'Koa a faim et il est triste.', 'Momo donne la moitié à Koa.'],
    [['Qui a faim ?', 'Koa', 'Momo', 'Vai'], ['Que donne Momo ?', 'de la banane', 'du pain', 'une pomme']]],
  ['🙈 Cache-cache', ['Mahana et Vai jouent à cache-cache.', 'Vai se cache sous une feuille.', 'Mahana voit un pied vert : trouvée !'],
    [['Où se cache Vai ?', 'sous une feuille', 'dans la maison', 'sur un vélo'], ['Que voit Mahana ?', 'un pied', 'un nez', 'une main']]],
  ['🚲 Le vélo', ['Koa a un vélo bleu.', 'Il roule trop vite et il tombe.', 'Lani lui fait un bisou.'],
    [['De quelle couleur est le vélo ?', 'bleu', 'rouge', 'vert'], ['Que fait Lani ?', 'un bisou', 'un dessin', 'un gâteau']]],
  ['⛄ La neige', ['Ce matin, il y a de la neige.', 'Ahi fait un bonhomme de neige.', 'Il lui met un chapeau noir.'],
    [['Que fait Ahi ?', 'un bonhomme de neige', 'un gâteau', 'un château de sable'], ['De quelle couleur est le chapeau ?', 'noir', 'jaune', 'bleu']]],
  ['🐤 Le poussin', ['Un poussin est perdu.', 'Il pleure sous un arbre.', 'Mahana retrouve sa maman, la poule.'],
    [['Où est le poussin ?', 'sous un arbre', 'dans un nid', 'sur un bateau'], ['Qui est sa maman ?', 'la poule', 'la vache', 'la souris']]],
  ['📖 Le livre', ['Poe lit un livre.', 'C\'est l\'histoire d\'un loup gentil.', 'Le loup aime la soupe.'],
    [['Comment est le loup ?', 'gentil', 'méchant', 'petit'], ['Qu\'aime le loup ?', 'la soupe', 'la salade', 'les fraises']]],
  ['🎁 Le cadeau', ['C\'est la fête de Bao.', 'Mahana lui donne un cadeau.', 'Dans la boîte, il y a un robot.'],
    [['C\'est la fête de qui ?', 'de Bao', 'de Mahana', 'de Hina'], ['Que trouve Bao dans la boîte ?', 'un robot', 'un ballon', 'une robe']]],
  ['🎋 Le matin', ['Mahana se lève tôt.', 'Il mange du bambou.', 'Puis il va à l\'école à pied.'],
    [['Que mange Mahana ?', 'du bambou', 'du pain', 'une pomme'], ['Comment va-t-il à l\'école ?', 'à pied', 'en bus', 'à vélo']]],
];

// On distribue les histoires comme des cartes : pas deux fois la même tant qu'il en reste
let pioche = [];
function histoire() {
  if (!pioche.length) pioche = shuffle(HISTOIRES);
  const [titre, phrases, questions] = pioche.pop();
  const [question, ok, ...faux] = pick(questions);
  return {
    say: `Lis l'histoire. ${question}`,
    goal: question,
    stage: `<div class="cp-story"><b>${titre}</b>${phrases.map((x) => `<p>${x}</p>`).join('')}</div>`,
    layout: 'words',
    options: shuffle([ok, ...faux]).map((k) => ({ key: k, html: word(k, 'cp-word--opt'), correct: k === ok })),
    answer: ok,
    good: { html: `<b>${ok}</b>`, say: `${ok}. ${phrases.join(' ')}` },
    hint: () => ({ html: 'Relis l\'histoire doucement : la réponse est dedans.', say: `Relis l'histoire doucement : la réponse est dedans. ${question}` }),
  };
}

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({ id: `cp-fr-${id}`, chapter, emoji, title, subtitle, make, intro, example });
const ex = (...ws) => `<div class="cp-examples">${ws.map((m) => { const w = WORDS.find((x) => x.m === m); return `<span>${w.e}<b>${w.m}</b></span>`; }).join('')}</div>`;

export const LEVELS = [
  L('meme-son', 'sons', '👂', 'Le même son', 'le premier son d\'un mot', memeSon,
    'Écoute bien le <b>début</b> des mots. <b>moto</b> et <b>maison</b> commencent par le même son : <b>mmm</b> !<br>Touche 🔊 sur une image pour entendre son nom.',
    ex('moto', 'maison', 'mouton')),
  L('lettre', 'sons', '🔤', 'La première lettre', 'quelle lettre fait ce son ?', premiereLettre,
    'Chaque son s\'écrit avec une lettre, ou parfois deux : <b>s</b> comme <b>soleil</b>, <b>ch</b> comme <b>chat</b>.',
    ex('soleil', 'chat', 'vélo')),
  L('syllabes', 'sons', '👏', 'Compter les syllabes', 'frapper dans ses mains', compterSyllabes,
    'Un mot se découpe en <b>syllabes</b>, comme des petits morceaux. On frappe dans les mains à chaque morceau :<br><b>la</b> 👏 <b>pin</b> 👏 : 2 syllabes !',
    '<div class="cp-syl"><i>pa</i><i>pi</i><i>llon</i></div>'),
  L('syllabe', 'sons', '🧩', 'La première syllabe', 'le premier morceau du mot', premiereSyllabe,
    'La <b>première syllabe</b>, c\'est le premier morceau du mot : <b>la</b>pin, <b>mo</b>to, <b>ca</b>deau.',
    ex('lapin', 'moto', 'cadeau')),

  L('lire-1', 'lire', '📖', 'Je lis des mots', 'des mots faciles', lireMot(1),
    'Lis le mot tout seul, comme un grand ! Prends ton temps : une syllabe après l\'autre.',
    ex('moto', 'vélo', 'lune')),
  L('lire-2', 'lire', '📚', 'Je lis encore', 'avec ou, on, ch, eau…', lireMot(2),
    'Ces mots ont des sons écrits avec plusieurs lettres : <b>ou</b> (loup), <b>on</b> (mouton), <b>ch</b> (chat), <b>eau</b> (bateau).',
    ex('loup', 'mouton', 'chat', 'bateau')),
  L('mots-outils', 'lire', '🪄', 'Les mots-outils', 'le, la, dans, avec…', motsOutils,
    'Les <b>mots-outils</b> sont des petits mots qu\'on voit partout : <b>le</b>, <b>la</b>, <b>et</b>, <b>dans</b>, <b>avec</b>… On les reconnaît d\'un coup d\'œil !',
    `<div class="cp-words">${MOTS_OUTILS.slice(0, 12).map(([m]) => `<span>${m}</span>`).join('')}</div>`),

  L('un-une', 'petits-mots', '🎀', 'Un ou une ?', 'un chat, une pomme', unUne,
    'On dit <b>un</b> chat, mais <b>une</b> pomme. Écoute ce qui sonne juste !',
    ex('chat', 'pomme')),
  L('un-des', 'petits-mots', '🍓', 'Un ou des ?', 'un seul ou plusieurs', unDes,
    'Un seul : <b>un</b> chat. Plusieurs : <b>des</b> chat<b>s</b>.<br>Quand il y en a plusieurs, on écrit souvent un <b>s</b> à la fin… mais on ne l\'entend pas !',
    '<div class="cp-examples"><span>🐱<b>un chat</b></span><span>🐱🐱🐱<b>des chats</b></span></div>'),

  L('phrase-image', 'phrases', '🖼️', 'La bonne image', 'lire une phrase', bonneImage,
    'Maintenant, tu lis des <b>phrases</b> ! Une phrase commence par une <b>majuscule</b> et finit par un <b>point</b>.<br>Lis-la jusqu\'au bout, puis touche la bonne image.',
    `<div class="cp-examples"><span>${scene({ w: ANIMAUX[0], a: ACTIONS[0] })}<b>${phrase({ w: ANIMAUX[0], a: ACTIONS[0] })}</b></span></div>`),
  L('image-phrase', 'phrases', '💬', 'La bonne phrase', 'une image, quatre phrases', bonnePhrase,
    'Regarde bien l\'image : <b>qui</b> est là ? <b>Que fait-il</b> ? Puis trouve la phrase qui raconte l\'image.'),
  L('vrai-faux', 'phrases', '👍', 'Vrai ou faux ?', 'la phrase et l\'image', vraiFaux,
    'Lis la phrase et regarde l\'image. Si elles racontent la même chose, c\'est <b>vrai</b>. Sinon, c\'est <b>faux</b> !'),
  L('mot-manquant', 'phrases', '🔎', 'Le mot qui manque', 'compléter la phrase', motManquant,
    'Oh, un mot s\'est envolé ! Regarde l\'image, lis la phrase, et trouve le <b>mot qui manque</b>.'),
  L('histoires', 'phrases', '📚', 'Petites histoires', 'lire et comprendre', histoire,
    'Lis la <b>petite histoire</b> tout doucement. Ensuite, réponds à la question. Tu peux relire l\'histoire autant que tu veux !'),
];
