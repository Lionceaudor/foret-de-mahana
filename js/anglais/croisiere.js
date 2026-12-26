// La Croisière des Dauphins (anglais CP) : saluer, les animaux, la famille, dire ce qu'on aime.
// D'après le programme de langues vivantes du cycle 2 (2026). Tout s'écoute : la consigne en français, l'ami en anglais ;
// ce qu'il dit ne s'écrit qu'une fois la réponse trouvée.
import { esc } from '../ui.js';
import { pick, rand, shuffle, cap } from '../cp/pics.js';
import { AMIS, amiOf, amiSVG } from '../amis.js';
import { kase } from '../ce2/cases.js';
import { AIME, PAS, AGES, FAMILLE, GOUTS, NOMS, ami, autres, cadre, mot, parle, tire } from './bus.js';

export const CHAPTERS = [
  { id: 'hello', emoji: '👋', title: 'Hello!', subtitle: 'Se saluer, dire comment ça va' },
  { id: 'animals', emoji: '🐾', title: 'Animals', subtitle: 'Les animaux' },
  { id: 'family', emoji: '👪', title: 'Me and my family', subtitle: 'Ma famille et mon âge' },
  { id: 'like', emoji: '💚', title: 'I like…', subtitle: 'Dire ce qu\'on aime' },
];

// « ~ » devant chaque phrase anglaise : dite par la voix anglaise (voice.js)
const audio = (t) => t.match(/[^.!?|]+[.!?]?/g).map((x) => `~${x.trim()}`).join('');
// Un texte français où l'anglais est entre crochets : [html, à lire]
const bi = (t) => ({ html: t.replace(/([.!?]\])\./g, '$1').replace(/\[(.+?)\]/g, (_, x) => mot(x)), say: t.replace(/[ ,:]*\[(.+?)\][.,]?/g, (_, x) => audio(x) + (/[.!?]$/.test(x) ? '' : '.')) });
const image = (e) => `<span class="pic-emoji">${e}</span>`;
const un = (fr, adj) => fr.replace(/^une? /, (a) => `${a}${adj}${a === 'une ' ? 'e' : ''} `); // « une tortue » → « une petite tortue »

// goal : la consigne ; dit : ce que dit l'ami ; good, aide(clé touchée) : textes à crochets
const poser = (goal, dit, stage, answer, good, aide, plus) => ({
  goal, say: goal + audio(dit), audio: audio(dit), bulle: true, stage, answer, good: bi(good),
  hint: (k, i) => { const h = bi(`${aide(k, i)} Écoute encore !`); return { ...h, say: h.say + audio(dit) }; }, ...plus,
});
// Quatre images, une bonne. liste : [clé, image]
const images = (goal, dit, stage, bon, faux, good, aide) =>
  poser(goal, dit, stage, bon[0], good, aide, { layout: 'pics', options: shuffle([bon, ...faux]).map((o) => ({ key: o[0], html: o[1], correct: o === bon })) });
// Des réponses à écouter avant de choisir
const ecouter = (goal, dit, stage, bon, faux, good, aide) =>
  poser(goal, dit, stage, bon, good, aide, { layout: 'one', optSay: true, options: shuffle([bon, ...faux]).map((x) => ({ key: x, html: `<span lang="en">${esc(x)}</span>`, say: audio(x), correct: x === bon })) });
const cest = (en) => `Ça, c'est [${en}].`;

// ---------- Hello! ----------

// [clé, émoji, français, façons de le dire] ; la main qui salue ne se propose pas avec le départ, ni avec le matin
const SALUTS = [
  ['arrive', '👋', 'Bonjour !', ['Hello!', 'Hi!']], ['part', '👣', 'Au revoir !', ['Goodbye!', 'Bye-bye!']], ['matin', '🌅', 'Bonjour, le matin !', ['Good morning!']],
  ['nuit', '🌙', 'Bonne nuit !', ['Good night!']], ['merci', '🎁', 'Merci !', ['Thank you!']], ['fete', '🎂', 'Joyeux anniversaire !', ['Happy birthday!']], ['pardon', '😔', 'Pardon !', ['I\'m sorry!']],
];
const PROCHES = { arrive: ['part', 'matin'], part: ['arrive'], matin: ['arrive'] };
function saluer(pioche = []) {
  const [k, e, fr, textes] = tire(pioche, SALUTS), dit = pick(textes);
  let faux; // les trois autres images ne se gênent pas non plus entre elles
  do faux = shuffle(SALUTS.filter(([x]) => x !== k)).slice(0, 3); while ([k, ...faux.map(([x]) => x)].some((x, _, l) => PROCHES[x]?.some((y) => l.includes(y))));
  return images('Quand dit-on cela ?', dit, parle(ami(), dit), [k, image(e)], faux.map(([x, y]) => [x, image(y)]), `[${dit}] ${fr}`,
    (x) => cest(SALUTS.find(([y]) => y === x)[3][0]));
}

function quiParle(pioche = []) {
  const id = tire(pioche, NOMS), qui = amiOf(id), dit = `${pick(['Hello!', 'Hi!'])} My name is ${qui.name}.`, tete = (x) => [x, amiSVG(amiOf(x), 72)];
  return images('Qui parle ?', dit, parle(null, dit), tete(id), autres(NOMS, id, 3).map(tete), `[My name is ${qui.name}.] C'est ${qui.name} !`, (x) => `Ça, c'est ${amiOf(x).name}.`);
}

// [anglais, émoji, français, français au féminin]
const HUMEURS = [
  ['happy', '😀', 'Je suis content !', 'Je suis contente !'], ['sad', '😢', 'Je suis triste.'], ['tired', '🥱', 'Je suis fatigué.', 'Je suis fatiguée.'], ['angry', '😡', 'Je suis en colère !'],
  ['cold', '🥶', 'J\'ai froid.'], ['hot', '🥵', 'J\'ai chaud.'], ['scared', '😱', 'J\'ai peur !'], ['sick', '🤒', 'Je suis malade.'],
];
const elle = (a) => !/^le /.test(a.animal);
function humeur(pioche = []) {
  const x = tire(pioche, HUMEURS), [en, e, lui, fem = lui] = x, qui = ami(), dit = `I'm ${en}.`;
  return images(`Comment va ${qui.name} ?`, dit, parle(qui, dit), [en, image(e)], autres(HUMEURS, x, 3).map(([k, y]) => [k, image(y)]), `[${dit}] ${elle(qui) ? fem : lui}`, cest);
}

const ORDRES = [
  ['Clap your hands!', '👏', 'Tape dans tes mains !'], ['Listen!', '👂', 'Écoute !'], ['Look!', '👀', 'Regarde !'], ['Be quiet!', '🤫', 'Chut, plus de bruit !'], ['Sit down!', '🪑', 'Assieds-toi !'],
  ['Stand up!', '🧍', 'Lève-toi !'], ['Raise your hand!', '🙋', 'Lève la main !'], ['Open your book!', '📖', 'Ouvre ton livre !'], ['Write your name!', '✍️', 'Écris ton nom !'],
];
function capitaine(pioche = []) {
  const x = tire(pioche, ORDRES), [dit, e, fr] = x;
  return images('Que demande le capitaine ?', dit, parle(amiOf('kai'), dit), [dit, image(e)], autres(ORDRES, x, 3).map(([k, y]) => [k, image(y)]), `[${dit}] ${fr}`, cest);
}

// ---------- Animals ----------

const ANIMAUX = [
  ['turtle', 'une tortue', '🐢'], ['elephant', 'un éléphant', '🐘'], ['fish', 'un poisson', '🐟'], ['rabbit', 'un lapin', '🐇'], ['pig', 'un cochon', '🐖'], ['snake', 'un serpent', '🐍'], ['horse', 'un cheval', '🐎'], ['mouse', 'une souris', '🐁'],
  ['cow', 'une vache', '🐄'], ['dog', 'un chien', '🐕'], ['cat', 'un chat', '🐈'], ['sheep', 'un mouton', '🐑'],
];
const FORMES = ANIMAUX.slice(0, 8); // ceux qu'on reconnaît à leur forme
const a = (en) => `${en === 'elephant' ? 'an' : 'a'} ${en}`;
function animaux(pioche = []) {
  const x = tire(pioche, ANIMAUX), [en, fr, e] = x, qui = ami(), dit = `Look! It's ${a(en)}.`;
  return images(`Que voit ${qui.name} ?`, dit, parle(qui, dit), [en, image(e)], autres(ANIMAUX, x, 3).map(([k, , y]) => [k, image(y)]), `[It's ${a(en)}.] C'est ${fr} !`, (k) => cest(a(k)));
}

const TAILLES = [['big', 'grand'], ['small', 'petit']];
function taille(pioche = []) {
  const x = tire(pioche, FORMES.filter(([en]) => en !== 'elephant')), y = autres(ANIMAUX.filter(([en]) => en !== 'elephant'), x, 1)[0], t = rand(0, 1), dit = `a ${TAILLES[t][0]} ${x[0]}`;
  const L = [x, y].flatMap(([en, , e]) => TAILLES.map(([z]) => [`a ${z} ${en}`, `<span class="pic-emoji est-${z}">${e}</span>`]));
  return images('Écoute, et touche le bon animal.', dit, parle(ami(), dit), L[t], L.filter((_, i) => i !== t), `[${dit}], ${un(x[1], TAILLES[t][1])} !`, cest);
}

function brume(pioche = []) {
  const x = tire(pioche, FORMES), [en, fr, e] = x, oui = Math.random() < 0.5, dit = `Is it ${a(oui ? en : autres(FORMES, x, 1)[0][0])}?`, r = oui ? 'Yes, it is!' : 'No, it isn\'t!';
  return poser('Regarde la forme, et réponds.', dit, `${parle(ami(), dit)}<div class="brume">${e}</div>`, oui ? 'oui' : 'non', `[${r} It's ${a(en)}.] ${oui ? 'Oui' : 'Non'}, c'est ${fr} !`, () => 'Regarde bien la forme.',
    { options: [['oui', '✔', 'Yes, it is!'], ['non', '✖', 'No, it isn\'t!']].map(([key, s, t]) => ({ key, html: `<i>${s}</i>${mot(t)}`, correct: oui === (key === 'oui') })) });
}

// ---------- Me and my family ----------

function photo(pioche = []) {
  const x = tire(pioche, FAMILLE), [m, fr] = x, dit = `This is my ${m}.`;
  return poser('Écoute, et touche la bonne personne.', dit, parle(ami(), dit) + cadre(shuffle([x, ...autres(FAMILLE, x, 5)]).map(([k, , e]) => [k, e, k]), 'Personne', 'cadre--photo'), m, `[${dit}] C'est ${fr}.`, cest, { touch: true, consigne: 'Touche la bonne personne.' });
}

const FAM = ([m]) => `It's my ${m}.`;
function quiEst(pioche = []) {
  const x = tire(pioche, FAMILLE);
  return ecouter('Écoute les réponses, et choisis la bonne.', 'Who\'s this?', `${parle(ami(), 'Who\'s this?')}<div class="portrait">${x[2]}</div>`, FAM(x), autres(FAMILLE, x, 2).map(FAM),
    `[${FAM(x)}] C'est ${x[1]}.`, (k) => `[${k}] C'est ${FAMILLE.find((y) => FAM(y) === k)[1]}.`);
}

const gateau = (n) => `<svg class="gateau" viewBox="0 0 100 74" aria-hidden="true"><ellipse cx="50" cy="68" rx="46" ry="6" fill="#dfe7f3"/><path d="M12 40h76v20q0 8-38 8T12 60z" fill="#e59a62"/><path d="M12 40q0-9 38-9t38 9v8q-6 8-12 0-7 9-14 0-6 8-12 0-7 9-14 0-6 8-12 0-7 8-12 0z" fill="#ff9fc0"/>${Array.from({ length: n }, (_, i) => `<path d="M${50 + (i - (n - 1) / 2) * 10} 36V17" stroke="#4a86d8" stroke-width="5" stroke-linecap="round"/><path d="M${50 + (i - (n - 1) / 2) * 10} 13q-5-5 0-12 5 7 0 12z" fill="#ffb21e"/>`).join('')}</svg>`;
const BOUGIES = [3, 4, 5, 6, 7, 8];
function age(pioche = []) {
  const n = tire(pioche, BOUGIES), qui = ami(), dit = `${pick(['Hello!', 'Hi!'])} I'm ${AGES[n]}.`;
  return images(`Quel est le gâteau ${qui.name === 'Ahi' ? 'd\'' : 'de '}${qui.name} ?`, dit, parle(qui, dit), [String(n), gateau(n)], autres(BOUGIES, n, 3).map((x) => [String(x), gateau(x)]), `[I'm ${AGES[n]}.] J'ai ${n} ans.`, (k) => `Compte les bougies. Ici, il y en a ${k}, [${AGES[k]}].`);
}

// ---------- I like… ----------

function aimer(pioche = []) {
  const x = tire(pioche, GOUTS), y = autres(GOUTS, x, 1)[0], qui = ami(), phrases = [`I like ${x[0]}.`, `I don't like ${y[0]}.`], dit = (Math.random() < 0.5 ? phrases : [...phrases].reverse()).join(' ');
  const L = shuffle([[x, AIME], [y, PAS]]), order = L.map(([, v]) => v);
  return poser(`${qui.name} aime, ou n'aime pas ?`, dit, `${parle(qui, dit)}<ol class="plateau cp-cases">${L.map(([[, , e]], i) => `<li>${image(e)}${kase(i)}</li>`).join('')}</ol>`, order.join(''),
    `[${phrases[0]}] J'aime ${x[1]}. [${phrases[1]}] Je n'aime pas ${y[1]}.`, (_, i) => `${cap(L[i][0][1])}, c'est [${L[i][0][0]}].`,
    { order, resservir: true, layout: 'pics', options: [AIME, PAS].map((e) => ({ key: e, html: image(e) })) });
}

const GOUTER = [
  ['an apple', 'une pomme', '🍎'], ['a banana', 'une banane', '🍌'], ['a sandwich', 'un sandwich', '🥪'], ['an orange', 'une orange', '🍊'], ['an egg', 'un œuf', '🥚'],
  ['a cake', 'un gâteau', '🍰'], ['a carrot', 'une carotte', '🥕'], ['a tomato', 'une tomate', '🍅'], ['a pear', 'une poire', '🍐'], ['a strawberry', 'une fraise', '🍓'],
];
function boite() {
  const [x, y, ...reste] = shuffle(GOUTER), dit = `In my lunch box, I have| ${x[0]}| and ${y[0]}.`;
  return poser('Écoute, et touche les deux aliments.', dit, parle(ami(), dit) + cadre(shuffle([x, y, ...reste.slice(0, 4)]).map((o) => [o === x || o === y ? 'oui' : o[0], o[2], o[0].replace(/^an? /, '')]), 'Aliment', 'cadre--boite'),
    'oui', `[${x[0]}], ${x[1]}. [${y[0]}], ${y[1]}.`, cest, { touch: true, consigne: 'Touche les 2 aliments.', tous: true });
}

function doYouLike(pioche = []) {
  const [en, fr, e] = tire(pioche, GOUTS), qui = ami(), oui = Math.random() < 0.5, dit = `Do you like ${en}?`, R = ['Yes, I do.', 'No, I don\'t.'], r = R[oui ? 0 : 1];
  return ecouter(`Regarde ${qui.name}, et réponds pour ${elle(qui) ? 'elle' : 'lui'}.`, dit, `${parle(pick(AMIS.filter((x) => x !== qui)), dit)}<div class="carte carte--cote">${amiSVG(qui, 72)}${image(oui ? '😋' : '🤢')}${image(e)}</div>`,
    r, R.filter((x) => x !== r), `[${r}] ${oui ? 'Oui, j\'aime' : 'Non, je n\'aime pas'} ${fr}.`, () => `Regarde bien ${qui.name}.`);
}

// ---------- Niveaux ----------

// La leçon : des images à toucher pour les entendre, sans le mot écrit. liste : [anglais, français, image]
const lecon = (liste) => () => `<div class="vocab">${liste.map(([en, fr, e]) => `<button class="vocab__item" data-say="${esc(audio(en))}" data-lang="fr" aria-label="Écouter : ${esc(fr)}"><span class="vocab__pic">${NOMS.includes(e) ? amiSVG(amiOf(e), 72) : e[0] === '<' ? e : image(e)}</span><span class="vocab__say">🔊</span></button>`).join('')}</div>`;
// intro : un texte à crochets, lu à voix haute
const L = (id, chapter, emoji, title, subtitle, make, intro, liste) => ({ id: `cp-en-mer-${id}`, chapter, emoji, title, subtitle, make, intro: bi(intro).html, sayIntro: bi(intro).say, vocab: lecon(liste) });
const memory = (chapter, subtitle, liste) => ({
  ...L(`${chapter}-memory`, chapter, '🐬', 'Memory des sons', subtitle, undefined, 'Une carte parle, l\'autre montre une image. Retrouve celles qui vont ensemble !', liste),
  game: 'memory', words: liste.map(([en, fr, e]) => ({ en, fr, pic: () => image(e) })),
});

export const LEVELS = [
  L('saluer', 'hello', '👋', 'Bonjour, merci', 'les mots de politesse', saluer, 'Bienvenue à bord ! Touche chaque image pour l\'entendre en anglais, et répète à voix haute.', SALUTS.flatMap(([, e, fr, t]) => t.map((x) => [x, fr, e]))),
  L('nom', 'hello', '🙂', 'Qui parle ?', 'dire son nom', quiParle, 'Je m\'appelle, en anglais, c\'est [My name is]. Écoute bien le nom à la fin de la phrase.', NOMS.map((id) => [`My name is ${cap(id)}.`, cap(id), id])),
  L('humeur', 'hello', '😀', 'Comment ça va\u00a0?', 'content, triste, fatigué…', humeur, '[How are you?] Cela veut dire : comment ça va ? Touche chaque visage, et imite-le !', HUMEURS.map(([en, e, fr]) => [`I'm ${en}.`, fr, e])),
  L('capitaine', 'hello', '🐬', 'Le capitaine dit…', 'écouter une consigne', capitaine, 'Kai est le capitaine du bateau. Écoute ses ordres, et fais les gestes !', ORDRES.map(([en, e, fr]) => [en, fr, e])),

  L('animaux', 'animals', '👂', 'J\'écoute', 'les animaux', animaux, 'Touche chaque animal pour l\'entendre en anglais. Répète à voix haute !', ANIMAUX),
  L('taille', 'animals', '🐘', 'Grand ou petit\u00a0?', 'big ou small', taille, 'Grand, en anglais, c\'est [big]. Petit, c\'est [small].', FORMES.slice(3, 6).flatMap(([en, fr, e]) => TAILLES.map(([z, adj]) => [`a ${z} ${en}`, un(fr, adj), `<span class="pic-emoji est-${z}">${e}</span>`]))),
  L('brume', 'animals', '🌫️', 'Dans la brume', 'oui ou non ?', brume, '[Is it a pig?] Cela veut dire : est-ce un cochon ? Regarde la forme dans la brume, puis réponds oui ou non.', FORMES),
  memory('animals', 'les animaux', ANIMAUX),

  L('photo', 'family', '📷', 'La photo de famille', 'papa, maman, frère, sœur…', photo, 'Touche chaque personne pour l\'entendre en anglais. Répète à voix haute !', FAMILLE),
  L('qui', 'family', '👶', 'Qui est-ce ?', 'répondre en anglais', quiEst, '[Who\'s this?] Cela veut dire : qui est-ce ? Touche le haut-parleur pour écouter chaque réponse, puis choisis la bonne.', FAMILLE.map((x) => [FAM(x), x[1], x[2]])),
  L('age', 'family', '🎂', 'Quel âge as-tu\u00a0?', 'dire son âge', age, '[How old are you?] Cela veut dire : quel âge as-tu ? Écoute le nombre, puis compte les bougies.', BOUGIES.map((n) => [`I'm ${AGES[n]}.`, `J'ai ${n} ans`, gateau(n)])),
  memory('family', 'la famille', FAMILLE),

  L('aimer', 'like', '💚', 'J\'aime, je n\'aime pas', 'choisir le cœur ou la croix', aimer, 'J\'aime, en anglais, c\'est [I like]. Je n\'aime pas, c\'est [I don\'t like]. Choisis le cœur ou la croix.', GOUTS),
  L('boite', 'like', '🥪', 'La boîte à goûter', 'pomme, sandwich, œuf…', boite, 'Dans la boîte à goûter, il y a deux aliments. Écoute bien, et trouve-les tous les deux.', GOUTER),
  L('do', 'like', '😋', 'Aimes-tu ça\u00a0?', 'répondre oui ou non', doYouLike, '[Do you like apples?] Cela veut dire : aimes-tu les pommes ? Si on aime, on répond : [Yes, I do.] Sinon, on répond : [No, I don\'t.]', [['Yes, I do.', 'Oui', '😋'], ['No, I don\'t.', 'Non', '🤢'], ...GOUTS]),
  memory('like', 'ce qu\'on mange', GOUTS),
];
