// L'orthographe de la Ruche des Phrases (CE2) : les accords, les mots qui se ressemblent, écrire sans faute.
import { pick, shuffle } from '../cp/pics.js';

// ---------- Outils communs à toute la Ruche ----------

export const BLANK = '<span class="blank">?</span>';
export const html = (s) => `<div class="cp-sentence ce2-sentence">${s}</div>`;
export const word = (s) => `<span class="cp-word cp-word--opt">${s}</span>`;
export const choix = (ok, wrong) => shuffle([ok, ...wrong]).map((k) => ({ key: k, html: word(k), correct: k === ok }));
export const cap = (s) => s[0].toUpperCase() + s.slice(1);
// Le CE2 lit seul : rien à dire à voix haute
export const Q = (q) => ({ say: '', ...q, good: { html: q.good, say: '' }, hint: (...a) => ({ html: q.hint(...a) }) });
export const melange = (...makes) => () => pick(makes)();

// ---------- Les accords ----------

// Des mots rangés par règle : [l'indice, [mot de départ, bonne réponse, deux erreurs], …]
export const NOMS_F = [
  ['Beaucoup de noms en <b>-teur</b> font <b>-trice</b> au féminin.', ['lecteur', 'lectrice', 'lecteuse', 'lecteure'], ['directeur', 'directrice', 'directeuse', 'directrisse'], ['acteur', 'actrice', 'acteuse', 'actrisse']],
  ['Quand on entend « -euse », on écrit <b>-euse</b> : un coiffeur, une coiffeuse.', ['danseur', 'danseuse', 'danseure', 'danseusse'], ['nageur', 'nageuse', 'nageure', 'nageusse'], ['chanteur', 'chanteuse', 'chanteure', 'chanteusse']],
  ['Les noms en <b>-er</b> font <b>-ère</b> au féminin, avec un accent grave.', ['boulanger', 'boulangère', 'boulangeuse', 'boulangèrre'], ['écolier', 'écolière', 'écoliaire', 'écolièrre'], ['fermier', 'fermière', 'fermiaire', 'fermièrre']],
  ['Ici, on double le <b>n</b> avant d\'ajouter le <b>e</b>.', ['lion', 'lionne', 'lione', 'lionnee'], ['chien', 'chienne', 'chiene', 'chiène'], ['magicien', 'magicienne', 'magiciene', 'magiciène']],
  ['Ce nom prend <b>-esse</b> au féminin.', ['tigre', 'tigresse', 'tigrette', 'tigrèce'], ['prince', 'princesse', 'princette', 'princèce'], ['ogre', 'ogresse', 'ogrette', 'ogrèce']],
  ['Ici, on ajoute simplement un <b>e</b>.', ['voisin', 'voisine', 'voisinne', 'voisinse'], ['ami', 'amie', 'amise', 'amite'], ['marchand', 'marchande', 'marchante', 'marchandde']],
];
export const ADJ_F = [
  ['Les adjectifs en <b>-eux</b> font <b>-euse</b> au féminin.', ['joyeux', 'joyeuse', 'joyeux', 'joyeuxe'], ['heureux', 'heureuse', 'heureux', 'heureuxe'], ['courageux', 'courageuse', 'courageux', 'courageuxe']],
  ['Les adjectifs en <b>-f</b> font <b>-ve</b> au féminin.', ['neuf', 'neuve', 'neuf', 'neufe'], ['sportif', 'sportive', 'sportif', 'sportife'], ['vif', 'vive', 'vif', 'vife']],
  ['Ici, on double la dernière lettre avant d\'ajouter le <b>e</b>.', ['gros', 'grosse', 'gros', 'grose'], ['gentil', 'gentille', 'gentil', 'gentile'], ['bon', 'bonne', 'bon', 'bone']],
  ['Ici, on ajoute simplement un <b>e</b>.', ['grand', 'grande', 'grand', 'grandde'], ['petit', 'petite', 'petit', 'petitte'], ['gris', 'grise', 'gris', 'grisse'], ['vert', 'verte', 'vert', 'vertte']],
  ['Cet adjectif change beaucoup au féminin. Dis-le tout haut !', ['blanc', 'blanche', 'blanc', 'blance'], ['long', 'longue', 'long', 'longe'], ['doux', 'douce', 'doux', 'douxe'], ['beau', 'belle', 'beau', 'beaue'], ['vieux', 'vieille', 'vieux', 'vieuse']],
  ['Il finit déjà par un <b>e</b> au masculin : il ne change pas.', ['jaune', 'jaune', 'jaunne', 'jaunee'], ['drôle', 'drôle', 'drôlle', 'drôlee']],
];
export const parRegle = (regles, goal, stage, good) => () => {
  const [regle, ...mots] = pick(regles), [m, ok, ...wrong] = pick(mots);
  return Q({ goal, stage: html(stage(m, BLANK)), layout: 'words', options: choix(ok, wrong), answer: ok, fill: ok, good: `<b>${good(m, ok)}</b>`, hint: () => regle });
};
export const femininNom = parRegle(NOMS_F, 'Mets ce nom au <b>féminin</b>.', (m, f) => `masculin : ${m}<br>féminin : ${f}`, (m, f) => `${m}, ${f}`);
export const femininAdjectif = parRegle(ADJ_F, 'Mets l\'adjectif au <b>féminin</b>.', (m, f) => `Il est ${m}.<br>Elle est ${f}.`, (m, f) => `Il est ${m}. Elle est ${f}.`);

const PLURIELS = [
  ['s', 'chat fleur livre trou clou ballon jardin crayon', 'En général, on ajoute un <b>s</b> au pluriel. « Trou » et « clou » aussi !'],
  ['x', 'gâteau bateau oiseau château cadeau jeu cheveu', 'Les noms en <b>-eau</b> et en <b>-eu</b> prennent un <b>x</b> au pluriel.'],
  ['x', 'bijou caillou chou genou hibou', 'Sept noms en <b>-ou</b> prennent un <b>x</b> : bijou, caillou, chou, genou, hibou, joujou et pou.'],
  ['', 'souris nez bras tapis prix noix', 'Il finit déjà par <b>s</b>, <b>x</b> ou <b>z</b> : il ne change pas.'],
];
export function pluriel() {
  const [fin, noms, regle] = pick(PLURIELS), m = pick(noms.split(' ')), ok = m + fin;
  return Q({
    goal: 'Mets ce nom au <b>pluriel</b>.',
    stage: html(`singulier : ${m}<br>pluriel : des ${BLANK}`),
    layout: 'words', options: choix(ok, ['', 's', 'x'].filter((x) => x !== fin).map((x) => m + x)),
    answer: ok, fill: ok, good: `<b>des ${ok}</b>`, hint: () => regle,
  });
}

const AL = 'cheval animal journal hôpital bocal général signal canal'.split(' ');
const ALS = 'bal carnaval festival récital'.split(' '); // les exceptions
export function plurielAl() {
  const m = pick([...AL, ...AL, ...ALS]), r = m.slice(0, -2), exception = ALS.includes(m);
  const vers = exception || Math.random() < 0.6; // sinon, on revient au singulier
  const ok = !vers ? m : exception ? `${m}s` : `${r}aux`;
  return Q({
    goal: `Mets ce nom au <b>${vers ? 'pluriel' : 'singulier'}</b>.`,
    stage: html(vers ? `singulier : ${m}<br>pluriel : des ${BLANK}` : `pluriel : des ${r}aux<br>singulier : un ${BLANK}`),
    layout: 'words', options: choix(ok, (vers ? [exception ? `${r}aux` : `${m}s`, `${r}eaux`] : [`${r}au`, `${r}aux`])),
    answer: ok, fill: ok, good: `<b>un ${m}, des ${exception ? `${m}s` : `${r}aux`}</b>`,
    hint: () => (exception ? 'C\'est une exception : <b>bal</b>, <b>carnaval</b>, <b>festival</b> et <b>récital</b> prennent juste un <b>s</b>.'
      : 'Les noms en <b>-al</b> font <b>-aux</b> au pluriel, sans <b>e</b> : un cheval, des chev<b>aux</b>.'),
  });
}

// Singulier et pluriel, mot à mot. Trois mots qui changent, pour trois oublis possibles, et assez courts pour un petit écran
export const GROUPES = [
  ['une', 'petite fleur jaune', 'petites fleurs jaunes'], ['un', 'grand cheval noir', 'grands chevaux noirs'], ['un', 'joli oiseau bleu', 'jolis oiseaux bleus'],
  ['une', 'vieille table grise', 'vieilles tables grises'], ['un', 'petit bateau blanc', 'petits bateaux blancs'], ['une', 'longue rue vide', 'longues rues vides'],
  ['une', 'belle robe bleue', 'belles robes bleues'], ['une', 'grande porte verte', 'grandes portes vertes'], ['un', 'bon gâteau rond', 'bons gâteaux ronds'],
  ['un', 'gentil chien noir', 'gentils chiens noirs'], ['une', 'petite chatte noire', 'petites chattes noires'], ['un', 'petit caillou rond', 'petits cailloux ronds'],
];
export const accorderGroupe = (jeu) => () => {
  const [un, sing, plur] = pick(jeu), s = sing.split(' '), p = plur.split(' ');
  const oublis = new Map(p.map((_, i) => [`deux ${p.map((m, j) => (j === i ? s[j] : m)).join(' ')}`, s[i]]));
  const ok = `deux ${plur}`;
  return Q({
    goal: 'Il y en a <b>deux</b>. Accorde tout le groupe !',
    stage: html(`${un} ${sing}<br>${BLANK}`),
    layout: 'words', options: choix(ok, [...oublis.keys()]),
    answer: ok, fill: ok, good: `<b>${ok}</b>`,
    hint: (k) => `Regarde « <b>${oublis.get(k)}</b> » : il y en a <b>deux</b>, alors tout le groupe est au pluriel.`,
  });
};

// ---------- Les mots qui se ressemblent ----------

// Pour chaque mot : l'astuce, le mot qui peut le remplacer (s'il y en a un), des phrases (_ : sa place)
export const PAIRES = {
  a: {
    a: ['Le verbe avoir : on peut dire <b>avait</b>.', 'avait', ['Léa _ un vélo rouge.', 'Le chat _ faim ce matin.', 'Mon frère _ perdu son bonnet.', 'Il y _ du monde dehors.', 'Mahana _ mangé tout le bambou.', 'Elle _ une petite sœur.']],
    à: ['On ne peut <b>pas</b> dire « avait ».', '', ['Nous allons _ la plage.', 'Je pense _ mon chien.', 'Tom habite _ Lyon.', 'Le train part _ midi.', 'Où est ma brosse _ dents\u00a0?', 'Zoé apprend _ nager.']],
  },
  est: {
    est: ['Le verbe être : on peut dire <b>était</b>.', 'était', ['Le ciel _ bleu.', 'Ma sœur _ partie ce matin.', 'Où _ mon cartable\u00a0?', 'La soupe _ trop chaude.', 'Tom _ sous la table.', 'Cette histoire _ drôle.']],
    et: ['Il ajoute quelque chose : on peut dire <b>et puis</b>.', 'et puis', ['J\'aime les pommes _ les poires.', 'Léa _ Tom jouent dehors.', 'Il ferme les yeux _ il s\'endort.', 'Prends ton manteau _ ton bonnet.', 'Il pleut _ il fait froid.', 'J\'ai vu un lion _ un tigre.']],
  },
  son: {
    son: ['C\'est à lui ou à elle : on peut dire <b>mon</b>.', 'mon', ['Léa cherche _ chat.', 'Il range _ cartable.', 'Mahana adore _ bambou.', 'Elle joue avec _ frère.', 'Tom a perdu _ bonnet.', 'Le lion protège _ petit.']],
    sont: ['Le verbe être : on peut dire <b>étaient</b>.', 'étaient', ['Les enfants _ dans la cour.', 'Mes chaussures _ sales.', 'Elles _ très contentes.', 'Les oiseaux _ partis.', 'Tom et Léa _ amis.', 'Ces fleurs _ jolies.']],
  },
  on: {
    on: ['Quelqu\'un fait l\'action : on peut dire <b>il</b>.', 'il', ['Ce soir, _ mange des crêpes.', 'Demain, _ ira au parc.', 'Quand il pleut, _ reste ici.', 'Ici, _ parle doucement.', 'Avec Léa, _ rit beaucoup.', 'Au zoo, _ a vu des singes.']],
    ont: ['Le verbe avoir : on peut dire <b>avaient</b>.', 'avaient', ['Les chats _ des moustaches.', 'Mes amis _ gagné le match.', 'Elles _ très faim.', 'Les élèves _ un nouveau livre.', 'Léa et Zoé _ peur du noir.', 'Mes parents _ acheté du pain.']],
  },
  ou: {
    ou: ['On a le choix : on peut dire <b>ou bien</b>.', 'ou bien', ['Tu veux une pomme _ une poire\u00a0?', 'Il viendra lundi _ mardi.', 'C\'est un chien _ un loup\u00a0?', 'Tu restes _ tu pars\u00a0?', 'Je mets la robe bleue _ la verte.', 'On joue dehors _ dans la chambre\u00a0?']],
    où: ['Il parle d\'un <b>endroit</b>.', '', ['Dis-moi _ tu habites.', 'Je sais _ est caché le trésor.', 'Voici la maison _ habite mamie.', 'Par _ es-tu passé\u00a0?', 'C\'est le parc _ on joue.', 'Montre-moi _ tu as mal.']],
  },
};
export const homophone = (paire) => () => {
  const mots = PAIRES[paire], ok = pick(Object.keys(mots)), [astuce, essai, phrases] = mots[ok], s = pick(phrases);
  return Q({
    goal: `<b>${Object.keys(mots).join('</b> ou <b>')}</b> ?`,
    stage: html(s.replace('_', BLANK)),
    layout: 'two', options: Object.keys(mots).map((k) => ({ key: k, html: word(k), correct: k === ok })),
    answer: ok, fill: ok,
    good: `<b>${s.replace('_', `<u>${ok}</u>`)}</b><br>${astuce}${essai ? `<br>« ${s.replace('_', essai)} »` : ''}`,
    hint: () => astuce,
  });
};

// ---------- Écrire sans faute ----------

// _ : les lettres à trouver ; chaque liste de mots a la même réponse
export const SONS = {
  s: [['s', 'ss', 'c', 'ç'], {
    s: 'un _oleil, un _apin, un _erpent, un _inge, une _alade, une ve_te',
    ss: 'un pou_in, une ta_e, une bro_e, une chau_ette, une a_iette, une cla_e',
    c: 'un _itron, une _erise, un _inéma, un _ercle, une _einture, une _itrouille',
    ç: 'un gar_on, une le_on, un gla_on, une balan_oire, un ma_on, un hame_on',
  }, {
    s: 'Au début d\'un mot ou après une consonne, un seul <b>s</b> suffit souvent.',
    ss: 'Entre deux voyelles, un seul s fait « z », comme dans « rose ». Il en faut <b>deux</b>.',
    c: 'Devant <b>e</b> et <b>i</b>, la lettre <b>c</b> fait aussi « s ». Il faut retenir ce mot !',
    ç: 'Devant <b>a</b>, <b>o</b>, <b>u</b>, le c fait « k ». Il lui faut une <b>cédille</b> pour faire « s ».',
  }],
  o: [['o', 'au', 'eau'], {
    o: 'un vél_, une m_to, une r_be, une ph_to, un pian_, un lavab_, une _range',
    au: 'une ch_ssette, une ch_ssure, un d_phin, un f_teuil, une ép_le, une _truche, un j_ne d\'œuf',
    eau: 'un bat_, un gât_, un chap_, un cad_, un ois_, un chât_, un mant_',
  }, {
    o: 'C\'est l\'écriture la plus simple : une seule lettre.',
    au: 'Au début ou au milieu d\'un mot, « o » s\'écrit parfois avec <b>deux</b> lettres.',
    eau: 'À la fin d\'un nom, « o » s\'écrit souvent avec <b>trois</b> lettres.',
  }],
  an: [['an', 'en', 'am', 'em'], {
    an: 'un p_talon, une or_ge, un f_tôme, un m_teau, la s_té, une l_gue',
    en: 'une d_t, le v_t, un cal_drier, la r_trée, un serp_t, un _fant',
    am: 'une ch_bre, un t_bour, une j_be, une l_pe, un ch_pion, une _poule',
    em: 'une t_pête, le t_ps, le print_ps, un _ployé, un tr_blement, en déc_bre',
  }],
};
const devantMBP = (s) => /_[mbp]/.test(s);
export const ecrireSon = (son) => () => {
  const [lettres, mots, indices] = SONS[son], ok = pick(lettres), s = pick(mots[ok].split(', '));
  const plein = s.replace('_', `<u>${ok}</u>`);
  return Q({
    goal: `Comment s'écrit le son « <b>${son}</b> » ici ?`,
    stage: html(s.replace('_', '<span class="blank blank--lettre">?</span>')),
    layout: lettres.length === 3 ? 'three' : '', options: choix(ok, lettres.filter((x) => x !== ok)),
    answer: ok, fill: ok, good: `<b>${plein}</b>`,
    hint: indices ? () => indices[ok]
      : (k) => (devantMBP(s) === k.endsWith('m') ? 'Oui, c\'est la bonne deuxième lettre ! Pour choisir entre <b>a</b> et <b>e</b>, il faut retenir le mot.'
        : devantMBP(s) ? 'Regarde la lettre d\'après : devant <b>m</b>, <b>b</b> et <b>p</b>, le n devient un <b>m</b>.' : 'Il faut un m seulement devant <b>m</b>, <b>b</b> et <b>p</b>. Regarde la lettre d\'après.'),
  });
};

export const INVARIABLES = [
  ['Mahana mange _ du bambou.', 'toujours', 'toujour', 'toujourd'], ['Le chat dort _ la table.', 'sous', 'sout', 'sou'], ['Je viens _ toi.', 'avec', 'avèc', 'avek'],
  ['Il y a _ de monde.', 'beaucoup', 'beaucou', 'bocoup'], ['Elle est _ en retard.', 'souvent', 'souvant', 'souven'], ['On part _ midi.', 'avant', 'avent', 'avan'],
  ['Le chien est _ le jardin.', 'dans', 'dan', 'dants'], ['Il a dormi _ une heure.', 'pendant', 'pandant', 'pendent'], ['Parle _ fort\u00a0!', 'moins', 'moin', 'moint'],
  ['Viens jouer _ moi.', 'chez', 'ché', 'chèz'], ['Tu as _ fini\u00a0?', 'déjà', 'déja', 'dejà'], ['Il en veut _.', 'encore', 'encorre', 'ancore'],
  ['Il fait froid, _ je mets un bonnet.', 'alors', 'alor', 'allors'], ['Il n\'a _ peur.', 'jamais', 'jamai', 'jamès'], ['Marche _ moi.', 'derrière', 'derière', 'derrièr'],
  ['Ce gâteau est _ bon.', 'très', 'trè', 'trés'],
];
export function invariable() {
  const [s, ok, ...wrong] = pick(INVARIABLES);
  return Q({
    goal: 'Quel mot est bien écrit ?',
    stage: html(s.replace('_', BLANK)),
    layout: 'words', options: choix(ok, wrong), answer: ok, fill: ok,
    good: `<b>${s.replace('_', `<u>${ok}</u>`)}</b>`,
    hint: (k) => `« ${k} » n'existe pas ici. Regarde bien les accents et la fin des deux autres mots.`,
  });
}
