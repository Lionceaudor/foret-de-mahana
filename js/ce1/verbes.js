// Le Verger des Verbes (CE1) : trouver le verbe et son infinitif, puis être, avoir et les verbes en -er
// au présent, à l'imparfait, au futur et au passé composé. D'après le programme de français du cycle 2 (2024).
// Reprend la conjugaison du Jardin des Verbes.
import { pick, shuffle } from '../cp/pics.js';
import { b } from '../ce2/cases.js';
import { BLANK, Q, choix, html, melange } from '../ce2/orthographe.js';
import { ER_LIST, EXTRA, INTRO, bonTemps, conjuguer, form, quelMoment, tables, trouverVerbe } from '../ce2/verbes.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'verbe', emoji: '🔎', title: 'Le verbe', subtitle: 'Le trouver, dire son infinitif' },
  { id: 'present', emoji: '🌱', title: 'Le présent', subtitle: 'Ce qui se passe maintenant' },
  { id: 'imparfait', emoji: '🍂', title: 'L\'imparfait', subtitle: 'Ce qui se passait avant' },
  { id: 'futur', emoji: '🌳', title: 'Le futur', subtitle: 'Ce qui se passera plus tard' },
  { id: 'passe', emoji: '🍎', title: 'Le passé composé', subtitle: 'Ce qui s\'est passé' },
  { id: 'bilan', emoji: '🏆', title: 'Tout le verger', subtitle: 'Choisir le bon temps' },
];

const VERBES = ['être', 'avoir', ...ER_LIST];
const muet = (make) => () => ({ ...make(), say: '' }); // au CE1, on lit tout seul

// ---------- L'infinitif, le radical et la terminaison ----------

// Des verbes en -er tout simples, qui commencent par une consonne
const REGULIERS = 'chanter jouer danser dessiner regarder sauter parler marcher tomber monter porter laver donner trouver garder cacher pousser coller compter plier planter montrer'.split(' ');
const SUJETS = ['je', 'tu', 'elle', 'nous', 'vous', 'ils'];
const FINS = { present: ['e', 'es', 'e', 'ons', 'ez', 'ent'], imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], futur: ['erai', 'eras', 'era', 'erons', 'erez', 'eront'] };
const conjugue = (temps = pick(Object.keys(FINS))) => { const inf = pick(REGULIERS), n = pick([0, 1, 2, 3, 4, 5]), rad = inf.slice(0, -2), fin = FINS[temps][n]; return { inf, n, rad, fin, temps, dit: `${SUJETS[n]} ${rad}${fin}` }; };

function infinitif() {
  const { inf, rad, fin, dit } = conjugue(), autre = pick(REGULIERS.filter((v) => v !== inf));
  return Q({
    goal: 'Quel est l\'<b>infinitif</b> de ce verbe ?', stage: html(dit), layout: '', options: choix(inf, [autre, `${rad}é`, `${rad}${fin}`]), answer: inf, good: `${dit} : c'est le verbe ${b(inf)}.`,
    hint: (k) => (k === autre ? `Ce n'est pas le même verbe. Le début du mot est <b>${rad}</b>.` : 'L\'infinitif, c\'est le nom du verbe dans le dictionnaire. Dis : « Il faut… » Il finit par <b>-er</b>.'),
  });
}

function terminaison() {
  const { inf, n, rad, fin } = conjugue(pick(['present', 'imparfait'])), long = rad.at(-1) + fin;
  return Q({
    goal: `Voici le verbe <b>${inf}</b>. Quelle est sa <b>terminaison</b> ?`, stage: html(`${SUJETS[n]} ${rad}${fin}`), layout: 'three', options: choix(fin, [rad, long]), answer: fin, good: `<b>${rad}</b> est le radical, et <b>${fin}</b> est la terminaison.`,
    hint: (k) => (k === rad ? 'Ça, c\'est le <b>radical</b> : le début, qui ne change pas. La terminaison, c\'est la <b>fin</b>.' : `Le radical, c'est <b>${rad}</b>, comme dans <b>${inf}</b>. Que reste-t-il après ?`),
  });
}

// Le sujet qui va avec le verbe : une seule personne possible parmi les réponses
const suites = { chanter: 'une chanson', jouer: 'au ballon', danser: 'dans le salon', dessiner: 'un dragon', regarder: 'les étoiles', sauter: 'dans les flaques', parler: 'avec Mahana' };
const PERSONNES = ['je', 'tu', 'il', 'nous', 'vous', 'elles'];
const quelSujet = (temps) => () => {
  const inf = pick(Object.keys(suites)), n = pick([0, 1, 2, 3, 4, 5]), f = (i) => form(inf, temps, i), ok = PERSONNES[n];
  return Q({
    goal: 'Quel <b>sujet</b> va avec ce verbe ?', stage: html(`${BLANK} ${f(n)} ${suites[inf]}.`), layout: '', options: choix(ok, shuffle(PERSONNES.filter((_, i) => f(i) !== f(n))).slice(0, 3)), answer: ok, fill: ok[0].toUpperCase() + ok.slice(1),
    good: b(`${ok[0].toUpperCase()}${ok.slice(1)} ${f(n)} ${suites[inf]}.`), hint: (k) => `Avec ${b(k)}, on écrit : ${k} ${b(f(PERSONNES.indexOf(k)))}. Regarde bien la fin du verbe.`,
  });
};

// ---------- Changer de temps ----------

const NOMS = [['Nora', 2], ['Tom', 2], ['les enfants', 5], ['nous', 3], ['tu', 1], ['vous', 4]];
const QUAND = { imparfait: 'Avant', futur: 'Demain', 'passe-compose': 'Hier' }, NOM = { imparfait: 'à l\'imparfait', futur: 'au futur', 'passe-compose': 'au passé composé' };
function changer() {
  const [petit, n] = pick(NOMS), inf = pick(Object.keys(suites)), t = pick(Object.keys(QUAND)), ok = form(inf, t, n);
  // Un seul temps du passé à la fois : « hier, elle parlait » serait juste aussi
  const faux = [form(inf, 'present', n), t === 'futur' ? form(inf, 'imparfait', n) : form(inf, 'futur', n), form(inf, t, n === 5 ? 2 : 5)];
  return Q({
    goal: `Mets la phrase ${b(NOM[t])}.`, stage: html(`Aujourd'hui, ${petit} ${form(inf, 'present', n)}.<br>${QUAND[t]}, ${petit} ${BLANK}.`), layout: '', options: choix(ok, faux), answer: ok, fill: ok, good: b(`${QUAND[t]}, ${petit} ${ok}.`),
    hint: (k) => (k === faux[2] ? `C'est le bon temps, mais pas la bonne fin. Le sujet, c'est ${b(petit)}.` : t === 'futur' ? '<b>Demain</b>, ce n\'est pas encore arrivé. Garde tout l\'infinitif, et ajoute la fin.' : t === 'imparfait' ? '<b>Avant</b>, c\'est le passé. Cherche une fin comme <b>-ais</b>, <b>-ait</b> ou <b>-aient</b>.' : '<b>Hier</b>, c\'est fini. Il faut deux mots : <b>avoir</b>, puis le verbe en <b>-é</b>.'),
  });
}

// ---------- Niveaux ----------

const L = niveaux('ce1-ve'), C = (t, v) => muet(conjuguer(t, v));
export const LEVELS = [
  L('trouver', 'verbe', '🔎', 'Trouver le verbe', 'le mot qui change', muet(trouverVerbe(VERBES)), 'Dis la phrase avec <b>hier</b>, puis avec <b>demain</b>. Le mot qui change, c\'est le <b>verbe</b>.', html('Léa <u>chante</u>.<br>Hier, Léa <u>chantait</u>.')),
  L('moment', 'verbe', '🕰️', 'Passé, présent, futur', 'quand se passe l\'action ?', muet(quelMoment(VERBES)), 'Hier, c\'est le <b>passé</b>. Maintenant, c\'est le <b>présent</b>. Demain, c\'est le <b>futur</b>.', html('Hier, je <u>chantais</u>.<br>Maintenant, je <u>chante</u>.<br>Demain, je <u>chanterai</u>.')),
  L('infinitif', 'verbe', '📖', 'L\'infinitif', 'ils plieront, c\'est plier', infinitif, 'L\'<b>infinitif</b>, c\'est le nom du verbe dans le dictionnaire. Pour le trouver, dis : « Il faut… <b>chanter</b> ».'),
  L('terminaison', 'verbe', '✂️', 'Radical et terminaison', 'le début et la fin du verbe', terminaison, 'Le <b>radical</b>, c\'est le début : il ne change pas. La <b>terminaison</b>, c\'est la fin : elle change avec le sujet.', html('nous <b>chant</b><u>ons</u><br>vous <b>chant</b><u>ez</u>')),

  L('present-etre', 'present', '⭐', 'Être', 'je suis, tu es, elle est…', C('present', ['être']), `${INTRO.present} Le verbe <b>être</b> change beaucoup : il faut l'apprendre par cœur.`, tables('present', ['être'])),
  L('present-avoir', 'present', '🎒', 'Avoir', 'j\'ai, tu as, elle a…', C('present', ['avoir']), 'Le verbe <b>avoir</b> aussi change beaucoup. Attention : <b>elle a</b>, sans accent !', tables('present', ['avoir'])),
  L('present-er', 'present', '🎵', 'Les verbes en -\u2060er', 'chanter, jouer, danser…', C('present', ER_LIST), EXTRA['present-er'], tables('present', ['chanter'])),
  L('present-sujet', 'present', '👥', 'Quel sujet ?', 'je, tu, il, nous, vous, elles', quelSujet('present'), 'Regarde la <b>fin</b> du verbe : elle dit qui fait l\'action. <b>-ons</b>, c\'est nous. <b>-ez</b>, c\'est vous.', tables('present', ['jouer'])),

  L('imparfait-etre', 'imparfait', '🏰', 'J\'étais, j\'avais', 'être et avoir', C('imparfait', ['être', 'avoir']), INTRO.imparfait, tables('imparfait', ['être', 'avoir'])),
  L('imparfait-er', 'imparfait', '🍂', 'Je chantais', 'les verbes en -\u2060er', C('imparfait', ER_LIST), EXTRA['imparfait-er'], tables('imparfait', ['chanter'])),

  L('futur-etre', 'futur', '🚀', 'Je serai, j\'aurai', 'être et avoir', C('futur', ['être', 'avoir']), INTRO.futur, tables('futur', ['être', 'avoir'])),
  L('futur-er', 'futur', '🌳', 'Je chanterai', 'les verbes en -\u2060er', C('futur', ER_LIST), EXTRA['futur-er'], tables('futur', ['chanter'])),

  L('passe-etre', 'passe', '🧺', 'J\'ai été, j\'ai eu', 'être et avoir', C('passe-compose', ['être', 'avoir']), INTRO['passe-compose'], tables('passe-compose', ['être', 'avoir'])),
  L('passe-er', 'passe', '🍎', 'J\'ai chanté', 'les verbes en -\u2060er', C('passe-compose', ER_LIST), EXTRA['passe-compose-er'], tables('passe-compose', ['chanter'])),

  L('bon-temps', 'bilan', '⏳', 'Le bon temps', 'hier, maintenant ou demain ?', muet(bonTemps(VERBES)), 'Le début de la phrase t\'aide : <b>hier</b>, <b>maintenant</b>, <b>demain</b>. Choisis le verbe qui va avec.'),
  L('changer', 'bilan', '🔁', 'Changer de temps', 'Nora parle, Nora parlera', changer, 'La même phrase peut parler d\'<b>avant</b> ou de <b>demain</b>. Seul le verbe change !', html('Aujourd\'hui, Nora <u>parle</u>.<br>Demain, Nora <u>parlera</u>.')),
  L('melange', 'bilan', '🏆', 'Tout le verger', 'tout mélangé', melange(...['present', 'imparfait', 'futur', 'passe-compose'].map((t) => C(t, VERBES)), infinitif, terminaison, quelSujet('futur'), changer), 'Quatre temps, être, avoir et les verbes en -er : tu connais tout. À toi de jouer !'),
];
