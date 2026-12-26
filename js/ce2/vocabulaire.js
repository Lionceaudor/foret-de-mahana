// L'Atelier du Caméléon (CE2) : le sens des mots. D'après le programme de français du cycle 2 (2024).
// Le caméléon garde sa toile, où se trouve le mot ; quand la réponse est donnée, il prend la couleur du mot.
// Les mots sont dans mots.js, le moteur dans cp/game.js.
import { pick, shuffle } from '../cp/pics.js';
import * as M from './mots.js';

export const CHAPTERS = [
  { id: 'prefixes', emoji: '🎨', title: 'Devant le mot', subtitle: 'Malheureux, refaire, impossible' },
  { id: 'familles', emoji: '🌳', title: 'La famille du mot', subtitle: 'Dent, dentiste, dentifrice' },
  { id: 'pareil', emoji: '⚖️', title: 'Pareil ou contraire', subtitle: 'Et du plus faible au plus fort' },
  { id: 'precis', emoji: '📖', title: 'Le mot précis', subtitle: 'Le bon mot et le dictionnaire' },
  { id: 'image', emoji: '🎭', title: 'Pour de vrai ou en image', subtitle: 'Sens propre et sens figuré' },
  { id: 'parler', emoji: '🗣️', title: 'À qui je parle\u00a0?', subtitle: 'Bouquin, livre ou ouvrage' },
];

const COULEURS = ['#ffcf4a', '#86c5f4', '#f7a3bd', '#ffa866', '#c4a6ee'];
const CAMELEON = `<svg class="cameleon" viewBox="0 0 220 122" preserveAspectRatio="xMidYMax" aria-hidden="true"><path d="M4 108 Q80 94 216 110" stroke="#8f5f35" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M10 106 Q80 93 206 107" stroke="#b98150" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M192 107 q14 -20 25 -14 q-4 17 -25 14Z" fill="#5fb878"/>
<g class="cameleon__trait" fill="none" stroke-linecap="round" stroke-width="13"><path d="M66 74 Q26 60 24 86 Q24 106 42 102 Q54 97 46 87 Q40 82 36 89" stroke-width="11"/><path d="M82 74 L68 88 L78 101"/><path d="M132 74 L144 88 L134 101"/></g>
<path class="cameleon__peau" d="M58 74 Q66 28 116 28 Q140 4 160 27 Q192 38 196 56 Q184 72 154 72 Q120 88 58 74Z"/>
<path d="M62 74 Q92 62 150 71 Q120 88 62 74Z" fill="#fff" opacity=".35"/><path d="M74 47 q6 -4 9 -10 M88 37 q6 -3 9 -9 M104 31 q6 -2 9 -8" stroke="#1d2b22" stroke-opacity=".28" stroke-width="4" stroke-linecap="round" fill="none"/>
<g fill="#fff" opacity=".5"><circle cx="88" cy="55" r="6"/><circle cx="107" cy="46" r="5"/><circle cx="116" cy="62" r="6.500"/><circle cx="133" cy="50" r="4"/></g>
<circle cx="157" cy="43" r="14" fill="#fff" opacity=".6"/><circle cx="159" cy="43" r="8.500" fill="#fff"/><circle cx="161" cy="43" r="5.500" fill="#2b2430"/><circle cx="163" cy="41" r="1.800" fill="#fff"/><path d="M170 63 Q183 65 191 57" stroke="#2b2430" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="174" cy="57" r="4.500" fill="#f2708c" opacity=".45"/></svg>`;
const toile = (html) => `<div class="atelier" style="--gagne:${pick(COULEURS)}">${CAMELEON}<div class="toile">${html}</div></div>`;

export const question = (goal, html, reste) => ({ goal, say: goal, stage: toile(html), ...reste });
export const choix = (ok, faux, html = (x) => x) => ({ answer: ok, options: shuffle([ok, ...faux]).map((key) => ({ key, html: html(key), correct: key === ok })) });
const ACCOLADES = /\{(.+)\}/; // dans une phrase : le mot en couleur
const enonce = (phrase) => `<p class="enonce">${phrase.replace(ACCOLADES, '<mark>$1</mark>')}</p>`;
export const majuscule = (s) => s[0].toUpperCase() + s.slice(1);

// ---------- Fabriquer un mot ----------

const RE = 'Le début « re » veut dire « encore une fois ».';
const PREFIXES = { re: 'le début « re » veut dire « encore une fois »', dé: 'le début « dé » dit le contraire', pré: 'le début « pré » veut dire « avant »', mal: 'le début « mal » veut dire « pas bien »' };
const essai = (mot, indice) => `<b>${majuscule(mot)}</b> ? ${M.EXISTE[mot] || indice}`;

function devant(goal, [bout, mot], bouts, indice, sens) {
  return question(goal, `<p class="fabrique"><span class="blank"></span>${mot}</p>`, { fill: bout, ...choix(bout, bouts.filter((x) => x !== bout), (x) => `${x}-`),
    hint: (x) => ({ html: essai(x + mot, indice(x)) }),
    good: { html: `<b>${bout}</b> + ${mot} = <b>${bout + mot}</b>. ${sens}` } });
}
export function contraire([bout, mot]) {
  return devant(`Fabrique le contraire de « ${mot} ».`, [bout, mot], ['dé', 're', 'mal', bout === 'mal' ? 'in' : bout], (x) => (x === 're' ? RE : 'Ça ne se dit pas. Essaie un autre début.'), `C'est le contraire de « ${mot} ».`);
}
export function verbe([bout, mot, sens]) {
  return devant(`Fabrique le mot qui veut dire : ${sens}.`, [bout, mot], Object.keys(PREFIXES), (x) => `Ici, ça ne va pas : ${PREFIXES[x]}.`, `Ici, ${PREFIXES[bout]}.`);
}
export function fin([mot, bout, sens, { bouts, pense }]) {
  return question(`Fabrique le mot qui veut dire : ${sens}.`, `<p class="fabrique">${mot}<span class="blank"></span></p>`, { fill: bout, ...choix(bout, bouts.filter((x) => x !== bout), (x) => `-${x}`),
    hint: (x) => ({ html: essai(mot + x, `Ça ne sonne pas bien. Pense à ${pense}.`) }),
    good: { html: `${mot} + <b>${bout}</b> = <b>${mot + bout}</b> : ${sens}.` } });
}

// ---------- Reconnaître ----------

export function sens([bout, suite, ok, ...faux]) {
  const mot = bout + suite;
  return question(`Que veut dire « ${mot} » ?`, `<p class="fabrique"><b class="bout">${bout}</b>${suite}</p>`, { ...choix(ok, faux),
    hint: () => ({ html: `Regarde les deux morceaux : <b>${bout}</b> et <b>${suite}</b>.` }), good: { html: `<b>${majuscule(mot)}</b> : ${ok}.` } });
}
export function cache([mot, dit, ok, ...faux]) {
  return question(`Quel mot est de la famille de « ${mot} » ?`, `<p class="fabrique">${mot}</p>`, { ...choix(ok, faux),
    hint: () => ({ html: `<b>${majuscule(mot)}</b>, c'est ${dit.replace(new RegExp(`${ok}[a-z]*`), '…')}.`.replace('….', '…') }), good: { html: `<b>${majuscule(mot)}</b> vient de <b>${ok}</b> : ${dit}.` } });
}
export function famille({ tete, rac, mots, intrus }) {
  const bouton = (mot, part, html = mot) => `<button class="pose" data-part="${part}"><span>${html}</span></button>`;
  const tous = shuffle([...shuffle(mots).slice(0, 4).map((x) => bouton(x, 'famille', x.replace(rac, '<u>$&</u>'))), ...shuffle(Object.keys(intrus)).slice(0, 2).map((x) => bouton(x, x))]);
  return question(`Touche les 4 mots de la famille de « ${tete} ».`, `<div class="poses">${tous.join('')}</div>`, { touch: true, tous: true, answer: 'famille', consigne: 'Attention, il y a 2 intrus !',
    hint: (x) => ({ html: `<b>${majuscule(x)}</b>${intrus[x].startsWith('c\'est') ? ',' : ''} ${intrus[x]}.` }),
    good: { html: `On retrouve <b>${rac}</b> dans chaque mot, et chaque mot a un lien avec <b>${tete}</b>.` } });
}
export const enPhrase = (goal, indice, good) => ([phrase, ok, ...faux]) => {
  const mot = phrase.match(ACCOLADES)[1];
  return question(goal, enonce(phrase), { ...choix(ok, faux), hint: () => ({ html: indice(mot) }), good: { html: good(mot, ok) } });
};

// ---------- Du plus faible au plus fort ----------

export const enEchelle = (goal, barreaux, premier, suivant, bravo) => (mots) => question(goal,
  `<ol class="echelle cp-cases">${barreaux.map((x) => `<li><small>${x}</small><b></b></li>`).join('')}</ol>`, {
    layout: 'three', variante: mots.join(), order: mots, answer: mots.join(' '), options: shuffle(mots).map((key) => ({ key, html: key })),
    hint: (_, i) => ({ html: i === 0 ? premier : suivant(mots[i - 1]) }), good: { html: bravo(mots) } });
const apres = (x) => `Lequel vient juste après « ${x} » ?`;
export const force = enEchelle('Range ces mots, du plus faible au plus fort.', ['un peu', 'beaucoup', 'énormément'], 'Commence par le plus faible des trois.', apres, (m) => `<b>${majuscule(m.join(', '))}</b> : c'est de plus en plus fort.`);
export const taille = enEchelle('Range ces mots, du plus petit au plus grand.', ['petit', 'moyen', 'grand'], 'Commence par le plus petit des trois.', apres, (m) => `<b>${majuscule(m.join(', '))}</b> : c'est de plus en plus grand.`);
const niveaux = enEchelle('Trois mots pour la même chose. À qui les dirais-tu ?', ['à un copain', 'à tout le monde', 'dans un beau texte'], 'Lequel n\'écrirais-tu jamais dans un devoir ?', () => 'Lequel entends-tu partout, même en classe ?',
  ([a, b, c]) => `<b>${majuscule(a)}</b> est familier, <b>${b}</b> est courant, <b>${c}</b> est soutenu.`);

// ---------- Le mot précis ----------

export function etiquette([ok, faux, mots]) {
  const [a, b, c] = shuffle(mots);
  return question('Quelle étiquette va avec ces trois mots ?', `<span class="blank"></span><p class="fiches">${[a, b, c].map((x) => `<span>${x}</span>`).join('')}</p>`, { fill: ok, ...choix(ok, faux),
    hint: () => ({ html: 'Cherche un mot qui les réunit <b>tous les trois</b>.' }), good: { html: `<b>${majuscule(ok)}</b> : c'est le mot général. ${majuscule(a)}, ${b} et ${c} sont plus précis.` } });
}
export function dico([[mot, nature, sens], phrase, ok]) {
  return question(`Que veut dire « ${mot} » dans cette phrase ?`, `${enonce(phrase)}<div class="dico"><p><b>${mot}</b> <i>${nature}</i></p>${sens.map((x, i) => `<button class="pose" data-part="${i}"><b>${i + 1}</b><span>${x}</span></button>`).join('')}</div>`, {
    touch: true, answer: String(ok), consigne: 'Touche le bon sens : 1, 2 ou 3.',
    hint: () => ({ html: `Remplace « ${mot} » par chaque sens. Avec lequel la phrase est-elle logique ?` }), good: { html: `C'est le sens <b>${ok + 1}</b>. Un même mot peut avoir plusieurs sens.` } });
}
function pageDico([debut, fin, ok, ...faux]) {
  return question('Quel mot trouves-tu sur cette page ?', `<div class="dico dico--page"><p><b>${debut}</b><b>${fin}</b></p>${'<i></i>'.repeat(4)}</div>`, { ...choix(ok, faux),
    hint: () => ({ html: `Il se range <b>entre</b> « ${debut} » et « ${fin} ». Regarde aussi la 2<sup>e</sup> et la 3<sup>e</sup> lettre.` }), good: { html: `${majuscule(debut)}, <b>${ok}</b>, ${fin} : c'est l'ordre de l'alphabet.` } });
}

// ---------- Pour de vrai ou en image ----------

export function image([phrase, dit, enImage]) {
  const [ok, faux] = enImage ? ['en image', 'pour de vrai'] : ['pour de vrai', 'en image'];
  return question('Le mot en couleur parle-t-il pour de vrai, ou en image ?', enonce(phrase), { layout: 'two', ...choix(ok, [faux]), hint: () => ({}), good: { html: `C'est <b>${ok}</b> : ${dit}.` } });
}
function comparaison([adj, ok, ...faux]) {
  return question('Complète l\'expression.', `<p class="enonce">${majuscule(adj)} comme <span class="blank"></span></p>`, { fill: ok, ...choix(ok, faux),
    hint: () => ({ html: `Qu'est-ce qui est vraiment très ${adj} ?` }), good: { html: `<b>${majuscule(adj)} comme ${ok}</b> : très ${adj}.` } });
}

// ---------- À qui je parle ? ----------

export function situation([qui, quoi, proche, ok, ...faux]) {
  return question('Que dirais-tu ?', `<p class="enonce">${qui}</p><p>${quoi}</p>`, { layout: 'one', ...choix(ok, faux),
    hint: () => ({ html: proche ? 'C\'est quelqu\'un que tu connais très bien !' : 'Est-ce que tu parlerais comme ça à un adulte que tu connais peu ?' }),
    good: { html: proche ? 'À quelqu\'un de <b>proche</b>, on parle avec des mots simples.' : 'À quelqu\'un qu\'on connaît peu, on parle avec des mots <b>polis</b>.' } });
}

// ---------- Niveaux ----------

// Chaque mot ne sert qu'une fois par manche : la pioche garde ceux qui restent
export const tirer = (liste, poser) => (pioche = []) => {
  if (!pioche.length) pioche.push(...shuffle(liste));
  return poser(pioche.pop());
};
const L = (id, chapter, emoji, title, subtitle, liste, poser, intro, ...lignes) => ({ id: `ce2-vo-${id}`, chapter, emoji, title, subtitle, make: tirer(liste, poser), intro,
  example: `<div class="ce2-fiche">${lignes.map((x) => `<span>${x}</span>`).join('')}</div>` });

export const LEVELS = [
  L('contraire', 'prefixes', '🙃', 'Le contraire', 'mal-, in-, im-, ir-', M.CONTRAIRES_PREFIXE, contraire,
    'Le caméléon change de couleur, et les mots changent de sens ! Ajoute un petit morceau <b>devant</b> le mot, et il dit le <b>contraire</b>.',
    'heureux ➜ <b>mal</b>heureux', 'visible ➜ <b>in</b>visible', 'possible ➜ <b>im</b>possible'),
  L('refaire', 'prefixes', '🔁', 'Refaire, défaire', 're-, dé-, pré-, mal-', M.VERBES_PREFIXE, verbe,
    'Chaque petit morceau a son <b>sens</b>. Choisis le bon !',
    '<b>re</b>faire : faire encore une fois', '<b>dé</b>faire : faire le contraire', '<b>pré</b>voir : voir avant', '<b>mal</b>traiter : traiter mal'),
  L('sens', 'prefixes', '🧩', 'Que veut-il dire\u00a0?', 'comprendre un mot nouveau', M.SENS_PREFIXE, sens,
    'Tu ne connais pas un mot ? <b>Coupe-le en morceaux</b>, et tu devineras son sens.',
    '<b>in</b> + cassable', 'qu\'on <b>ne peut pas</b> casser'),
  L('famille', 'familles', '👨‍👩‍👧', 'Les mots cousins', 'trouver la famille', M.FAMILLES, famille,
    'Les mots d\'une même famille ont un <b>morceau en commun</b>, et ils parlent de la <b>même chose</b>. Gare aux intrus !',
    '<b>terr</b>ain, en<b>terr</b>er, <b>terr</b>asse', 'Mais pas « terrible » : il ne parle pas de la terre.'),
  L('fin', 'familles', '🧑‍🌾', 'Au bout du mot', '-iste, -ier, -nette, -eux…', M.SUFFIXES.flatMap((s) => s.mots.map((x) => [...x, s])), fin,
    'Cette fois, le petit morceau s\'ajoute <b>à la fin</b>. Il fabrique un métier, un petit, un endroit…',
    'fleur ➜ fleur<b>iste</b>', 'maison ➜ maison<b>nette</b>', 'danger ➜ danger<b>eux</b>'),
  L('cache', 'familles', '🔎', 'Le mot caché', 'de quel mot vient-il ?', M.CACHES, cache,
    'Dans un long mot se cache souvent un mot <b>plus court</b> que tu connais.',
    '<b>plum</b>age', 'toutes les <b>plumes</b> d\'un oiseau'),
  L('synonymes', 'pareil', '👯', 'Presque pareil', 'les synonymes', M.SYNONYMES, enPhrase('Trouve un synonyme du mot en couleur.',
    (x) => `Mets chaque réponse à la place de « ${x} ». Laquelle garde le même sens ?`, (x, ok) => `<b>${majuscule(x)}</b> et <b>${ok}</b> veulent dire presque la même chose.`),
    'Deux mots qui veulent dire presque la même chose sont des <b>synonymes</b>.',
    'joli = <b>beau</b>', 'bondir = <b>sauter</b>'),
  L('contraires', 'pareil', '↔️', 'Tout le contraire', 'les contraires', M.CONTRAIRES, enPhrase('Quel mot dit le contraire du mot en couleur ?',
    () => 'On cherche le <b>contraire</b>, pas un mot qui veut dire pareil.', (x, ok) => `Le contraire de « ${x} », c'est <b>${ok}</b>.`),
    'Certains <b>contraires</b> ne se ressemblent pas du tout. Attention aux pièges !',
    'chaud ➜ <b>froid</b>', 'entrer ➜ <b>sortir</b>'),
  L('echelle', 'pareil', '🌡️', 'De plus en plus fort', 'crainte, peur, épouvante', [...M.FORCE, ...M.TAILLE], (mots) => (M.TAILLE.includes(mots) ? taille : force)(mots),
    'Certains mots parlent de la même chose, mais l\'un est <b>plus fort</b> que l\'autre. Range-les !',
    'tiède ➜ <b>chaud</b> ➜ <b>brûlant</b>'),
  L('etiquette', 'precis', '🏷️', 'La bonne étiquette', 'du mot précis au mot général', M.ETIQUETTES, etiquette,
    'Certains mots en réunissent beaucoup d\'autres : ce sont des mots <b>généraux</b>.',
    'un chat, un lion, un ours', 'ce sont des <b>animaux</b>'),
  L('page', 'precis', '📚', 'La bonne page', 'chercher dans le dictionnaire', M.PAGES, pageDico,
    'En haut d\'une page de dictionnaire, on lit le <b>premier</b> et le <b>dernier</b> mot de la page. Les autres sont rangés entre les deux.',
    '<b>arbre</b> … <b>avion</b>', 'Tu y trouves <b>atelier</b>, mais pas «\u00a0animal\u00a0».'),
  L('dico', 'precis', '📖', 'Un mot, plusieurs sens', 'lire le dictionnaire', M.DICO.flatMap((d) => d[3].map((phrase, i) => [d, phrase, i])), dico,
    'Un même mot peut avoir <b>plusieurs sens</b>. Le dictionnaire les donne tous, avec un numéro. La phrase t\'aide à choisir !',
    '<b>1.</b> une <b>souris</b> grise', '<b>2.</b> la <b>souris</b> de l\'ordinateur'),
  L('image', 'image', '🎈', 'Vrai ou en image ?', 'sens propre, sens figuré', M.PROPRE_FIGURE.flatMap(([f, dit, v, dit2]) => [[f, dit, true], [v, dit2, false]]), image,
    'Parfois, un mot ne dit pas les choses pour de vrai : il fait une <b>image</b> dans ta tête.',
    'dévorer un gâteau : <b>pour de vrai</b>', 'dévorer un livre : <b>en image</b>'),
  L('expressions', 'image', '🐱', 'Drôles d\'expressions', 'donner sa langue au chat', M.EXPRESSIONS, enPhrase('Que veut dire cette phrase ?',
    () => 'Ce n\'est pas pour de vrai : c\'est une <b>image</b> !', (x, ok) => `« ${majuscule(x)} » : c'est une image. <b>${ok}</b>`),
    'On ne peut pas comprendre une <b>expression</b> mot à mot. Elle a un sens bien à elle !',
    '« J\'ai un petit creux »', 'veut dire : <b>j\'ai un peu faim</b>'),
  L('comme', 'image', '🦊', 'Rusé comme…', 'les comparaisons', M.COMPARAISONS, comparaison,
    'Pour dire « très rusé », on peut <b>comparer</b> avec un animal ou un objet.',
    'dormir comme <b>un loir</b>', 'frais comme <b>une rose</b>'),
  L('qui', 'parler', '🙋', 'Que dirais-tu\u00a0?', 'à un copain, à la directrice…', M.SITUATIONS, situation,
    'On ne parle pas à la directrice comme à son meilleur copain ! Choisis les mots selon la <b>personne</b>.',
    'À un copain : <b>Salut !</b>', 'À la directrice : <b>Bonjour, Madame.</b>'),
  L('courant', 'parler', '🏫', 'En classe', 'du mot familier au mot courant', M.FAMILIERS, enPhrase('Ce mot en couleur est familier. Quel mot dire en classe ?',
    (x) => `Mets chaque réponse à la place de « ${x} ». Laquelle garde le même sens ?`, (x, ok) => `« ${majuscule(x)} » se dit entre copains. En classe, on dit <b>${ok}</b>.`),
    'Un mot <b>familier</b> se dit entre copains. En classe ou dans un devoir, on choisit un mot <b>courant</b>.',
    'rigoler ➜ <b>rire</b>', 'un gosse ➜ <b>un enfant</b>'),
  L('niveaux', 'parler', '👑', 'Trois façons de dire', 'familier, courant, soutenu', M.NIVEAUX, niveaux,
    'Dans un beau texte, on trouve aussi des mots <b>soutenus</b>, plus rares et très soignés.',
    'un gosse : <b>familier</b>', 'un enfant : <b>courant</b>', 'un bambin : <b>soutenu</b>'),
];
