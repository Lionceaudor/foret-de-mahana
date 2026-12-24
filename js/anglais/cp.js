// L'Île aux Perroquets (anglais CP) : nombres de 1 à 10, couleurs, parties du corps.
// D'après le programme de langues vivantes du cycle 2. Tout se joue à l'oreille : l'enfant ne sait pas encore bien lire,
// le mot anglais n'est écrit qu'une fois la réponse trouvée. « ~ » devant un mot : dit par la voix anglaise (voice.js).
import { NUMBERS, COLOURS, THINGS, BODY } from './levels.js';
import { nextCharacter } from './body.js';
import { esc } from '../ui.js';
import { pick, shuffle, collection } from '../cp/pics.js';

export const CHAPTERS = [
  { id: 'numbers', emoji: '🔢', title: 'Numbers', subtitle: 'Les nombres de 1 à 10' },
  { id: 'colours', emoji: '🎨', title: 'Colours', subtitle: 'Les couleurs' },
  { id: 'body', emoji: '🧒', title: 'My body', subtitle: 'Les parties du corps' },
];

const picture = (w) => `<span class="opt-pic">${w.pic()}</span>`;
const thing = (w) => `<span class="pic-emoji">${pick(THINGS.filter(([, colour]) => colour === w.en))[0]}</span>`;

// Une question : entendre un mot, puis toucher la bonne image parmi n. pioche : les mots qui restent à entendre dans la manche
const listen = (words, n, goal, { show = () => picture, phrase = (en) => en } = {}) => (pioche = []) => {
  if (!pioche.length) pioche.push(...shuffle(words));
  const w = pioche.pop(), audio = `~${phrase(w.en)}`, word = (en) => `<b lang="en">${esc(en)}</b>`;
  const all = shuffle([w, ...shuffle(words.filter((x) => x !== w)).slice(0, n - 1)]);
  nextCharacter(); // les images du corps d'une question montrent toutes le même enfant
  const html = show();
  return {
    goal: `Écoute, et touche ${goal} 👂`, say: `Écoute, et touche ${goal}.${audio}`, audio, big: true, stage: '',
    variante: all.map((x) => x.en).sort().join(),
    answer: w.en, layout: 'pics', options: all.map((x) => ({ key: x.en, html: html(x), correct: x === w })),
    good: { html: word(phrase(w.en)), say: audio },
    hint: (key) => ({ html: `Ça, c'est ${word(key)}.<br>Écoute encore !`, say: `Ça, c'est| ~${key}. Écoute encore ! ${audio}` }),
  };
};

// Leçon : les images à toucher pour les entendre, sans le mot écrit
const lesson = (words) => () => (nextCharacter(), `<div class="vocab">${words.map((w) => `
  <button class="vocab__item" data-say="~${w.en}" data-lang="fr" aria-label="Écouter : ${w.fr || w.n}"><span class="vocab__pic">${w.pic()}</span><span class="vocab__say">🔊</span></button>`).join('')}</div>`);

const REPETE = 'Répète à voix haute, comme le perroquet !';

// Les 4 niveaux d'un chapitre : découvrir quelques mots, les écouter tous, le jeu propre au chapitre, memory des sons
const chapter = (id, { words, first = words, goal, subtitle, emoji, game }) => [
  { emoji: '👂', title: 'Je découvre', words: first, make: listen(first, 2, goal), intro: `Touche chaque image pour l'entendre en anglais. ${REPETE}` },
  { emoji: '🎧', title: "J'écoute", words, make: listen(words, 4, goal), intro: `Écoute bien chaque mot avant de jouer. ${REPETE}` },
  { words, ...game },
  { emoji, title: 'Memory des sons', words, game: 'memory', intro: "Une carte parle, l'autre montre une image. Retrouve celles qui vont ensemble !" },
].map((l, i) => ({ subtitle, ...l, id: `cp-en-${id}-${i + 1}`, chapter: id, vocab: lesson(l.words) }));

export const LEVELS = [
  ...chapter('numbers', { words: NUMBERS.slice(0, 10), goal: 'le bon nombre', subtitle: 'les nombres de 1 à 10', emoji: '🦜', game: {
    emoji: '🥥', title: 'How many?', sayTitle: '~How many?',
    make: listen(NUMBERS.slice(0, 10), 4, 'le bon groupe', { show: () => { const e = pick(['🥥', '🍍', '🦀', '🐚', '🐠', '🌺']); return (w) => collection(w.n, e); } }),
    intro: "<b lang='en'>How many?</b> veut dire : combien ? Écoute le nombre, puis compte pour trouver le bon groupe.", sayIntro: '~How many? Cela veut dire : combien ? Écoute le nombre, puis compte pour trouver le bon groupe.' } }),
  ...chapter('colours', { words: COLOURS, first: COLOURS.slice(0, 6), goal: 'la bonne couleur', subtitle: 'les couleurs', emoji: '🦜', game: {
    emoji: '🍎', title: 'What colour?', sayTitle: '~What colour is it?',
    make: listen(COLOURS, 4, "l'image de la bonne couleur", { show: () => thing, phrase: (en) => `It's ${en}!` }),
    intro: "<b lang='en'>It's red!</b> veut dire : c'est rouge ! Écoute la couleur, puis trouve l'image qui a cette couleur.", sayIntro: "~It's red! Cela veut dire : c'est rouge ! Écoute la couleur, puis trouve l'image qui a cette couleur." } }),
  ...chapter('body', { words: BODY, first: BODY.filter((w) => ['head', 'arm', 'hand', 'leg', 'foot'].includes(w.en)), goal: 'la bonne image', subtitle: 'les parties du corps', emoji: '🦜', game: {
    emoji: '👆', title: 'Show me!', sayTitle: '~Show me!', words: BODY.filter((w) => w.en !== 'back'), game: 'point', // le dos ne se voit pas de face
    intro: "<b lang='en'>Show me!</b> veut dire : montre-moi ! Écoute bien le dernier mot, puis touche-le sur l'enfant.", sayIntro: "~Show me! Cela veut dire : montre-moi ! Écoute bien le dernier mot, puis touche-le sur l'enfant." } }),
];
