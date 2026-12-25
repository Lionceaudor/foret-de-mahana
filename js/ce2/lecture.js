// La Veillée des Lucioles (CE2) : lire et comprendre des textes. D'après le programme de français du cycle 2 (2024).
// On lit d'abord le texte seul, puis les questions arrivent, le texte toujours visible. Après une erreur, les lucioles
// éclairent les phrases à relire. Les textes sont dans textes.js, la page dans page.js, le moteur dans cp/game.js.
import { pick, shuffle } from '../cp/pics.js';
import { MARQUE, page } from './page.js';
import * as T from './textes.js';

export const CHAPTERS = [
  { id: 'reperes', emoji: '🏮', title: 'Qui, où, quand ?', subtitle: 'Personnages, lieu, moment' },
  { id: 'ordre', emoji: '👣', title: 'Dans l\'ordre', subtitle: 'Le fil de l\'histoire et son titre' },
  { id: 'reprises', emoji: '🔎', title: 'Qui est « il » ?', subtitle: 'De qui parle-t-on ?' },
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
function toucher(t, [indice, good], i) {
  const [, mot, answer] = [...t.p.join(' ').matchAll(MARQUE)][i];
  return { goal: `« ${mot} », c'est qui ou quoi ?`, stage: page(t, i), touch: true, consigne: 'Touche la réponse : un des mots soulignés.', answer,
    hint: () => ({ html: indice }), good: { html: `« ${mot} », ${/^[ld]es /i.test(answer) ? 'ce sont' : 'c\'est'} <b>${answer.replace(/^(Le|La|Un|Son|Les) /, (x) => x.toLowerCase())}</b>. ${good}`, lum: [] } };
}

const poser = (t, q, i) => ({ lire: page(t), ...(q.etapes ? ranger : q.goal ? choix : toucher)(t, q, i) });
// Toutes les questions d'un texte se suivent : on ne change de texte qu'une fois fini
const lecture = (textes) => (pioche = []) => {
  if (!pioche.length) {
    const t = pick(textes);
    pioche.push(...shuffle(t.q.map((q, i) => poser(t, q, i))));
  }
  const q = pioche.pop();
  return { ...q, say: q.goal };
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
];
