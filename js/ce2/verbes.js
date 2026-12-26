// Le Jardin des Verbes (conjugaison CE2) : présent, futur, imparfait, passé composé.
// D'après le programme de français du cycle 2 (2024), attendus du CE2 : être, avoir, verbes en -er,
// aller, dire, faire, partir, pouvoir, prendre, venir, voir, vouloir. Les questions passent par le moteur du CP (cp/game.js).
import { pick, shuffle } from '../cp/pics.js';

export const CHAPTERS = [
  { id: 'temps', emoji: '🕰️', title: 'Hier, aujourd\'hui, demain', subtitle: 'Le verbe, le sujet et le temps' },
  { id: 'present', emoji: '🌱', title: 'Le présent', subtitle: 'Ce qui se passe maintenant' },
  { id: 'futur', emoji: '🌳', title: 'Le futur', subtitle: 'Ce qui se passera plus tard' },
  { id: 'imparfait', emoji: '🍂', title: 'L\'imparfait', subtitle: 'Ce qui se passait autrefois' },
  { id: 'passe-compose', emoji: '🌰', title: 'Le passé composé', subtitle: 'Ce qui s\'est passé' },
  { id: 'melange', emoji: '🦋', title: 'Tout mélangé', subtitle: 'Choisir le bon temps' },
];

// ---------- Les verbes ----------
// p : présent (je, tu, il, nous, vous, ils) · f : radical du futur · i : radical de l'imparfait
// pc : participe passé · etre : passé composé avec être (le participe s'accorde) · c : la suite de la phrase
const IRR = {
  être: { p: 'suis es est sommes êtes sont', f: 'ser', i: 'ét', pc: 'été', c: 'dans le jardin' },
  avoir: { p: 'ai as a avons avez ont', f: 'aur', i: 'av', pc: 'eu', c: 'un vélo rouge' },
  aller: { p: 'vais vas va allons allez vont', f: 'ir', i: 'all', pc: 'allé', etre: true, c: 'à la piscine' },
  dire: { p: 'dis dis dit disons dites disent', f: 'dir', i: 'dis', pc: 'dit', c: 'bonjour à Mahana' },
  faire: { p: 'fais fais fait faisons faites font', f: 'fer', i: 'fais', pc: 'fait', c: 'un gâteau' },
  partir: { p: 'pars pars part partons partez partent', f: 'partir', i: 'part', pc: 'parti', etre: true, c: 'en vacances' },
  pouvoir: { p: 'peux peux peut pouvons pouvez peuvent', f: 'pourr', i: 'pouv', pc: 'pu', c: 'grimper aux arbres' },
  prendre: { p: 'prends prends prend prenons prenez prennent', f: 'prendr', i: 'pren', pc: 'pris', c: 'le bus' },
  venir: { p: 'viens viens vient venons venez viennent', f: 'viendr', i: 'ven', pc: 'venu', etre: true, c: 'à la fête' },
  voir: { p: 'vois vois voit voyons voyez voient', f: 'verr', i: 'voy', pc: 'vu', c: 'un écureuil' },
  vouloir: { p: 'veux veux veut voulons voulez veulent', f: 'voudr', i: 'voul', pc: 'voulu', c: 'une glace' },
};
// Verbes en -er sans piège d'orthographe (pas de -ger, -cer, -yer…)
const ER = {
  chanter: 'une chanson', jouer: 'au ballon', danser: 'dans le salon', dessiner: 'un dragon', regarder: 'les étoiles',
  écouter: 'de la musique', aimer: 'les fraises', sauter: 'dans les flaques', parler: 'avec Mahana',
};
const VERBS = { ...IRR };
for (const [inf, c] of Object.entries(ER)) {
  const r = inf.slice(0, -2);
  VERBS[inf] = { p: ['e', 'es', 'e', 'ons', 'ez', 'ent'].map((t) => r + t).join(' '), f: inf, i: r, pc: `${r}é`, c };
}
for (const v of Object.values(VERBS)) v.p = v.p.split(' ');

const TENSES = ['present', 'futur', 'imparfait', 'passe-compose'];
const NAME = { present: 'présent', futur: 'futur', imparfait: 'imparfait', 'passe-compose': 'passé composé' };
const au = (t) => (t === 'imparfait' ? 'à l\'imparfait' : `au ${NAME[t]}`);
const le = (t) => (t === 'imparfait' ? 'l\'imparfait' : `le ${NAME[t]}`);
const END = { futur: ['ai', 'as', 'a', 'ons', 'ez', 'ont'], imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'] };
const WHEN = { present: 'présent', futur: 'futur', imparfait: 'passé', 'passe-compose': 'passé' };
export const MARKERS = {
  present: ['Aujourd\'hui', 'Maintenant', 'En ce moment'],
  futur: ['Demain', 'Plus tard', 'L\'été prochain'],
  imparfait: ['Autrefois', 'Avant', 'Il y a longtemps'],
  'passe-compose': ['Hier', 'Hier soir', 'La semaine dernière'],
};

// Personnes : 0 je, 1 tu, 2 il/elle, 3 nous, 4 vous, 5 ils/elles. g : genre pour l'accord avec être (? : on ne sait pas)
const WHO = ['je', 'tu', 'il, elle', 'nous', 'vous', 'ils, elles'];
const SUBJECTS = [
  ['je', 0, '?'], ['tu', 1, '?'], ['il', 2, 'm'], ['elle', 2, 'f'], ['nous', 3, '?'], ['vous', 4, '?'], ['ils', 5, 'm'], ['elles', 5, 'f'],
  ['Léa', 2, 'f'], ['Tom', 2, 'm'], ['le lapin', 2, 'm'], ['les oiseaux', 5, 'm'], ['Léa et Zoé', 5, 'f'],
].map(([s, n, g]) => ({ s, n, g }));

// La forme conjuguée, ex. form('aller', 'passe-compose', 5, 'f') → « sont allées »
export function form(inf, tense, n, g = 'm') {
  const v = VERBS[inf];
  if (tense === 'present') return v.p[n];
  if (tense === 'futur') return v.f + END.futur[n];
  if (tense === 'imparfait') return v.i + END.imparfait[n];
  const aux = v.etre ? VERBS.être.p[n] : VERBS.avoir.p[n];
  const plural = n >= 3;
  const accord = !v.etre ? '' : g === '?' ? (plural ? '(e)s' : '(e)') : (g === 'f' ? 'e' : '') + (plural ? 's' : '');
  return `${aux} ${v.pc}${accord}`;
}

const cap = (s) => s[0].toUpperCase() + s.slice(1);
// « je » devant une voyelle devient « j' »
const subj = (S, verb) => (S.s === 'je' && /^[aeiouéèêh]/.test(verb) ? 'j\'' : `${S.s} `);
// Le sujet tel qu'on le dit à l'enfant : « Léa (= elle) »
const subjName = (S) => (S.n === 0 || S.n === 1 || S.n === 3 || S.n === 4 || /^(il|elle|ils|elles)$/.test(S.s) ? S.s : `${S.s} (= ${S.g === 'f' ? (S.n === 2 ? 'elle' : 'elles') : (S.n === 2 ? 'il' : 'ils')})`);
// shown : ce qu'on affiche à la place du verbe (un trou, un verbe souligné)
const sentence = (marker, S, verb, c, shown = verb) => {
  const start = subj(S, verb);
  return `${marker ? `${marker}, ` : ''}${marker ? start : cap(start)}${shown} ${c}.`;
};
const BLANK = '<span class="blank">?</span>';
const html = (s) => `<div class="cp-sentence ce2-sentence">${s}</div>`;
const opt = (k, correct) => ({ key: k, html: `<span class="cp-word cp-word--opt">${k}</span>`, correct });

// ---------- Conjuguer : la bonne personne ----------
// Les 3 pièges sont les formes du même verbe, au même temps, à d'autres personnes
export function conjuguer(tense, verbs) {
  return () => {
    const inf = pick(verbs), S = pick(SUBJECTS);
    const ans = form(inf, tense, S.n, S.g);
    const others = shuffle([0, 1, 2, 3, 4, 5].map((n) => form(inf, tense, n, S.g)))
      .filter((x, i, a) => x !== ans && a.indexOf(x) === i).slice(0, 3);
    const marker = pick(MARKERS[tense]);
    const full = sentence(marker, S, ans, VERBS[inf].c);
    const tip = END[tense] ? `<br>${cap(au(tense))}, ça finit toujours par <b>-${END[tense].join(', -')}</b>.`
      : tense === 'passe-compose' ? `<br>Au passé composé : <b>${VERBS[inf].etre ? 'être' : 'avoir'}</b> + <b>${VERBS[inf].pc}</b>.` : '';
    return {
      say: `Conjugue le verbe ${inf} ${au(tense)}. ${full}`,
      goal: `Conjugue <b>${inf}</b> ${au(tense)}.`,
      stage: html(sentence(marker, S, ans, VERBS[inf].c, BLANK)),
      layout: '',
      options: shuffle([ans, ...others]).map((k) => opt(k, k === ans)),
      answer: ans, fill: ans,
      good: { html: `<b>${full}</b>`, say: full },
      hint: (k) => {
        const who = WHO.filter((_, n) => form(inf, tense, n, S.g) === k).join(' ou ');
        return { html: `« ${k} », c'est avec <b>${who}</b>.<br>Ici, le sujet est <b>${subjName(S)}</b>.${tip}` };
      },
    };
  };
}

// ---------- Choisir le bon temps (même personne, 3 temps) ----------
// Un seul temps du passé à la fois : « Hier, je chantais » serait juste aussi.
export const bonTemps = (verbs) => () => {
  const tense = pick(TENSES), inf = pick(verbs), S = pick(SUBJECTS);
  const past = tense === 'imparfait' || tense === 'passe-compose' ? tense : pick(['imparfait', 'passe-compose']);
  const marker = pick(MARKERS[tense]);
  const forms = ['present', 'futur', past].map((t) => [t, form(inf, t, S.n, S.g)]);
  const ans = form(inf, tense, S.n, S.g);
  const full = sentence(marker, S, ans, VERBS[inf].c);
  return {
    say: `Choisis le bon temps. ${full}`,
    goal: `${marker}… quel temps choisir ?`,
    stage: html(sentence(marker, S, ans, VERBS[inf].c, BLANK)),
    layout: '',
    options: shuffle(forms).map(([, k]) => opt(k, k === ans)),
    answer: ans, fill: ans,
    good: { html: `<b>${full}</b><br><small>${marker} : c'est ${le(tense)}.</small>`, say: full },
    hint: () => ({ html: `<b>${marker}</b> : ça se passe ${tense === 'present' ? 'maintenant' : tense === 'futur' ? 'plus tard, dans le <b>futur</b>' : 'avant, dans le <b>passé</b>'}.` }),
  };
};

// ---------- Hier, aujourd'hui, demain ----------

const SIMPLE = ['present', 'futur', 'imparfait'];

// « peut grimper » : deux verbes, alors sans pouvoir
export const trouverVerbe = (verbs) => () => {
  const tense = pick(SIMPLE), inf = pick(verbs);
  const S = pick(SUBJECTS.filter((x) => x.s[0] === x.s[0].toUpperCase() || x.s.includes(' '))); // un nom, pas un pronom
  const ans = form(inf, tense, S.n);
  const c = VERBS[inf].c, words = c.split(' ');
  const full = sentence('', S, ans, c);
  const choices = [ans, S.s.split(' ').pop(), words[words.length - 1], words[0]].filter((x, i, a) => a.indexOf(x) === i);
  const others = SIMPLE.filter((t) => t !== tense).map((t) => form(inf, t, S.n));
  return {
    say: `Trouve le verbe. ${full}`,
    goal: 'Quel est le <b>verbe</b> ?',
    stage: html(full),
    layout: choices.length === 3 ? 'three' : '',
    options: shuffle(choices).map((k) => opt(k, k === ans)),
    answer: ans,
    good: { html: `Le verbe, c'est <b>${ans}</b> (verbe <b>${inf}</b>).`, say: `Le verbe, c'est ${ans}. Le verbe ${inf}.` },
    hint: () => ({ html: `Le verbe change quand on change de moment : essaie de dire la phrase avec « hier » ou « demain ». Le mot qui change, c'est le verbe ! <small>(${others.join(', ')}…)</small>` }),
  };
};

export const quelMoment = (verbs) => () => {
  const tense = pick(TENSES), inf = pick(verbs), S = pick(SUBJECTS);
  const marker = Math.random() < 0.5 ? pick(MARKERS[tense]) : '';
  const verb = form(inf, tense, S.n, S.g);
  const full = sentence(marker, S, verb, VERBS[inf].c, `<u>${verb}</u>`);
  const ans = WHEN[tense];
  const label = { passé: '⏪ passé', présent: '▶️ présent', futur: '⏩ futur' };
  return {
    say: `Quand se passe l'action ? ${full}`,
    goal: 'Quand se passe l\'action ?',
    stage: html(full),
    layout: 'three',
    options: ['passé', 'présent', 'futur'].map((k) => ({ key: k, html: `<span class="cp-word cp-word--opt">${label[k]}</span>`, correct: k === ans })),
    answer: ans,
    good: { html: `<b>${verb}</b> : c'est ${le(tense)}, ${ans === 'passé' ? 'dans le passé' : ans === 'futur' ? 'plus tard' : 'maintenant'}.`, say: `${verb} : c'est ${le(tense)}.` },
    hint: () => ({ html: `Ajoute « hier », « maintenant » ou « demain » devant la phrase : lequel sonne juste ?` }),
  };
};

// Remplacer le sujet par un pronom
const NOUNS = [
  ['Léa', 'elle'], ['Tom', 'il'], ['le lapin', 'il'], ['la tortue', 'elle'],
  ['Léa et Zoé', 'elles'], ['Tom et Léo', 'ils'], ['Léa et Tom', 'ils'], ['les oiseaux', 'ils'], ['les fourmis', 'elles'],
  ['Tom et moi', 'nous'], ['toi et moi', 'nous'], ['toi et Léa', 'vous'],
];
function pronom() {
  const [noun, ans] = pick(NOUNS);
  const n = { il: 2, elle: 2, nous: 3, vous: 4, ils: 5, elles: 5 }[ans];
  const inf = pick(Object.keys(ER));
  const verb = form(inf, 'present', n), c = VERBS[inf].c;
  const choices = [ans, ...shuffle(['il', 'elle', 'ils', 'elles', 'nous', 'vous'].filter((x) => x !== ans)).slice(0, 3)];
  const why = ans === 'nous' ? 'Avec <b>moi</b> dedans, on dit <b>nous</b>.'
    : ans === 'vous' ? 'Toi et quelqu\'un d\'autre : on dit <b>vous</b>.'
      : n === 2 ? 'Un seul : <b>il</b> ou <b>elle</b>.'
        : 'Plusieurs : <b>ils</b> ou <b>elles</b>. S\'il y a au moins un garçon, on dit <b>ils</b>.';
  return {
    say: `Remplace ${noun} par un pronom. ${cap(noun)} ${verb} ${c}.`,
    goal: `Remplace <b>${noun}</b> par un petit mot.`,
    stage: html(`<s>${cap(noun)}</s> ${verb} ${c}.<br><span class="blank">?</span> ${verb} ${c}.`),
    layout: '',
    options: shuffle(choices).map((k) => opt(k, k === ans)),
    answer: ans, fill: cap(ans),
    good: { html: `<b>${cap(ans)} ${verb} ${c}.</b>`, say: `${cap(ans)} ${verb} ${c}.` },
    hint: () => ({ html: why }),
  };
}

// ---------- Les tableaux des leçons ----------

const PERSONS = WHO.map((w, n) => [w, n, n === 2 || n === 5 ? 'm' : '?']);
// Avec être, le participe s'accorde : on sépare il / elle et ils / elles
const PERSONS_ETRE = SUBJECTS.slice(0, 8).map(({ s, n, g }) => [s, n, g]);
export function table(inf, tense) {
  const persons = tense === 'passe-compose' && VERBS[inf].etre ? PERSONS_ETRE : PERSONS;
  const rows = persons.map(([who, n, g]) => {
    const v = form(inf, tense, n, g);
    const w = n === 0 && /^[aeiouéèêh]/.test(v) ? 'j\'' : `${who} `;
    return `<span>${w}<b>${v}</b></span>`;
  });
  return `<div class="ce2-table"><h3>${inf}</h3>${rows.join('')}</div>`;
}
export const tables = (tense, verbs) => `<div class="ce2-tables">${verbs.map((v) => table(v, tense)).join('')}</div>`;

// ---------- Niveaux ----------

const L = (id, chapter, emoji, title, subtitle, make, intro, example = '') => ({ id: `ce2-cj-${id}`, chapter, emoji, title, subtitle, make, intro, example });
export const ER_LIST = Object.keys(ER);
const GROUPS = [
  ['etre-avoir', '⭐', 'Être et avoir', 'les deux verbes les plus utiles', ['être', 'avoir']],
  ['er', '🎵', 'Les verbes en -\u2060er', 'chanter, jouer, danser…', ER_LIST],
  ['aller-faire', '🎒', 'Aller, faire, dire', 'des verbes qui n\'en font qu\'à leur tête', ['aller', 'faire', 'dire']],
  ['venir-voir', '🔭', 'Venir, voir, prendre…', 'et partir, pouvoir, vouloir', ['venir', 'partir', 'prendre', 'pouvoir', 'voir', 'vouloir']],
];
export const INTRO = {
  present: 'Le <b>présent</b>, c\'est ce qui se passe <b>maintenant</b>.',
  futur: 'Le <b>futur</b>, c\'est ce qui se passera <b>plus tard</b>. Les terminaisons sont toujours les mêmes : <b>-ai, -as, -a, -ons, -ez, -ont</b>.',
  imparfait: 'L\'<b>imparfait</b> raconte ce qui se passait <b>autrefois</b>. Terminaisons : <b>-ais, -ais, -ait, -ions, -iez, -aient</b>.',
  'passe-compose': 'Le <b>passé composé</b> a deux morceaux : <b>avoir</b> (ou <b>être</b>) au présent + le participe passé : <b>j\'ai chanté</b>.',
};
export const EXTRA = {
  'present-er': 'Avec les verbes en -er : <b>-e, -es, -e, -ons, -ez, -ent</b>. Le -ent de « ils chantent » ne s\'entend pas !',
  'futur-er': 'Pour les verbes en -er, on garde tout le verbe : <b>chanter</b> + <b>ai</b> = je chanter<b>ai</b>.',
  'imparfait-er': 'Les terminaisons <b>-ais, -ait, -aient</b> se prononcent pareil : regarde bien le sujet !',
  'passe-compose-er': 'Les verbes en -er font leur participe en <b>-é</b> : chanté, joué, dansé.',
  'passe-compose-aller-faire': '<b>Aller</b> se conjugue avec <b>être</b> : « elle est allé<b>e</b> » s\'accorde avec le sujet.',
  'passe-compose-venir-voir': '<b>Venir</b> et <b>partir</b> vont avec <b>être</b> : « ils sont venu<b>s</b> ».',
  'futur-venir-voir': 'Attention : je <b>viendrai</b>, je <b>verrai</b>, je <b>pourrai</b>, je <b>voudrai</b>.',
  'futur-aller-faire': 'Attention : j\'<b>irai</b>, je <b>ferai</b>.',
};

export const LEVELS = [
  L('verbe', 'temps', '🔎', 'Trouver le verbe', 'le mot qui dit l\'action', trouverVerbe(Object.keys(VERBS).filter((v) => v !== 'pouvoir')),
    'Le <b>verbe</b> dit ce qu\'on fait. Pour le trouver, change de moment : « Léa <b>chante</b> », « hier, Léa <b>chantait</b> ». Le mot qui change, c\'est le verbe !',
    html('Léa <u>chante</u> une chanson.')),
  L('pronom', 'temps', '👥', 'Qui fait l\'action ?', 'remplacer le sujet par il, elle, nous…', pronom,
    'Le <b>sujet</b> fait l\'action. On peut le remplacer par un petit mot : <b>Léa</b> → <b>elle</b>, <b>Tom et moi</b> → <b>nous</b>.',
    html('<s>Léa et Tom</s> → <b>ils</b> jouent.')),
  L('moment', 'temps', '🕰️', 'Passé, présent ou futur ?', 'quand se passe l\'action', quelMoment(Object.keys(VERBS)),
    'Hier, c\'est le <b>passé</b> ⏪. Maintenant, c\'est le <b>présent</b> ▶️. Demain, c\'est le <b>futur</b> ⏩. Le verbe change selon le moment !',
    html('Hier, je <u>chantais</u>.<br>Maintenant, je <u>chante</u>.<br>Demain, je <u>chanterai</u>.')),
  ...TENSES.flatMap((t) => GROUPS.map(([g, emoji, title, subtitle, verbs]) =>
    L(`${t}-${g}`, t, emoji, title, subtitle, conjuguer(t, verbs),
      `${INTRO[t]}${EXTRA[`${t}-${g}`] ? `<br>${EXTRA[`${t}-${g}`]}` : ''}`,
      tables(t, g === 'er' ? ['chanter'] : verbs.slice(0, 3))))),
  L('bon-temps', 'melange', '🦋', 'Le bon temps', 'hier, maintenant ou demain ?', bonTemps(Object.keys(VERBS)),
    'Lis bien le début de la phrase : <b>hier</b>, <b>maintenant</b>, <b>demain</b>… Il te dit quel temps choisir !'),
];
