// Le Bus Rouge (anglais CE2) : se présenter, la famille, l'école, les jours et la météo, dire ce qu'on aime.
// D'après le programme de langues vivantes du cycle 2. Un passager parle en anglais (dit : lu par la voix anglaise, js/cp/game.js) ;
// ce qu'il dit ne s'écrit qu'une fois la réponse trouvée, sauf quand il faut le lire pour répondre.
import { esc } from '../ui.js';
import { pick, rand, shuffle } from '../cp/pics.js';
import { AMIS, amiOf, amiSVG } from '../amis.js';
import { b, kase, question } from '../ce2/cases.js';

export const CHAPTERS = [
  { id: 'hello', emoji: '👋', title: 'Hello!', subtitle: 'Se saluer et se présenter' },
  { id: 'family', emoji: '👪', title: 'My family', subtitle: 'Présenter sa famille' },
  { id: 'school', emoji: '🏫', title: 'At school', subtitle: 'Les affaires et les consignes' },
  { id: 'days', emoji: '📅', title: 'Days and weather', subtitle: 'Les jours, les mois, la météo' },
  { id: 'like', emoji: '💚', title: 'I like…', subtitle: 'Dire ce qu\'on aime' },
];

export const en = (t) => `<span lang="en">${esc(t)}</span>`;
export const mot = (t) => `<b lang="en">${esc(t)}</b>`;
export const maj = (t) => t[0].toUpperCase() + t.slice(1);
const affiche = (t) => t.replaceAll('|', ''); // « | » coupe la phrase en plusieurs fichiers audio (voice.js)
// Une pioche par manche : tout passe une fois avant de revenir
export const tire = (pioche, liste) => { if (!pioche.length) pioche.push(...shuffle(liste)); return pioche.pop(); };
export const autres = (liste, bon, n) => shuffle(liste.filter((x) => x !== bon)).slice(0, n);
export const image = (e, fr) => `<span class="bus-image">${e}</span>${fr}`;
export const ami = () => pick(AMIS);

// Le passager (ou un inconnu : « ? ») et sa bulle ; ecrit : son texte se lit tout de suite
export const parle = (qui, dit, ecrit) => `<div class="passager">${qui ? amiSVG(qui, 76) : '<b class="inconnu">?</b>'}<button class="parole" data-say="${esc(dit)}"><i>🔊</i>${ecrit ? en(dit) : `<span class="parole__texte">${en(affiche(dit))}</span><em>Écouter</em>`}</button></div>`;
// Des images à toucher : [data-part, émoji, mot écrit à la fin]
export const cadre = (l, nom, cls = '') => `<div class="cadre ${cls}">${l.map(([part, e, m], i) => `<button data-part="${part}" aria-label="${nom} ${i + 1}">${e}<small lang="en">${m}</small></button>`).join('')}</div>`;
// Une bonne réponse parmi plusieurs : [clé, ce qui est écrit dessus] ; aide(clé touchée)
export const choix = (goal, dit, stage, bon, faux, good, aide, plus = {}) => ({
  say: '', goal, dit, stage, answer: bon[0], good: { html: good }, hint: (k) => ({ html: aide(k) }),
  options: shuffle([bon, ...faux]).map((o) => ({ key: o[0], html: o[1] || en(o[0]), correct: o === bon })), ...plus,
});
export const etiquettes = (mots) => mots.map((x) => ({ key: x, html: en(x) }));
// Une image (ou un mot) à toucher dans la scène ; bon(part) : la bonne
export const toucher = (goal, consigne, dit, stage, answer, good, hint) => ({ say: '', touch: true, consigne, goal, dit, stage, answer, good: { html: good }, hint });

// ---------- Hello! ----------

// [clé, émoji, quand, français, façons de le dire] ; des moments trop proches ne se proposent pas ensemble
export const SALUTS = [
  ['arrive', '👋', 'quand on arrive', 'Bonjour ! ou Salut !', ['Hello!', 'Hi!']],
  ['part', '👣', 'quand on s\'en va', 'Au revoir !', ['Goodbye!', 'Bye-bye!']],
  ['matin', '🌅', 'le matin', 'Bonjour !', ['Good morning!']],
  ['midi', '☀️', 'l\'après-midi', 'Bonjour !', ['Good afternoon!']],
  ['nuit', '🌙', 'avant de dormir', 'Bonne nuit !', ['Good night!']],
  ['merci', '🎁', 'pour dire merci', 'Merci !', ['Thank you!']],
  ['fete', '🎂', 'à un anniversaire', 'Joyeux anniversaire !', ['Happy birthday!']],
  ['pardon', '😔', 'pour s\'excuser', 'Pardon !', ['I\'m sorry!']],
];
const PROCHES = ['arrive', 'matin', 'midi'];
export function saluer(pioche = []) {
  const [k, e, quand, fr, textes] = tire(pioche, SALUTS), dit = pick(textes);
  const faux = shuffle(SALUTS.filter(([x]) => x !== k && !(PROCHES.includes(k) && PROCHES.includes(x))));
  return choix('Écoute. Quand dit-on cela ?', dit, parle(ami(), dit), [k, image(e, quand)], faux.slice(0, 3).map(([x, y, z]) => [x, image(y, z)]),
    `${mot(dit)} veut dire « ${fr} »`, (x) => { const s = SALUTS.find(([y]) => y === x); return `${maj(s[2])}, on dit ${mot(s[4][0])}<br>Écoute encore !`; });
}

export const AGES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const NOMS = ['bao', 'lani', 'hina', 'nalu', 'momo', 'koa', 'hoku', 'yuki', 'lulu'];
function ticket(pioche = []) {
  const id = tire(pioche, NOMS), qui = amiOf(id), age = rand(5, 10), nom = qui.name, order = [nom, String(age)];
  const dit = `${pick(['Hello!', 'Hi!'])} ${pick(['My name is', 'My name\'s'])} ${nom}. I'm ${AGES[age]}.`;
  return {
    ...question('Écoute, et remplis le ticket.', `${parle(qui, dit)}<div class="ticket cp-cases"><h2 lang="en">Bus ticket</h2><p>${en('Name')}${kase(0)}</p><p>${en('Age')}${kase(1)}</p></div>`, order,
      [...shuffle([nom, ...autres(NOMS, id, 2).map((x) => amiOf(x).name)]), ...shuffle([age, ...autres([5, 6, 7, 8, 9, 10], age, 2)].map(String))].map((x) => ({ key: x, html: x })),
      [`Son nom vient juste après ${mot('My name is')}.`, `Son âge vient juste après ${mot('I\'m')}. Compte en anglais jusqu'à dix !`],
      `${mot(`I'm ${AGES[age]}`)} : j'ai ${age} ans. En anglais, on dit « je suis ${age} » !`),
    dit, layout: 'three',
  };
}

// [question, réponse, la question en français, la réponse en français]
export const REPONSES = [
  ['How are you?', 'I\'m fine, thank you!', 'Comment vas-tu ?', 'Je vais bien, merci !'],
  ['What\'s your name?', 'My name is Mahana.', 'Comment t\'appelles-tu ?', 'Je m\'appelle Mahana.'],
  ['How old are you?', 'I\'m eight years old.', 'Quel âge as-tu ?', 'J\'ai huit ans.'],
  ['Where do you live?', 'I live in London.', 'Où habites-tu ?', 'J\'habite à Londres.'],
  ['Thank you!', 'You\'re welcome!', 'Merci !', 'De rien !'],
  ['Goodbye!', 'Bye-bye! See you tomorrow!', 'Au revoir !', 'Au revoir, à demain !'],
  ['What\'s your favourite colour?', 'It\'s blue.', 'Quelle est ta couleur préférée ?', 'C\'est le bleu.'],
  ['What\'s this?', 'It\'s a big red bus.', 'Qu\'est-ce que c\'est ?', 'C\'est un grand bus rouge.'],
  ['Can you swim?', 'Yes, I can.', 'Sais-tu nager ?', 'Oui, je sais.'],
];
export function repondre(pioche = []) {
  const x = tire(pioche, REPONSES), [q, r, qfr, rfr] = x;
  return choix('Que réponds-tu ?', q, parle(ami(), q, true), [r], autres(REPONSES, x, 2).map(([, y]) => [y]),
    `${mot(q)} ${qfr}<br>${mot(r)} ${rfr}`, () => `${mot(q)} veut dire « ${qfr} »`, { layout: 'one', apres: r });
}

// ---------- My family ----------

export const FAMILLE = [
  ['mother', 'ma mère', '👩', 'She'], ['father', 'mon père', '🧔', 'He'], ['sister', 'ma sœur', '👧', 'She'], ['brother', 'mon frère', '👦', 'He'],
  ['grandmother', 'ma grand-mère', '👵', 'She'], ['grandfather', 'mon grand-père', '👴', 'He'], ['baby', 'mon bébé', '👶'],
];
const PETITS_NOMS = [['mum', 'mother', 'maman'], ['dad', 'father', 'papa']];
const FAM = (k) => FAMILLE.find(([x]) => x === k);
function photo(pioche = []) {
  const [m, k, fr] = tire(pioche, [...FAMILLE.map(([x, y]) => [x, x, y]), ...PETITS_NOMS]), dit = `${pick(['This is', 'Look! It\'s'])} my ${m}.`;
  const gens = shuffle([FAM(k), ...autres(FAMILLE, FAM(k), 5)]);
  return toucher('Écoute. Qui est-ce ?', 'Touche la bonne personne.', dit,
    parle(ami(), dit) + cadre(gens.map(([x, , e]) => [x, e, x]), 'Personne', 'cadre--photo'),
    k, `${mot(m)} : ${fr}.`, (x) => ({ html: `Ça, c'est ${mot(x)}, ${FAM(x)[1]}. Écoute encore !` }));
}

export const carte = (e, phrase) => `<div class="carte cp-cases"><span class="bus-image">${e}</span><p lang="en">${phrase}</p></div>`;
function presenter(pioche = []) {
  const x = tire(pioche, FAMILLE), [m, fr, e] = x;
  return {
    ...question('Complète la réponse.', `${parle(ami(), 'Who\'s this?', true)}${carte(e, `This is my ${kase(0)}.`)}`, [m], etiquettes(shuffle([m, ...autres(FAMILLE, x, 3).map(([y]) => y)])),
      [`On cherche ${b(`« ${fr} »`)}. Lis chaque mot à voix haute.`], `${mot(`This is my ${m}`)} : ${fr}.`),
    dit: 'Who\'s this?', apres: `This is my ${m}.`,
  };
}

function ilOuElle(pioche = []) {
  const [m, fr, e, p] = tire(pioche, FAMILLE.filter(([, , , x]) => x)), faux = pick(FAMILLE.filter(([, , , x]) => x && x !== p));
  return {
    ...question('Il ou elle ? Complète la réponse.', `${parle(ami(), 'Who\'s this?', true)}${carte(e, `${kase(0)}'s my ${kase(1)}.`)}`, [p, m], etiquettes(['He', 'She', ...shuffle([m, faux[0]])]),
      [`${mot('He')}, c'est « il ». ${mot('She')}, c'est « elle ».`, `On cherche ${b(`« ${fr} »`)}.`], `${mot(`${p}'s my ${m}`)} : c'est ${fr}.`),
    dit: 'Who\'s this?', apres: `${p}'s my ${m}.`,
  };
}

// ---------- At school ----------

const AFFAIRES = [
  ['book', 'un livre', '📕'], ['ruler', 'une règle', '📏'], ['pencil', 'un crayon', '✏️'], ['pen', 'un stylo', '🖊️'], ['notebook', 'un cahier', '📓'],
  ['paintbrush', 'un pinceau', '🖌️'], ['key', 'une clé', '🔑'], ['banana', 'une banane', '🍌'],
];
function sac() {
  const [x, y, z, ...reste] = shuffle(AFFAIRES), bons = [x, y, z], dit = `In my bag, there's| a ${x[0]},| a ${y[0]}| and a ${z[0]}.`;
  return {
    ...toucher('Écoute. Quels sont les <b>3</b> objets ?', 'Touche les 3 objets.', dit,
      parle(ami(), dit) + cadre(shuffle([...bons, ...reste.slice(0, 3)]).map(([m, , e]) => [bons.some((o) => o[0] === m) ? 'oui' : m, e, m]), 'Objet'),
      'oui', bons.map(([m, fr]) => `${mot(`a ${m}`)} : ${fr}`).join(', ') + '.', (k) => { const [m, fr] = AFFAIRES.find(([o]) => o === k); return { html: `Ça, c'est ${mot(`a ${m}`)}, ${fr}. Écoute encore !` }; }),
    tous: true,
  };
}

const CONSIGNES = [
  ['Open your book!', 'ouvrir son livre', '📖'], ['Close your book!', 'fermer son livre', '📕'], ['Sit down!', 's\'asseoir', '🪑'], ['Stand up!', 'se lever', '🧍'],
  ['Be quiet!', 'se taire', '🤫'], ['Listen!', 'écouter', '👂'], ['Raise your hand!', 'lever la main', '🙋'], ['Write your name!', 'écrire son nom', '✍️'],
  ['Open the door!', 'ouvrir la porte', '🚪'], ['Look at the board!', 'regarder le tableau', '👀'],
];
function consigne(pioche = []) {
  const x = tire(pioche, CONSIGNES), [dit, fr, e] = x;
  return choix('Écoute Hina. Que faut-il faire ?', dit, parle(amiOf('hina'), dit), [fr, image(e, fr)], autres(CONSIGNES, x, 3).map(([, y, z]) => [y, image(z, y)]),
    `${mot(dit)} : ${fr}.`, (k) => `${maj(k)}, c'est ${mot(CONSIGNES.find(([, y]) => y === k)[0])}<br>Écoute encore !`);
}

const OU = [['on the table', 'sur la table'], ['under the table', 'sous la table'], ['in the box', 'dans la boîte']];
const scene = (e, k) => `<span class="ou ou--${OU[k][0].split(' ')[0]}" role="img" aria-label="${e} ${OU[k][1]}"><i></i><span>${e}</span></span>`;
function ou(pioche = []) {
  const [[m, fr, e], k] = tire(pioche, AFFAIRES.flatMap((o) => [0, 1, 2].map((i) => [o, i]))), autre = autres(AFFAIRES.map((o) => o[2]), e, 1)[0], dit = `The ${m} is ${OU[k][0]}.`;
  const faux = [...autres([0, 1, 2], k, 2).map((i) => [`${i}`, scene(e, i)]), ['autre', scene(autre, k)]];
  return choix('Écoute, et trouve la bonne image.', dit, parle(ami(), dit), ['bon', scene(e, k)], faux,
    `${mot(dit)} ${maj(fr.replace(/^une? /, (a) => (a === 'un ' ? 'le ' : 'la ')))} est ${OU[k][1]}.`, () => `${mot('on')}, c'est « sur ». ${mot('under')}, c'est « sous ». ${mot('in')}, c'est « dans ».`, { layout: 'pics' });
}

// ---------- Days and weather ----------

const JOURS = [['Monday', 'lundi'], ['Tuesday', 'mardi'], ['Wednesday', 'mercredi'], ['Thursday', 'jeudi'], ['Friday', 'vendredi'], ['Saturday', 'samedi'], ['Sunday', 'dimanche']];
const jour = (i) => JOURS[(i + 7) % 7];
const noms = JOURS.map(([x]) => x);
const panneau = (lignes, cls = '') => `<ol class="panneau cp-cases ${cls}">${lignes.map((x) => `<li>${x}</li>`).join('')}</ol>`;
function semaine() {
  const d = rand(0, 6), suite = [0, 1, 2, 3, 4].map((i) => jour(d + i)[0]), trous = pick([[1, 3], [1, 4], [2, 4], [1, 2], [2, 3], [3, 4]]), order = trous.map((i) => suite[i]);
  return {
    ...question('Complète le panneau du bus.', panneau(suite.map((x, i) => (trous.includes(i) ? kase(trous.indexOf(i)) : en(x)))), order,
      etiquettes(shuffle([...order, ...shuffle(noms.filter((x) => !suite.includes(x)))])),
      trous.map((i) => `Après ${b(jour(d + i - 1)[1])}, c'est ${b(jour(d + i)[1])}. Le mot commence par ${mot(suite[i].slice(0, 2))}.`), 'En anglais, les jours prennent toujours une <b>majuscule</b>.'),
    apres: `${suite.join(', ')}.`,
  };
}

// Dit d'un jour ; il faut trouver les deux autres
const QUAND = [['Yesterday', 'was', 'hier'], ['Today', 'is', 'aujourd\'hui'], ['Tomorrow', 'is', 'demain']];
function demain() {
  const d = rand(0, 6), k = rand(0, 2), rang = [k, ...[0, 1, 2].filter((i) => i !== k)], order = rang.map((i) => jour(d + i)[0]), dit = `${QUAND[k][0]} ${QUAND[k][1]} ${order[0]}.`;
  return {
    ...question('Écoute, puis trouve les trois jours.', `${parle(ami(), dit)}${panneau(QUAND.map(([m], i) => `${en(m)}${kase(rang.indexOf(i))}`), 'panneau--deux')}`, order,
      etiquettes(shuffle([...order, ...autres(noms.filter((x) => !order.includes(x)), '', 1)])),
      rang.map((i, n) => (n ? `${mot(QUAND[i][0])}, c'est « ${QUAND[i][2]} » : on cherche ${b(jour(d + i)[1])}.` : `${mot(QUAND[i][0])}, c'est « ${QUAND[i][2]} ». Écoute le jour à la fin de la phrase.`)),
      QUAND.map(([m, , fr]) => `${mot(m)} : ${fr}`).join(', ') + '.'),
    dit,
  };
}

const METEO = [['sunny', 'il y a du soleil', '☀️'], ['raining', 'il pleut', '🌧️'], ['windy', 'il y a du vent', '💨'], ['snowing', 'il neige', '❄️'], ['cloudy', 'il y a des nuages', '☁️'], ['stormy', 'il y a de l\'orage', '⛈️']];
function meteo() {
  const d = rand(0, 6), temps = shuffle(METEO).slice(0, 4), T = temps.slice(0, 3), dit = T.map(([m], i) => `On ${jour(d + i)[0]},| it's ${m}.`).join(' ');
  return {
    ...question('Écoute la météo, et pose les images.', `${parle(ami(), dit)}${panneau(T.map((_, i) => `${en(jour(d + i)[0])}${kase(i)}`), 'panneau--trois')}`, T.map(([, , e]) => e),
      shuffle(temps).map(([, , e]) => ({ key: e, html: `<span class="bus-image">${e}</span>` })), T.map(([m, fr], i) => `${maj(jour(d + i)[1])}, ${fr} : ${mot(`it's ${m}`)}.`),
      T.map(([m, fr]) => `${mot(m)} : ${fr}`).join(', ') + '.'),
    dit, layout: 'quatre',
  };
}

const MOIS = 'January janvier February février March mars April avril May mai June juin July juillet August août September septembre October octobre November novembre December décembre'.split(' ').reduce((l, x, i) => (i % 2 ? (l.at(-1).push(x), l) : [...l, [x]]), []);
function mois(pioche = []) {
  const [m, fr] = tire(pioche, MOIS), dit = `My birthday is in ${m}.`;
  return toucher('Écoute. Quand est son anniversaire ?', 'Touche le bon mois.', dit, `${parle(ami(), dit)}<div class="cadre cadre--mois">${MOIS.map(([x]) => `<button data-part="${x}" lang="en">${x}</button>`).join('')}</div>`,
    m, `${mot(m)}, c'est ${fr}.`, (k) => ({ html: `${mot(k)}, c'est ${MOIS.find(([x]) => x === k)[1]}. Écoute la fin de la phrase !` }));
}

// ---------- I like… ----------

export const GOUTS = [
  ['apples', 'les pommes', '🍎'], ['bananas', 'les bananes', '🍌'], ['carrots', 'les carottes', '🥕'], ['cheese', 'le fromage', '🧀'], ['bread', 'le pain', '🍞'], ['eggs', 'les œufs', '🥚'],
  ['fish', 'le poisson', '🐟'], ['milk', 'le lait', '🥛'], ['chocolate', 'le chocolat', '🍫'], ['tomatoes', 'les tomates', '🍅'], ['strawberries', 'les fraises', '🍓'], ['ice cream', 'la glace', '🍨'],
];
export const AIME = '💚', PAS = '❌';
function aimer() {
  const qui = ami(), [x, y, z] = shuffle(GOUTS), un = Math.random() < 0.5;
  const dit = un ? `I like ${x[0]},| but I don't like ${y[0]}| or ${z[0]}.` : `I like ${x[0]}| and ${y[0]},| but I don't like ${z[0]}.`;
  const L = shuffle([[x, AIME], [y, un ? PAS : AIME], [z, PAS]]);
  return {
    ...question(`Écoute. ${qui.name} aime, ou n'aime pas ?`, `${parle(qui, dit)}<ol class="plateau cp-cases">${L.map(([[, , e]], i) => `<li><span class="bus-image">${e}</span>${kase(i)}</li>`).join('')}</ol>`, L.map(([, v]) => v),
      [[AIME, 'I like'], [PAS, 'I don\'t like']].map(([e, t]) => ({ key: e, html: `${e} ${en(t)}` })),
      L.map(([[m, fr]]) => `${maj(fr)}, c'est ${mot(m)}. Ce mot vient avant ou après ${mot('but I don\'t like')} ?`), `${mot('I like')} : j'aime. ${mot('I don\'t like')} : je n'aime pas.`),
    dit, resservir: true,
  };
}

function doYouLike(pioche = []) {
  const [m, fr, e] = tire(pioche, GOUTS), qui = ami(), oui = Math.random() < 0.5, dit = `Do you like ${m}?`, r = oui ? 'Yes, I do.' : 'No, I don\'t.';
  return choix(`Regarde ${qui.name}, et réponds pour ${/^le /.test(qui.animal) ? 'lui' : 'elle'}.`, dit,
    `${parle(pick(AMIS.filter((a) => a !== qui)), dit, true)}<div class="carte carte--cote">${amiSVG(qui, 72)}<span class="bus-image">${oui ? '😋' : '🤢'}</span><span class="bus-image">${e}</span></div>`,
    [r], [oui ? 'No, I don\'t.' : 'Yes, I do.', pick(['Yes, I am.', 'No, I\'m not.'])].map((x) => [x]), `${mot(r)} ${oui ? `Oui, j'aime ${fr}` : `Non, je n'aime pas ${fr}`}.`,
    () => `${mot(dit)} veut dire « Aimes-tu ${fr} ? » On répond avec ${mot('do')} ou ${mot('don\'t')}.`, { layout: 'one', apres: r });
}

function phrase() {
  const [x, y] = shuffle(GOUTS), qui = ami(), order = ['I like', x[0], 'but', 'I don\'t like', y[0]];
  return {
    ...question('Écris la phrase dans l\'ordre.', `<div class="carte carte--cote">${amiSVG(qui, 72)}${[[AIME, x], [PAS, y]].map(([e, o]) => `<span class="gout">${e}<span class="bus-image">${o[2]}</span></span>`).join('')}</div><div class="cp-cases cp-cases--mots">${order.map((_, i) => kase(i)).join('')}</div>`,
      order, etiquettes(shuffle(order)), [`Commence par ce qu'aime ${qui.name} : ${mot('I like')}.`, `Le cœur est à côté de quoi ? On cherche ${b(x[1])}.`, `${mot('but')} veut dire « mais ».`, `La croix veut dire « je n'aime pas » : ${mot('I don\'t like')}.`, `Il reste ${b(y[1])}.`],
      `J'aime ${x[1]}, mais je n'aime pas ${y[1]}.`),
    layout: 'tiles', apres: `I like ${x[0]},| but I don't like ${y[0]}.`,
  };
}

// ---------- Niveaux ----------

// La leçon : des phrases à écouter [anglais, français], ou des mots avec leur image [anglais, français, émoji]
export const phrases = (l) => () => `<div class="card phrases">${l.map(([x, fr]) => `<div class="phrase"><button class="say" data-say="${esc(x)}" aria-label="Écouter : ${esc(affiche(x))}">🔊</button><span><b lang="en">${esc(affiche(x))}</b><small>${fr}</small></span></div>`).join('')}</div>`;
export const mots = (l) => () => `<div class="vocab">${l.map(([x, fr, e]) => `<button class="vocab__item" data-say="${esc(x)}">${e ? `<span class="vocab__pic"><span class="pic-emoji">${e}</span></span>` : ''}<span class="vocab__say">🔊</span><b lang="en">${esc(x)}</b><small>${fr}</small></button>`).join('')}</div>`;
const L = (id, chapter, emoji, title, subtitle, make, intro, vocab) => ({ id: `en-bus-${id}`, chapter, emoji, title, subtitle, make, intro, vocab });

export const LEVELS = [
  L('saluer', 'hello', '👋', 'Bonjour, au revoir', 'les mots de politesse', saluer, 'Monte dans le bus ! Touche 🔊 pour entendre chaque mot, et répète-le à voix haute.', phrases(SALUTS.flatMap(([, , , fr, t]) => t.map((x) => [x, fr])))),
  L('ticket', 'hello', '🎫', 'Je me présente', 'mon nom et mon âge', ticket, 'Pour monter, chacun dit son nom et son âge. Écoute, puis remplis le ticket.', phrases([['My name is Lani.', 'Je m\'appelle Lani.'], ['I\'m eight.', 'J\'ai huit ans.'], ['one, two, three, four, five', '1, 2, 3, 4, 5'], ['six, seven, eight, nine, ten', '6, 7, 8, 9, 10']])),
  L('repondre', 'hello', '💬', 'Je réponds', 'question et réponse', repondre, 'On te parle : à toi de choisir la bonne réponse.', phrases(REPONSES.slice(0, 5).flatMap(([q, r, a, z]) => [[q, a], [r, z]]))),

  L('photo', 'family', '📷', 'La photo de famille', 'père, mère, frère, sœur…', photo, '<b lang="en">This is my mother.</b> veut dire « Voici ma mère. » Écoute les mots de la famille.', mots([...FAMILLE, ...PETITS_NOMS.map(([m, k, fr]) => [m, fr, FAM(k)[2]])])),
  L('presenter', 'family', '👪', 'Je présente ma famille', '« This is my… »', presenter, '<b lang="en">Who\'s this?</b> veut dire « Qui est-ce ? » On répond <b lang="en">This is my…</b> Regarde comment chaque mot s\'écrit.', mots(FAMILLE)),
  L('il-elle', 'family', '👫', 'Il ou elle ?', '« He » ou « She »', ilOuElle, 'Pour un garçon ou un homme, on dit <b lang="en">He</b>. Pour une fille ou une femme, on dit <b lang="en">She</b>.', phrases([['He\'s my brother.', 'C\'est mon frère.'], ['She\'s my sister.', 'C\'est ma sœur.'], ['He\'s my father.', 'C\'est mon père.'], ['She\'s my mother.', 'C\'est ma mère.']])),

  L('sac', 'school', '🎒', 'Dans mon sac', 'livre, règle, crayon…', sac, '<b lang="en">In my bag, there\'s a book.</b> veut dire « Dans mon sac, il y a un livre. »', mots(AFFAIRES)),
  L('consignes', 'school', '🙋', 'La maîtresse dit…', 'ouvrir, écouter, s\'asseoir…', consigne, 'En classe, la maîtresse donne des consignes. Écoute-les, et fais le geste !', phrases(CONSIGNES)),
  L('ou', 'school', '📦', 'Sur, sous, dans', '« on », « under », « in »', ou, '<b lang="en">On</b>, c\'est « sur ». <b lang="en">Under</b>, c\'est « sous ». <b lang="en">In</b>, c\'est « dans ».', phrases([['The book is on the table.', 'Le livre est sur la table.'], ['The book is under the table.', 'Le livre est sous la table.'], ['The book is in the box.', 'Le livre est dans la boîte.']])),

  L('semaine', 'days', '📅', 'Les jours', 'de lundi à dimanche', semaine, 'Voici les sept jours de la semaine. Chaque jour finit par <b lang="en">day</b>, qui veut dire « jour ».', mots(JOURS)),
  L('demain', 'days', '⏭️', 'Hier, aujourd\'hui, demain', '« yesterday, today, tomorrow »', demain, '<b lang="en">Today</b>, c\'est « aujourd\'hui ». La veille, c\'est <b lang="en">yesterday</b>. Le lendemain, c\'est <b lang="en">tomorrow</b>.', phrases([['Yesterday was Monday.', 'Hier, c\'était lundi.'], ['Today is Tuesday.', 'Aujourd\'hui, c\'est mardi.'], ['Tomorrow is Wednesday.', 'Demain, c\'est mercredi.']])),
  L('meteo', 'days', '🌦️', 'La météo', 'soleil, pluie, vent…', meteo, 'Pour dire le temps qu\'il fait, on commence par <b lang="en">It\'s…</b>', mots(METEO)),
  L('mois', 'days', '🎂', 'Les mois', 'de janvier à décembre', mois, '<b lang="en">My birthday is in May.</b> veut dire « Mon anniversaire est en mai. » Beaucoup de mois ressemblent au français !', mots(MOIS)),

  L('aimer', 'like', '💚', 'J\'aime, je n\'aime pas', '« I like », « I don\'t like »', aimer, '<b lang="en">I like apples</b> : j\'aime les pommes.<br><b lang="en">I don\'t like apples</b> : je n\'aime pas les pommes.', mots(GOUTS)),
  L('do', 'like', '😋', 'Do you like…?', '« Yes, I do », « No, I don\'t »', doYouLike, '<b lang="en">Do you like cheese?</b> veut dire « Aimes-tu le fromage ? »', phrases([['Do you like cheese?', 'Aimes-tu le fromage ?'], ['Yes, I do.', 'Oui.'], ['No, I don\'t.', 'Non.']])),
  L('phrase', 'like', '✍️', 'J\'écris mes goûts', 'une phrase avec « but »', phrase, 'Pour dire « mais », on dit <b lang="en">but</b>. Remets les mots dans l\'ordre pour écrire la phrase.', phrases([['I like cheese,| but I don\'t like fish.', 'J\'aime le fromage, mais je n\'aime pas le poisson.']])),
];
