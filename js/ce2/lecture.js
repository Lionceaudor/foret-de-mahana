// La Veillée des Lucioles (CE2) : lire et comprendre des textes. D'après le programme de français du cycle 2 (2024).
// On lit d'abord le texte seul, puis les questions arrivent, le texte toujours visible. Après une erreur, les lucioles
// éclairent les phrases à relire. Les textes sont dans textes.js, la page dans page.js, le moteur dans cp/game.js.
import { pick, shuffle } from '../cp/pics.js';
import { MARQUE, page, phrases } from './page.js';
import * as T from './textes.js';
import * as E from './enquetes.js';

export const CHAPTERS = [
  { id: 'reperes', emoji: '🏮', title: 'Qui, où, quand ?', subtitle: 'Personnages, lieu, moment' },
  { id: 'ordre', emoji: '👣', title: 'Dans l\'ordre', subtitle: 'Le fil de l\'histoire et son titre' },
  { id: 'reprises', emoji: '🔎', title: 'Qui est « il » ?', subtitle: 'De qui parle-t-on ?' },
  { id: 'devine', emoji: '💡', title: 'Entre les lignes', subtitle: 'Comprendre ce qui n\'est pas écrit' },
  { id: 'documents', emoji: '📰', title: 'Lire pour apprendre', subtitle: 'Fiches, recettes, affiches' },
  { id: 'enquete', emoji: '🕵️', title: 'La grande enquête', subtitle: 'De plus longues histoires' },
];

const RELIS = (lum) => (lum.length > 1 ? 'Relis les phrases que les lucioles éclairent.' : 'Relis la phrase que les lucioles éclairent.');

function choix(t, { goal, ok, faux, lum, good, indice }) {
  return { goal, stage: page(t), options: shuffle([ok, ...faux]).map((key) => ({ key, html: key, correct: key === ok })), answer: ok,
    hint: () => ({ html: indice || RELIS(lum), lum }), good: { html: good, lum } };
}
function ranger(t, { etapes }) {
  const order = etapes.map(([e]) => e);
  return { goal: 'Que se passe-t-il d\'abord ? Et après ?', stage: page(t), layout: 'etapes', consigne: 'Touche les étapes, de la première à la dernière.',
    options: shuffle(order).map((key) => ({ key, html: `<span>${key}</span>` })), order, answer: order.join(' '),
    hint: (_, i) => ({ html: i ? 'Et après ? Relis la phrase que les lucioles éclairent.' : 'Relis le début de l\'histoire.', lum: [etapes[i][1]] }),
    good: { html: `Voici l'histoire dans l'ordre :<ol class="suite">${order.map((e) => `<li>${e}</li>`).join('')}</ol>`, lum: etapes.map(([, x]) => x) } };
}
// Toucher dans le texte ce que le mot marqué remplace
function toucherMot(t, [indice, good], i) {
  const [, mot, answer] = [...t.p.join(' ').matchAll(MARQUE)][i];
  return { goal: `« ${mot} », c'est qui ou quoi ?`, stage: page(t, { marque: i }), touch: true, consigne: 'Touche la réponse : un des mots soulignés.', answer,
    hint: () => ({ html: indice }), good: { html: `« ${mot} », ${/^[ld]es /i.test(answer) ? 'ce sont' : 'c\'est'} <b>${answer.replace(/^(Le|La|Un|Son|Les) /, (x) => x.toLowerCase())}</b>. ${good}`, lum: [] } };
}
// Toucher une phrase du texte, ou l'intertitre de la partie où chercher
function toucherBloc(t, { goal, phrase, partie, good, indice }) {
  return { goal, stage: page(t, { toucher: phrase ? 'phrases' : 'parties' }), touch: true, consigne: phrase ? 'Touche la phrase dans le texte.' : 'Touche un titre dans le texte.',
    answer: String(phrase ? phrases(t).findIndex((x) => x.includes(phrase)) : t.h.indexOf(partie)), hint: () => ({ html: indice }), good: { html: good, lum: [] } };
}

function poser(t, q, i) {
  const genre = q.etapes ? ranger : q.phrase || q.partie ? toucherBloc : q.goal ? choix : toucherMot;
  return { lire: page(t), ...genre(t, q, i) };
}
// Toutes les questions d'un texte se suivent : on ne change de texte qu'une fois fini.
// encore : après une erreur, une autre question sur le même texte plutôt qu'un nouveau texte à lire
export const lecture = (textes) => (pioche = []) => {
  if (!pioche.length) {
    const t = pick(textes);
    const Q = t.q.map((q, i) => poser(t, q, i)), pret = (q) => ({ ...q, say: q.goal, encore: () => pret(pick(Q)) });
    pioche.push(...(t.suivre ? Q.reverse() : shuffle(Q)).map(pret));
  }
  return pioche.pop();
};

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, textes, intro, ...lignes) => ({ id: `ce2-le-${id}`, chapter, emoji, title, subtitle, make: lecture(textes), intro,
  example: `<div class="ce2-fiche">${lignes.map((x) => `<span>${x}</span>`).join('')}</div>` });

export const LEVELS = [
  L('qui', 'reperes', '🦊', 'Qui est-ce ?', 'les personnages', T.QUI,
    'À la veillée, chacun lit une histoire. Prends ton temps ! Tu pourras <b>relire</b> le texte pendant les questions.',
    'Les <b>personnages</b> sont ceux qui vivent l\'histoire.', 'Demande-toi : <b>qui</b> parle ? <b>qui</b> agit ?'),
  L('ou', 'reperes', '🏕️', 'Où ça se passe ?', 'les lieux', T.OU,
    'Une histoire peut changer de <b>lieu</b>. Suis bien les personnages !',
    '<b>dans</b> la clairière', '<b>sous</b> les feuilles', '<b>au bord de</b> la mare'),
  L('quand', 'reperes', '🌙', 'À quel moment ?', 'l\'heure, le jour, la saison', T.QUAND,
    'Des petits mots disent <b>quand</b> les choses arrivent. Ouvre l\'œil !',
    '<b>Ce soir</b>, <b>lundi</b>, <b>en été</b>…', '<b>avant</b>, <b>pendant</b>, <b>après</b>', 'La <b>veille</b> : le jour d\'avant.'),
  L('avant', 'ordre', '⏳', 'Avant, après', 'd\'abord, ensuite, enfin', T.AVANT,
    'Dans une histoire, les choses arrivent l\'une <b>après</b> l\'autre. Cherche les mots qui montrent l\'ordre.',
    '<b>D\'abord</b> ➜ <b>ensuite</b> ➜ <b>enfin</b>', '<b>Pendant que</b> : en même temps.'),
  L('ranger', 'ordre', '🧩', 'Ranger l\'histoire', 'remettre les étapes dans l\'ordre', T.ORDRE,
    'Le vent a mélangé les étapes de l\'histoire ! <b>Touche-les dans l\'ordre</b>, de la première à la dernière.',
    'Si tu hésites, <b>relis</b> le début, le milieu et la fin.'),
  L('titre', 'ordre', '🏷️', 'Le bon titre', 'de quoi parle le texte ?', T.TITRES,
    'Ces textes ont perdu leur titre. Un bon titre dit de quoi parle <b>tout</b> le texte.',
    'Un petit détail ne fait pas un bon titre !'),
  L('il', 'reprises', '👆', 'Il ou elle ?', 'il, elle, ils', T.IL,
    'Pour ne pas répéter un nom, on écrit <b>il</b>, <b>elle</b>, <b>ils</b> ou <b>elles</b>. À toi de retrouver qui c\'est !',
    'Bao dort. <b>Il</b> ronfle.', '<b>Il</b> = Bao'),
  L('noms', 'reprises', '🎭', 'Un autre nom', 'le petit animal, la fillette…', T.NOMS,
    'Parfois, le même personnage est appelé <b>autrement</b>. Ne te laisse pas piéger !',
    'Lani mange une carotte. <b>La lapine</b> se régale.', '<b>La lapine</b> = Lani'),
  L('lui', 'reprises', '🪄', 'Le, lui, leur, y', 'les tout petits mots', T.LUI,
    'De tout petits mots remplacent aussi un nom : <b>le</b>, <b>la</b>, <b>lui</b>, <b>leur</b>, <b>y</b>…',
    'Koa a une balle. Il <b>la</b> lance.', '<b>la</b> = la balle'),
  L('deviner', 'devine', '🔦', 'Devine !', 'où, qui, quoi ?', E.DEVINER,
    'Un texte ne dit pas tout ! Avec quelques <b>indices</b>, tu peux deviner le reste.',
    'Lou ouvre son parapluie.', 'Tu devines : <b>il pleut</b> !'),
  L('ressentir', 'devine', '💛', 'Ce qu\'il ressent', 'joie, peur, colère…', E.RESSENTIR,
    'Regarde ce que font les personnages : tu sauras ce qu\'ils <b>ressentent</b>.',
    'Il saute partout ➜ <b>il est content</b>', 'Elle tremble ➜ <b>elle a peur</b>'),
  L('pourquoi', 'devine', '🤔', 'Pourquoi ?', 'trouver la raison', E.POURQUOI,
    'Quand quelque chose arrive, il y a une <b>raison</b>. Le texte la cache parfois un peu plus haut !',
    'Eva a froid. <b>Pourquoi ?</b> Elle a oublié son manteau.'),
  L('fiches', 'documents', '🦔', 'La fiche', 'trouver où chercher', E.FICHES,
    'Dans une fiche, chaque partie a un <b>titre</b>. Il te dit où chercher !',
    'Tu cherches ce que mange le renard ?', 'Va voir la partie <b>« Que mange-t-il ? »</b>.'),
  L('consignes', 'documents', '🥣', 'Recettes et règles', 'suivre les étapes', E.CONSIGNES,
    'Une recette ou une règle du jeu se lit <b>dans l\'ordre</b>, sans rien oublier.',
    'D\'abord : <b>de quoi ai-je besoin ?</b>', 'Ensuite : <b>que dois-je faire ?</b>'),
  L('affiches', 'documents', '📌', 'Affiches et messages', 'trouver une information', E.AFFICHES,
    'Pas besoin de tout relire ! Cherche seulement l\'<b>information</b> utile.',
    '<b>Où ? Quand ? Qui ? Combien ?</b>'),
  L('mysteres', 'enquete', '👻', 'Petits mystères', 'le gâteau, le fantôme', E.MYSTERES,
    'Voici une histoire plus longue. Lis-la jusqu\'au bout, puis mène l\'<b>enquête</b> !',
    'Observe les <b>indices</b> et ce que dit chacun.'),
  L('aventures', 'enquete', '🗺️', 'Aventures', 'sur la mer, dans la montagne', E.AVENTURES,
    'Pars à l\'aventure ! Les questions suivent l\'histoire, <b>du début à la fin</b>.',
    'Tu as oublié un détail ? <b>Relis</b>, c\'est permis !'),
  L('enquete', 'enquete', '🔍', 'La grande enquête', 'tous les indices comptent', E.ENQUETE,
    'C\'est la dernière veillée ! Utilise <b>tout</b> ce que tu as appris.',
    '<b>Qui, où, quand ? Pourquoi ?</b>', 'Et n\'oublie pas de lire <b>entre les lignes</b>.'),
];
