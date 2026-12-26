// La Ruche des Phrases (grammaire et orthographe CE2) : la phrase, la nature des mots, le sujet et le verbe,
// puis les chapitres d'orthographe.js : les accords, les mots qui se ressemblent, écrire sans faute.
// D'après le programme de français du cycle 2 (2024), attendus du CE2. Les questions passent par le moteur du CP (cp/game.js).
import { pick, shuffle } from '../cp/pics.js';
import { form } from './verbes.js';
import * as O from './orthographe.js';
import { BLANK, Q, cap, choix, html, melange, word } from './orthographe.js';

export const CHAPTERS = [
  { id: 'phrase', emoji: '💬', title: 'La phrase', subtitle: 'L\'ordre des mots et les points' },
  { id: 'nature', emoji: '🧺', title: 'La nature des mots', subtitle: 'Nom, déterminant, adjectif, adverbe' },
  { id: 'accord', emoji: '🐝', title: 'Le sujet et le verbe', subtitle: 'Qui fait l\'action ?' },
  { id: 'accords', emoji: '🎀', title: 'Les accords', subtitle: 'Féminin et pluriel' },
  { id: 'homophones', emoji: '🦉', title: 'Les mots qui se ressemblent', subtitle: 'a ou à, et ou est…' },
  { id: 'ecrire', emoji: '✏️', title: 'Écrire sans faute', subtitle: 'Les sons et les petits mots' },
];

// ---------- La phrase ----------

// Un seul ordre possible, une fois posés le premier mot (majuscule) et le dernier (point)
export const ORDRE = [
  'Ma petite sœur dort encore dans son lit.', 'Nous allons à la piscine avec Tom.', 'Est-ce que tu veux jouer avec moi\u00a0?',
  'Le chien noir court derrière la balle.', 'Je ne trouve pas mon cahier bleu.', 'Les enfants ramassent des feuilles dans la cour.',
  'Ferme la porte avant de sortir.', 'Où as-tu rangé tes chaussures\u00a0?', 'On ne court pas dans le couloir.',
  'Quelle belle robe tu portes aujourd\'hui\u00a0!', 'Mahana partage son bambou avec ses amis.', 'Il neige depuis hier sur la montagne.',
  'Le facteur apporte une lettre à ma grand-mère.', 'Pourquoi ris-tu si fort ce matin\u00a0?', 'Le soleil se couche derrière les arbres.',
  'Demain, nous visiterons un grand château.',
];

// data-s : sans elle, deux phrases de même longueur passeraient pour la même question (makeRound)
export const ranger = (jeu) => () => {
  const s = pick(jeu), order = s.split(' ');
  return Q({
    goal: 'Range les mots pour faire la phrase.',
    stage: `<div class="cp-cases cp-cases--mots" aria-live="polite" data-s="${jeu.indexOf(s)}">${order.map(() => '<b></b>').join('')}</div>`,
    layout: 'tiles', order,
    options: shuffle(order).map((k) => ({ key: k, html: word(k) })),
    answer: s,
    good: `<b>${s}</b>`,
    hint: (k, i) => (i ? `Relis le début : « <b>${order.slice(0, i).join(' ')}</b>… » Quel mot vient après ?` : 'Le premier mot a une <b>majuscule</b>.'),
  });
};

export const PHRASES = {
  '.': ['Le train part à huit heures', 'Mon chat dort sur le canapé', 'Ce soir, nous mangeons de la soupe', 'Papa écrit une carte à mamie', 'En hiver, les marmottes dorment', 'Léa range ses livres', 'Tom ne prend pas le bus', 'La forêt est loin du village'],
  '?': ['Où est mon cartable', 'Est-ce que tu as faim', 'Comment s\'appelle ton chien', 'Pourquoi le ciel est-il bleu', 'Quand pars-tu en vacances', 'As-tu bien dormi', 'Combien de billes as-tu', 'À quelle heure finit le film'],
  '!': ['Quelle belle surprise', 'Comme tu as grandi', 'Que cette tarte est bonne', 'Quel énorme gâteau', 'Comme il fait froid', 'Quelle chance nous avons', 'Bravo, tu as gagné', 'Au secours'],
};
const POINT = {
  '.': ['point', 'Cette phrase <b>raconte</b> quelque chose, tout simplement.'],
  '?': ['point d\'interrogation', 'Cette phrase <b>pose une question</b> : on attend une réponse.'],
  '!': ['point d\'exclamation', 'Cette phrase montre une <b>émotion forte</b> : la joie, la surprise, la peur…'],
};
export const finir = (s, p) => s + (p === '.' ? '.' : `\u00a0${p}`);

export function quelPoint() {
  const p = pick(Object.keys(PHRASES)), s = pick(PHRASES[p]);
  return Q({
    goal: 'Quel point va à la fin ?',
    stage: html(`${s}\u00a0${BLANK}`),
    layout: 'three',
    options: Object.keys(PHRASES).map((k) => ({ key: k, html: `<span class="cp-num" role="img" aria-label="${POINT[k][0]}">${k}</span>`, correct: k === p })),
    answer: p, fill: p,
    good: `<b>${finir(s, p)}</b><br>C'est un ${POINT[p][0]}.`,
    hint: () => POINT[p][1],
  });
}

const ORDRES = ['Ferme la porte.', 'Range tes jouets.', 'Mangez vos légumes\u00a0!', 'Ne cours pas dans l\'escalier.', 'Écoute la consigne.', 'Prenez vos cahiers.', 'Attends-moi\u00a0!', 'Donne la main à ton frère.'];
const TYPES = {
  déclarative: ['raconter', 'Elle <b>raconte</b> quelque chose. On n\'attend pas de réponse.'],
  interrogative: ['poser une question', 'Regarde le point à la fin : on attend une <b>réponse</b>.'],
  impérative: ['donner un ordre', 'On demande à quelqu\'un de <b>faire</b> quelque chose. Et on ne voit pas de sujet, comme « tu » ou « vous » !'],
};

export function quelType() {
  const t = pick(Object.keys(TYPES));
  const s = t === 'impérative' ? pick(ORDRES) : t === 'déclarative' ? finir(pick(PHRASES['.']), '.') : finir(pick(PHRASES['?']), '?');
  return Q({
    goal: 'À quoi sert cette phrase ?',
    stage: html(s),
    layout: 'words',
    options: Object.keys(TYPES).map((k) => ({ key: k, html: `${word(cap(TYPES[k][0]))}<small class="ce2-type">phrase ${k}</small>`, correct: k === t })),
    answer: t,
    good: `Cette phrase sert à ${TYPES[t][0]}. C'est une phrase <b>${t}</b>.`,
    hint: () => TYPES[t][1],
  });
}

// [sujet, verbe, suite] : jamais « un, une, des » après le verbe (« pas de »)
const AFFIRMER = [
  ['Léa', 'aime', 'la soupe'], ['Nous', 'partons', 'demain'], ['Le chien', 'dort', 'dans le salon'], ['', 'ferme', 'la porte'], ['', 'ouvre', 'la fenêtre'],
  ['Tu', 'connais', 'cette chanson'], ['Mon frère', 'a', 'mangé sa soupe'], ['Il', 'est', 'en retard'], ['', 'touchez', 'ce bouton'],
  ['Les oiseaux', 'volent', 'très haut'], ['', 'marche', 'dans les flaques'], ['Elle', 'habite', 'à Paris'], ['Vous', 'écoutez', 'la consigne'],
];

export function negation() {
  const [s, v, c] = pick(AFFIRMER);
  const dire = (...mots) => `${cap(mots.filter(Boolean).join(' '))}.`;
  const ne = /^[aeiouéèêh]/.test(v) ? `n'${v}` : `ne ${v}`;
  const ok = dire(s, ne, 'pas', c), sansNe = dire(s, v, 'pas', c), sansPas = dire(s, ne, c);
  return Q({
    goal: 'Dis le contraire avec <b>ne… pas</b>.',
    stage: html(dire(s, v, c)),
    layout: 'words',
    options: choix(ok, [sansNe, sansPas, dire(s, 'ne pas', v, c)]),
    answer: ok,
    good: `<b>${ok}</b>`,
    hint: (k) => (k === sansNe || k === sansPas ? 'Quand on écrit, il faut <b>deux</b> petits mots : <b>ne</b> (ou n\') et <b>pas</b>.'
      : `<b>ne</b> va avant « ${v} », et <b>pas</b> va après.`),
  });
}

// [qui parle, le verbe, ses paroles, l'ami dont il parle (un piège)]
export const PAROLES = [
  ['Poe', 'crie', 'Momo, descends de cet arbre\u00a0!', 'Momo'], ['Lani', 'demande', 'Koa, tu joues avec moi\u00a0?', 'Koa'], ['Bao', 'dit', 'Hina dort toute la journée.', 'Hina'],
  ['Nalu', 'crie', 'Vai, l\'eau est très bonne\u00a0!', 'Vai'], ['Mahana', 'demande', 'Bao, as-tu vu mon chapeau\u00a0?', 'Bao'], ['Hina', 'murmure', 'Hoku s\'est endormi sous les feuilles.', 'Hoku'],
  ['Koa', 'répond', 'Je viendrai demain avec Kai.', 'Kai'], ['Yuki', 'dit', 'Lulu mange encore des feuilles.', 'Lulu'], ['Vai', 'annonce', 'Ahi a appris à voler.', 'Ahi'],
  ['Momo', 'demande', 'Poe, veux-tu une banane\u00a0?', 'Poe'], ['Kai', 'répond', 'J\'ai nagé avec Nalu ce matin.', 'Nalu'], ['Hoku', 'crie', 'Attends-moi, Lani\u00a0!', 'Lani'],
  ['Lulu', 'chuchote', 'Yuki prépare une surprise.', 'Yuki'], ['Ahi', 'dit', 'J\'ai soufflé les bougies de Mahana.', 'Mahana'],
];
const DECORS = ['Le soleil se lève sur la forêt.', 'Les amis sont au bord de la rivière.', 'C\'est l\'heure du goûter.', 'Il commence à pleuvoir.', 'Tout le monde s\'assoit en rond.'];
const cite = (s) => `«\u00a0${s}\u00a0»`;

function paroles() {
  const [qui, dit, mots, ami] = pick(PAROLES), type = pick(['toucher', 'guillemets', 'qui']);
  const avant = Math.random() < 0.5, morceaux = avant ? [`${qui} ${dit}\u00a0:`, cite(mots)] : [cite(mots.replace(/\.$/, '')) + (/\.$/.test(mots) ? ',' : ''), `${dit} ${qui}.`];
  const good = `<b>${qui}</b> parle. Ses paroles sont entre <b>guillemets</b> : ${cite(mots)}`;
  if (type === 'toucher') {
    return Q({
      goal: `Touche les paroles de <b>${qui}</b>.`, touch: true, consigne: 'Touche une ligne du texte.', answer: 'paroles', good,
      stage: `<div class="ce2-paroles">${[pick(DECORS), ...morceaux].map((s) => `<button data-part="${s.includes('«') ? 'paroles' : s}">${s}</button>`).join('')}</div>`,
      hint: () => 'Les paroles commencent par <b>«</b> et finissent par <b>»</b>.',
    });
  }
  if (type === 'qui') {
    return Q({
      goal: 'Qui parle ?', stage: html(morceaux.join(' ')), layout: '', good,
      options: choix(qui, [ami, ...shuffle(PAROLES.map(([x]) => x).filter((x) => x !== qui && x !== ami)).slice(0, 2)]), answer: qui,
      hint: (k) => (k === ami ? `<b>${ami}</b> est dans les paroles : on lui parle, ou on parle de lui ou d'elle.` : `Cherche le nom à côté du verbe <b>${dit}</b>, en dehors des guillemets.`),
    });
  }
  const ok = `${qui} ${dit}\u00a0: ${cite(mots)}`, [m1, ...reste] = mots.split(' ');
  return Q({
    goal: 'Où vont les <b>guillemets</b> ?', stage: html(`${qui} ${dit}\u00a0: ${mots}`), layout: 'words', good,
    options: choix(ok, [`${cite(`${qui} ${dit}`)}\u00a0: ${mots}`, `${qui} ${dit}\u00a0: ${m1} ${cite(reste.join(' '))}`]), answer: ok,
    hint: () => `Que dit ${qui} ? On met <b>toutes</b> ses paroles entre guillemets, et rien d'autre.`,
  });
}

// ---------- La nature des mots ----------

export const NATURES = {
  d: ['déterminant', 'Le <b>déterminant</b> est un petit mot placé avant le nom : <b>le</b>, <b>une</b>, <b>mes</b>, <b>ce</b>…'],
  n: ['nom commun', 'Un <b>nom commun</b> désigne une personne, un animal ou une chose. On peut mettre <b>un</b>, <b>une</b> ou <b>des</b> devant.'],
  N: ['nom propre', 'Un <b>nom propre</b> est le nom d\'une personne ou d\'un lieu précis. Il a toujours une <b>majuscule</b>, même au milieu de la phrase.'],
  a: ['adjectif', 'L\'<b>adjectif</b> dit comment est quelqu\'un ou quelque chose : un <b>petit</b> chat, une robe <b>rouge</b>.'],
  v: ['verbe', 'Le <b>verbe</b> change quand on dit la phrase avec « hier » ou « demain ».'],
  p: ['pronom', 'Le <b>pronom</b> sujet, c\'est <b>je</b>, <b>tu</b>, <b>il</b>, <b>elle</b>, <b>nous</b>, <b>vous</b>, <b>ils</b> ou <b>elles</b>.'],
  r: ['adverbe', 'L\'<b>adverbe</b> ne change jamais. Il dit souvent <b>quand</b> ou <b>comment</b> : demain, vite, doucement…'],
};

// Chaque mot et sa nature (rien : un mot dont on ne parle pas encore), chaque groupe entre deux barres
export const BANQUE = [
  'Le/d petit/a chat/n | dort/v | dans son/d panier/n',
  'Mahana/N | mange/v | un/d grand/a bambou/n',
  'Le/d matin/n, | les/d poules/n | picorent/v | des/d graines/n',
  'Demain/r, | Léa/N | prépare/v | une/d tarte/n | pour sa/d mamie/n',
  'Les/d oiseaux/n | chantent/v | dans le/d jardin/n',
  'Elle/p | regarde/v | souvent/r | les/d étoiles/n',
  'Mon/d frère/n | court/v | vite/r',
  'Nous/p | visitons/v | Paris/N | avec ma/d classe/n',
  'La/d grosse/a voiture/n | roule/v | lentement/r',
  'Tu/p | ranges/v | toujours/r | ta/d chambre/n',
  'Un/d lapin/n blanc/a | saute/v | dans l\'herbe',
  'Tom/N | choisit/v | une/d écharpe/n rouge/a',
  'Hier/r, | les/d enfants/n | jouaient/v | dans la/d neige/n',
  'La/d vieille/a tortue/n | traverse/v | le/d chemin/n',
  'Ils/p | écoutent/v | une/d belle/a histoire/n',
  'Ce/d gentil/a chien/n | garde/v | la/d maison/n',
  'Zoé/N | parle/v | doucement/r | à sa/d poupée/n',
  'Le/d soir/n, | nous/p | fermons/v | les/d volets/n',
  'Mes/d cousins/n | habitent/v | à Marseille/N',
  'Aujourd\'hui/r, | je/p | porte/v | mon/d manteau/n vert/a',
  'Vous/p | dessinez/v | bien/r | les/d chevaux/n',
  'Cette/d jolie/a fleur/n | pousse/v | vite/r',
  'Les/d pirates/n | cherchent/v | un/d trésor/n | sur une/d plage/n déserte/a',
  'Parfois/r, | ma/d voisine/n | promène/v | son/d chien/n noir/a',
  'Le/d train/n | part/v | bientôt/r',
  'Nina/N | apprend/v | une/d longue/a poésie/n',
  'Le/d courageux/a chevalier/n | combat/v | un/d dragon/n',
  'Mes/d parents/n | visitent/v | un/d musée/n | à Lyon/N',
].map((s) => s.split(' | ').map((g) => g.split(' ').map((m) => {
  const [t, reste = ''] = m.split('/');
  return { t, c: reste[0], fin: reste.slice(1) }; // fin : la virgule
})));

// Un mot tel qu'on le montre tout seul : la majuscule du début de phrase disparaît, pas celle d'un nom propre
const seul = (m) => (m.c === 'N' ? m.t : m.t[0].toLowerCase() + m.t.slice(1));
const texte = (g) => g.map((m) => m.t + (m.fin || '')).join(' ');
const montrer = (s, ici, html_) => html(`${s.map((g) => g.map((m) => (m === ici ? html_ : m.t) + (m.fin || '')).join(' ')).join(' ')}.`);
const avec = (c, jeu = BANQUE) => jeu.filter((s) => s.flat().some((m) => m.c === c));
const mot = (s, c) => pick(s.flat().filter((m) => m.c === c));
const estNom = (c) => c === 'n' || c === 'N';
const autre = (c, d) => c && c !== d && !(estNom(c) && estNom(d)); // un nom propre est aussi un nom
const un = (c) => `un ${NATURES[c][0]}`;

export const trouver = (c, jeu) => () => {
  const s = pick(avec(c, jeu)), ok = mot(s, c);
  const wrong = new Map(shuffle(s.flat().filter((m) => autre(m.c, c))).map((m) => [seul(m), m.c]));
  return Q({
    goal: `Quel mot est <b>${un(c)}</b> ?`,
    stage: montrer(s),
    layout: '',
    options: choix(seul(ok), [...wrong.keys()].slice(0, 3)),
    answer: seul(ok),
    good: `<b>${seul(ok)}</b> est ${un(c)}.`,
    hint: (k) => `« ${k} » est ${un(wrong.get(k))}. ${NATURES[c][1]}`,
  });
};

// cs : les natures déjà apprises
export const completer = (c, jeu, cs = Object.keys(NATURES)) => () => {
  const s = pick(avec(c, jeu).filter((x) => x[0][0].c !== c)), ici = mot(s, c), ok = ici.t;
  const wrong = shuffle(cs.filter((x) => autre(x, c) && x !== 'N')).slice(0, 3).map((x) => [seul(mot(pick(avec(x)), x)), x]);
  return Q({
    goal: `Complète avec <b>${un(c)}</b>.`,
    stage: montrer(s, ici, BLANK),
    layout: '',
    options: choix(ok, wrong.map(([k]) => k)),
    answer: ok, fill: ok,
    good: `<b>${s.map(texte).join(' ')}.</b><br>${cap(ok)} est ${un(c)}.`,
    hint: (k) => `« ${k} » est ${un(wrong.find(([x]) => x === k)[1])}. ${NATURES[c][1]}`,
  });
};

export function communOuPropre(jeu) {
  const c = pick(['n', 'N']), s = pick(avec(c, jeu)), ici = mot(s, c);
  return Q({
    goal: 'Nom commun ou nom propre ?',
    stage: montrer(s, ici, `<u>${ici.t}</u>`),
    layout: 'two',
    options: ['n', 'N'].map((k) => ({ key: k, html: word(cap(NATURES[k][0])), correct: k === c })),
    answer: c,
    good: `<b>${seul(ici)}</b> est ${un(c)}.`,
    hint: () => NATURES[c][1],
  });
}

const DETS = { m: ['le', 'un', 'ce', 'mon'], f: ['la', 'une', 'cette', 'ma'], p: ['les', 'des', 'ces', 'mes'] };
const NOMS = [
  ['chat', 'chats', 'm'], ['tortue', 'tortues', 'f'], ['cartable', 'cartables', 'm'], ['pomme', 'pommes', 'f'], ['crayon', 'crayons', 'm'],
  ['chaise', 'chaises', 'f'], ['lapin', 'lapins', 'm'], ['fleur', 'fleurs', 'f'], ['gâteau', 'gâteaux', 'm'], ['voiture', 'voitures', 'f'],
];

export function bonDeterminant() {
  const [sing, plur, genre] = pick(NOMS), g = Math.random() < 0.4 ? 'p' : genre, nom = g === 'p' ? plur : sing;
  const ok = pick(DETS[g]), [x, y] = Object.keys(DETS).filter((k) => k !== g);
  return Q({
    goal: 'Quel déterminant va avec ce nom ?',
    stage: html(`${BLANK} ${nom}`),
    layout: '',
    options: choix(ok, shuffle([pick(DETS[x]), ...shuffle(DETS[y]).slice(0, 2)])),
    answer: ok, fill: ok,
    good: `<b>${ok} ${nom}</b>`,
    hint: () => (g === 'p' ? `Regarde la fin du nom : <b>${plur}</b>. Il y en a <b>plusieurs</b> !`
      : `Il n'y a qu'${g === 'm' ? 'un seul' : 'une seule'} ${nom}, et on dit <b>${g === 'm' ? 'un' : 'une'}</b> ${nom}.`),
  });
}

// [début de la phrase, adjectif, son féminin, adverbe, les autres mots de la famille]
const EN_MENT = [
  ['Un escargot lent avance', 'lent', 'lente', 'lentement', ['lente', 'lents', 'lenteur']],
  ['Un papa doux parle', 'doux', 'douce', 'doucement', ['doux', 'douce', 'douceur']],
  ['Un cheval calme attend', 'calme', 'calme', 'calmement', ['calme', 'calmes', 'calmer']],
  ['Un train rapide roule', 'rapide', 'rapide', 'rapidement', ['rapide', 'rapides', 'rapidité']],
  ['Un enfant joyeux chante', 'joyeux', 'joyeuse', 'joyeusement', ['joyeux', 'joyeuse', 'joie']],
  ['Un clown triste répond', 'triste', 'triste', 'tristement', ['triste', 'tristes', 'tristesse']],
  ['Un jeu facile se comprend', 'facile', 'facile', 'facilement', ['facile', 'faciles', 'facilité']],
  ['Un chevalier courageux combat', 'courageux', 'courageuse', 'courageusement', ['courageux', 'courageuse', 'courage']],
];

function enMent() {
  const [debut, adj, fem, ok, wrong] = pick(EN_MENT);
  return Q({
    goal: `Trouve l'<b>adverbe</b> qui vient de « ${adj} ».`,
    stage: html(`${debut.replace(adj, `<u>${adj}</u>`)} ${BLANK}.`),
    layout: '',
    options: choix(ok, wrong),
    answer: ok, fill: ok,
    good: `<b>${debut} ${ok}.</b><br>${fem} + ment = <b>${ok}</b>`,
    hint: () => `Pour fabriquer l'adverbe, on prend l'adjectif au féminin, <b>${fem}</b>, et on ajoute <b>-ment</b>.`,
  });
}

export function nature(jeu, cs = Object.keys(NATURES)) {
  const c = pick(cs), s = pick(avec(c, jeu)), ici = mot(s, c);
  const choices = [c, ...shuffle(cs.filter((k) => k !== c)).slice(0, 3)];
  return Q({
    goal: 'Quelle est la <b>nature</b> du mot souligné ?',
    stage: montrer(s, ici, `<u>${ici.t}</u>`),
    layout: '',
    options: shuffle(choices).map((k) => ({ key: k, html: word(NATURES[k][0]), correct: k === c })),
    answer: c,
    good: `<b>${seul(ici)}</b> est ${un(c)}.`,
    hint: (k) => NATURES[k][1],
  });
}

// ---------- Le sujet et le verbe ----------

const rangVerbe = (s) => s.findIndex((g) => g[0].c === 'v'); // le sujet est toujours juste avant
const groupe = (g) => [seul(g[0]), ...g.slice(1).map((m) => m.t)].join(' ');

export function trouverSujet() {
  const s = pick(BANQUE), v = rangVerbe(s), ok = groupe(s[v - 1]), verbe = s[v][0].t;
  return Q({
    goal: `Quel est le <b>sujet</b> du verbe « ${verbe} » ?`,
    stage: montrer(s),
    layout: 'words',
    options: choix(ok, shuffle(s.filter((_, i) => i !== v - 1).map(groupe)).slice(0, 3)),
    answer: ok,
    good: `Le sujet du verbe <b>${verbe}</b>, c'est <b>${ok}</b>.`,
    hint: (k) => (k === verbe ? `« ${k} », c'est le verbe. Cherche <b>qui</b> fait l'action.`
      : `Cherche <b>qui</b> fait l'action du verbe <b>${verbe}</b>.${v > 1 ? ' Le sujet n\'est pas toujours au début de la phrase !' : ''}`),
  });
}

const FONCTIONS = {
  sujet: 'Est-ce que ce groupe fait l\'action ?',
  verbe: 'Dis la phrase avec « hier » ou « demain ». Est-ce que ce mot change ?',
  complément: 'Est-ce que ce groupe fait l\'action, ou est-ce qu\'il ajoute une information : quoi, où, quand ?',
};

export function fonction() {
  const f = pick(Object.keys(FONCTIONS));
  const role = (s, i) => (i === rangVerbe(s) ? 'verbe' : i === rangVerbe(s) - 1 ? 'sujet' : 'complément');
  // un adverbe seul, c'est déjà une nature : on ne demande pas en plus sa fonction
  const [s, i] = pick(BANQUE.flatMap((x) => x.map((g, j) => [x, j])).filter(([x, j]) => role(x, j) === f && x[j][0].c !== 'r'));
  return Q({
    goal: 'Sujet, verbe ou complément ?',
    stage: html(`${s.map((g, j) => (j === i ? texte(g).replace(/^[^,]+/, '<u>$&</u>') : texte(g))).join(' ')}.`),
    layout: 'words',
    options: Object.keys(FONCTIONS).map((k) => ({ key: k, html: word(cap(k)), correct: k === f })),
    answer: f,
    good: `<b>${groupe(s[i])}</b> : ${f === 'complément' ? 'c\'est un complément' : `c'est le ${f}`}.`,
    hint: () => FONCTIONS[f],
  });
}

// [un seul, plusieurs, pronom] : « les chiens de mon voisin », le mot juste avant le verbe est un piège
const SUJETS = [
  ['Le chat', 'Les chats', 'il'], ['La petite fille', 'Les petites filles', 'elle'], ['Mon frère', 'Mes frères', 'il'],
  ['Le chien de mes voisins', 'Les chiens de mon voisin', 'il'], ['Léa', 'Léa et Zoé', 'elle'], ['Tom', 'Tom et Léa', 'il'],
  ['Cette souris', 'Ces souris', 'elle'], ['Ton amie', 'Tes amies', 'elle'],
];
// pas de verbe en -nt au singulier, comme « vient » : l'indice serait faux
const ACTIONS = [
  ['jouer', 'dans le jardin'], ['regarder', 'la lune'], ['sauter', 'dans les flaques'], ['écouter', 'de la musique'], ['faire', 'beaucoup de bruit'], ['partir', 'très tôt'],
  ['voir', 'un écureuil'], ['prendre', 'un gâteau'], ['être', 'sous le grand arbre'], ['avoir', 'très faim'], ['vouloir', 'une glace'], ['aller', 'dans la forêt'],
];

export const accorder = (actions) => () => {
  const [sing, plur, il] = pick(SUJETS), [inf, suite] = pick(actions), n = pick([2, 5]);
  const sujet = n === 2 ? sing : plur, ok = form(inf, 'present', n), pronom = n === 2 ? il : `${il}s`;
  return Q({
    goal: `Accorde le verbe <b>${inf}</b> avec son sujet.`,
    stage: html(`${sujet} ${BLANK} ${suite}.`),
    layout: '',
    options: choix(ok, [7 - n, 1, 3].map((m) => form(inf, 'present', m))),
    answer: ok, fill: ok,
    good: `<b>${sujet} ${ok} ${suite}.</b>`,
    hint: () => `Le sujet, c'est <b>${sujet}</b>. On peut dire <b>${pronom}</b>. ${n === 5 ? 'Avec ils ou elles, le verbe finit par <b>-nt</b>.' : 'Avec il ou elle, il n\'y a pas de <b>-nt</b> à la fin du verbe.'}`,
  });
};

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({ id: `ce2-gr-${id}`, chapter, emoji, title, subtitle, make, intro, example });

const fiche = (...lignes) => `<div class="ce2-fiche">${lignes.map(([x, y]) => `<span>${x} : ${y}</span>`).join('')}</div>`;
// La leçon d'une paire : l'astuce et un exemple pour chaque mot
const lecon = (paire) => {
  const mots = Object.entries(O.PAIRES[paire]);
  return [mots.map(([m, [astuce]]) => `<b>${m}</b> : ${astuce}`).join('<br>'), html(mots.map(([m, [, , [s]]]) => s.replace('_', `<u>${m}</u>`)).join('<br>'))];
};

export const LEVELS = [
  L('ordre', 'phrase', '🧩', 'La phrase en désordre', 'remettre les mots à leur place', ranger(ORDRE),
    'Une phrase a un <b>sens</b>. Elle commence par une <b>majuscule</b> et finit par un <b>point</b>.<br>Touche les mots dans l\'ordre !'),
  L('point', 'phrase', '❓', 'Quel point à la fin\u00a0?', '. ou ? ou !', quelPoint,
    'Le <b>point</b> finit une phrase qui raconte. Le <b>point d\'interrogation</b> finit une question. Le <b>point d\'exclamation</b> montre la joie, la surprise ou la peur.',
    html('Il pleut.<br>Est-ce qu\'il pleut\u00a0?<br>Quelle pluie\u00a0!')),
  L('type', 'phrase', '💬', 'À quoi sert la phrase\u00a0?', 'raconter, demander, donner un ordre', quelType,
    'Une phrase peut servir à <b>raconter</b>, à <b>poser une question</b> ou à <b>donner un ordre</b>. Chaque sorte a son nom !',
    html('Tu fermes la porte.<br>Fermes-tu la porte\u00a0?<br>Ferme la porte.')),
  L('negation', 'phrase', '✋', 'Ne… pas', 'dire le contraire', negation,
    'Pour dire le contraire, on entoure le verbe avec deux petits mots : <b>ne</b> avant, <b>pas</b> après. Devant une voyelle, <b>ne</b> devient <b>n\'</b>.',
    html('Léa <b>ne</b> chante <b>pas</b>.<br>Tom <b>n\'</b>écoute <b>pas</b>.')),
  L('paroles', 'phrase', '🗨️', 'Les paroles', 'les guillemets « »', paroles,
    'Quand quelqu\'un parle dans un texte, on écrit ses paroles entre <b>guillemets</b> : <b>«</b> pour ouvrir, <b>»</b> pour fermer.',
    html(`Lani dit : <b>${cite('J\'ai faim.')}</b><br><b>${cite('Moi aussi\u00a0!')}</b> répond Koa.`)),

  L('nom', 'nature', '🏰', 'Le nom', 'commun ou propre ?', melange(trouver('n'), communOuPropre),
    `Un <b>nom</b> désigne une personne, un animal, une chose ou un lieu.<br>${NATURES.N[1]}`,
    fiche(['<b>nom commun</b>', 'un panda'], ['<b>nom propre</b>', 'Mahana'])),
  L('determinant', 'nature', '👆', 'Le déterminant', 'le petit mot avant le nom', melange(trouver('d'), bonDeterminant),
    `${NATURES.d[1]}<br>Il montre si le nom est masculin ou féminin, et s'il y en a un ou plusieurs.`,
    html('<u>le</u> chat, <u>ma</u> pomme<br><u>ces</u> petits lapins')),
  L('adjectif', 'nature', '🎨', 'L\'adjectif', 'grand, rouge, gentil…', melange(trouver('a'), completer('a')),
    `${NATURES.a[1]}<br>On peut l'enlever, et la phrase reste correcte.`,
    html('un <u>grand</u> bambou <u>vert</u>')),
  L('adverbe', 'nature', '⏳', 'L\'adverbe', 'vite, demain, doucement…', melange(trouver('r'), completer('r'), enMent),
    `${NATURES.r[1]}<br>Beaucoup d'adverbes finissent par <b>-ment</b>.`,
    html('Je cours <u>vite</u>.<br>Nous courons <u>vite</u>.')),
  L('tri', 'nature', '🧺', 'Le grand tri', 'quelle est sa nature ?', () => nature(),
    'La <b>nature</b> d\'un mot, c\'est sa famille : nom, déterminant, adjectif, verbe, pronom ou adverbe. À toi de trier !',
    fiche(...[['d', 'le, une, mes'], ['n', 'chat, école'], ['N', 'Léa, Paris'], ['a', 'petit, rouge'], ['v', 'dort, jouons'], ['p', 'je, elle, nous'], ['r', 'vite, demain']].map(([c, m]) => [`<b>${NATURES[c][0]}</b>`, m]))),

  L('sujet', 'accord', '👤', 'Trouver le sujet', 'qui fait l\'action ?', trouverSujet,
    'Le <b>sujet</b> fait l\'action du verbe. C\'est parfois un seul mot, parfois tout un groupe. Attention, il n\'est pas toujours au début de la phrase !',
    html('Le matin, <u>le petit chat</u> dort.')),
  L('fonction', 'accord', '🔎', 'Sujet, verbe, complément', 'le rôle de chaque groupe', fonction,
    'Dans la phrase, chaque groupe a un rôle. Le <b>sujet</b> fait l\'action, le <b>verbe</b> dit l\'action, et le <b>complément</b> ajoute une information.',
    fiche(['<b>sujet</b>', 'Le chat'], ['<b>verbe</b>', 'mange'], ['<b>complément</b>', 'une souris'])),
  L('accord', 'accord', '👯', 'Accorder le verbe', 'le chat joue, les chats jouent', accorder(ACTIONS),
    'Le verbe s\'accorde avec son <b>sujet</b>. S\'il y en a <b>plusieurs</b>, le verbe finit par <b>-nt</b>, même si on ne l\'entend pas toujours !',
    html('Le chat jou<u>e</u>.<br>Les chats jou<u>ent</u>.')),

  L('feminin-nom', 'accords', '🦁', 'Le féminin des noms', 'un lion, une lionne', O.femininNom,
    'Pour mettre un nom au féminin, on ajoute souvent un <b>e</b>. Parfois, toute la fin du mot change !',
    fiche(['ami', 'ami<b>e</b>'], ['fermier', 'ferm<b>ière</b>'], ['nageur', 'nag<b>euse</b>'], ['lecteur', 'lec<b>trice</b>'])),
  L('feminin-adjectif', 'accords', '👗', 'Le féminin des adjectifs', 'joyeux, joyeuse', O.femininAdjectif,
    'L\'adjectif prend un <b>e</b> au féminin. Parfois, la dernière lettre change aussi. Écoute bien la fin du mot dans ta tête !',
    fiche(['grand', 'grand<b>e</b>'], ['joyeux', 'joyeu<b>se</b>'], ['sportif', 'sporti<b>ve</b>'], ['gros', 'gros<b>se</b>'])),
  L('pluriel', 'accords', '🎁', 'Le pluriel en -s et en -x', 'des chats, des cadeaux', O.pluriel,
    'Au pluriel, on ajoute un <b>s</b>, qu\'on n\'entend pas. Les noms en <b>-eau</b> et en <b>-eu</b> prennent un <b>x</b>. Ceux qui finissent par s, x ou z ne changent pas.',
    fiche(['un chat', 'des chat<b>s</b>'], ['un cadeau', 'des cadeau<b>x</b>'], ['un nez', 'des nez'])),
  L('pluriel-al', 'accords', '🐴', 'Un cheval, des chevaux', 'les noms en -al', O.plurielAl,
    'Les noms en <b>-al</b> font <b>-aux</b> au pluriel. Quelques-uns prennent juste un <b>s</b> : des bals, des carnavals, des festivals, des récitals.',
    fiche(['un anim<b>al</b>', 'des anim<b>aux</b>'], ['un bal', 'des bal<b>s</b>'])),
  L('groupe', 'accords', '🚂', 'Accorder tout le groupe', 'les petites fleurs jaunes', O.accorderGroupe(O.GROUPES),
    'Le déterminant, le nom et les adjectifs se tiennent comme les wagons d\'un train. Si le nom est au <b>pluriel</b>, tout le groupe est au pluriel !',
    html('un petit chat noir<br>deux petit<u>s</u> chat<u>s</u> noir<u>s</u>')),

  L('a', 'homophones', '🚲', 'a ou à', 'Léa a un vélo', O.homophone('a'), ...lecon('a')),
  L('est', 'homophones', '☀️', 'et ou est', 'le ciel est bleu', O.homophone('est'), ...lecon('est')),
  L('son', 'homophones', '🎵', 'son ou sont', 'ils sont amis', O.homophone('son'), ...lecon('son')),
  L('on', 'homophones', '👥', 'on ou ont', 'on joue, ils ont joué', O.homophone('on'), ...lecon('on')),
  L('ou', 'homophones', '🧭', 'ou ou où', 'avec ou sans accent', O.homophone('ou'), ...lecon('ou')),
  L('homophones', 'homophones', '🎲', 'Tout mélangé', 'choisir la bonne astuce', melange(...Object.keys(O.PAIRES).map(O.homophone)),
    'Essaie de <b>remplacer</b> le mot. Si la phrase garde son sens, tu as trouvé !',
    fiche(['a', 'avait'], ['est', 'était'], ['et', 'et puis'], ['son', 'mon'], ['sont', 'étaient'], ['on', 'il'], ['ont', 'avaient'], ['ou', 'ou bien'])),

  L('son-s', 'ecrire', '🐍', 'Le son « s »', 's, ss, c ou ç', O.ecrireSon('s'),
    `${O.SONS.s[2].ss}<br>${O.SONS.s[2]['ç']}`,
    html('<u>s</u>apin, ta<u>ss</u>e<br><u>c</u>itron, gar<u>ç</u>on')),
  L('son-o', 'ecrire', '💧', 'Le son « o »', 'o, au ou eau', O.ecrireSon('o'),
    'Le son « o » s\'écrit <b>o</b>, <b>au</b> ou <b>eau</b>. On trouve souvent <b>eau</b> à la fin des noms, et jamais au début, sauf dans le mot « eau » !',
    html('m<u>o</u>to, d<u>au</u>phin,<br>bat<u>eau</u>')),
  L('son-an', 'ecrire', '🐘', 'Le son « an »', 'an, en, am ou em', O.ecrireSon('an'),
    'Le son « an » s\'écrit <b>an</b> ou <b>en</b>. Mais devant <b>m</b>, <b>b</b> et <b>p</b>, le n devient un <b>m</b> !',
    html('p<u>an</u>talon, d<u>en</u>t<br>ch<u>am</u>bre, t<u>em</u>pête')),
  L('invariables', 'ecrire', '💎', 'Les mots invariables', 'toujours, avec, dans…', O.invariable,
    'Ces petits mots sont partout, et ils s\'écrivent <b>toujours pareil</b>. Regarde bien leurs lettres muettes et leurs accents !',
    html('toujour<u>s</u>, beaucou<u>p</u>,<br>d<u>é</u>j<u>à</u>, tr<u>è</u>s')),
  L('melange', 'ecrire', '🏆', 'Le grand mélange', 'tout ce que tu sais écrire',
    melange(O.femininNom, O.femininAdjectif, O.pluriel, O.plurielAl, O.accorderGroupe(O.GROUPES), O.invariable, ...Object.keys(O.PAIRES).map(O.homophone), ...Object.keys(O.SONS).map(O.ecrireSon)),
    'Accords, petits mots, sons… Tout est mélangé ! Lis bien la consigne avant de répondre.'),
];
