// La Ruche des Sons (CE1) : ce que disent les lettres, choisir la bonne écriture d'un son, les accents, les lettres muettes.
// D'après le programme de français du cycle 2 (2024). Reprend des questions de la Ruche des Phrases.
import { pick, shuffle } from '../cp/pics.js';
import { b, kase, question } from '../ce2/cases.js';
import { BLANK, Q, choix, ecrireSon, html, melange, word } from '../ce2/orthographe.js';
import { niveaux } from './outils.js';

export const CHAPTERS = [
  { id: 'lire', emoji: '👂', title: 'Ce que disent les lettres', subtitle: 'Le c, le g, le s et les sons longs' },
  { id: 'ecrire', emoji: '✏️', title: 'Choisir la bonne écriture', subtitle: 'Un son, plusieurs façons de l\'écrire' },
  { id: 'accents', emoji: '🎩', title: 'Les accents', subtitle: 'é, è, ê… ou rien du tout' },
  { id: 'mots', emoji: '🍯', title: 'Bien écrire les mots', subtitle: 'Lettres muettes, petits mots, syllabes' },
  { id: 'bilan', emoji: '🏆', title: 'Le grand miel', subtitle: 'Tout ce que tu sais faire' },
];

const liste = (t) => t.split(', ');

// ---------- Ce que disent les lettres ----------

// Chaque lettre : ses deux sons, des mots pour chacun, et la règle
const DIT = {
  c: [['s', 'k'], ['citron, cerise, cinéma, cirque, ciseaux, cercle, pouce, racine, limace, princesse', 'café, camion, cube, école, sac, cartable, coq, culotte, facteur, sucre'],
    'Devant <b>e</b>, <b>i</b> et <b>y</b>, la lettre c fait « s ». Sinon, elle fait « k ».'],
  g: [['j', 'gu'], ['girafe, genou, bougie, orage, magicien, plage, nuage, gilet, manger, image', 'gâteau, gomme, légume, figure, escargot, garage, tigre, glace, règle, wagon'],
    'Devant <b>e</b>, <b>i</b> et <b>y</b>, la lettre g fait « j ». Sinon, elle fait « gu », comme dans gâteau.'],
  s: [['s', 'z'], ['poisson, tasse, salade, veste, chaussette, dessert, soleil, coussin, brosse, danse', 'poison, rose, maison, oiseau, valise, fusée, cousin, chemise, désert, usine'],
    'Entre deux voyelles, un seul s fait « z ». Pour faire « s », il en faut deux.'],
};
const lire = (l) => () => {
  const [sons, mots, regle] = DIT[l], k = pick([0, 1]);
  // Garage et danse : c'est la première lettre g ou s du mot dont on parle
  const m = pick(liste(mots[k])), i = m.indexOf(l), fin = l === 's' && m[i + 1] === 's' ? 2 : 1, vu = m.slice(0, i) + `<u>${m.slice(i, i + fin)}</u>` + m.slice(i + fin);
  return Q({
    goal: `Dans ce mot, quel son fait la lettre ${b(l)} soulignée ?`, stage: html(vu), layout: 'two',
    options: sons.map((x, j) => ({ key: x, html: word(`« ${x} »`), correct: j === k })), answer: sons[k],
    good: `Dans ${b(m)}, on entend « ${sons[k]} ».<br>${regle}`, hint: () => regle,
  });
};

// Les sons qui s'écrivent avec plusieurs lettres : un mot d'une ligne ne contient pas les sons des autres
const LONGS = {
  oin: 'point, coin, loin, foin, moins', ien: 'magicien, rien, bien, musicien, gardien', ion: 'avion, camion, lion, million',
  ail: 'travail, portail, rail, éventail', eil: 'soleil, réveil, orteil, abeille', euil: 'écureuil, fauteuil, feuille', ouil: 'grenouille, nouille, citrouille, fouiller',
  gn: 'montagne, peigne, agneau, araignée', ch: 'chapeau, vache, machine, chaise', oi: 'étoile, voiture, poire, roi',
};
function entendre() {
  const son = pick(Object.keys(LONGS)), ok = pick(liste(LONGS[son]));
  // « oin » et « oi » se ressemblent trop pour être proposés ensemble
  const autres = shuffle(Object.keys(LONGS).filter((x) => x !== son && !(x + son).match(/^(oioin|oinoi)$/))).slice(0, 3).map((x) => pick(liste(LONGS[x])));
  return Q({
    goal: `Dans quel mot entend-on « ${b(son)} » ?`, stage: '', layout: 'words', options: choix(ok, autres), answer: ok, variante: ok,
    good: `On entend « ${son} » dans ${b(ok)}.`, hint: (k) => `Lis tout bas : ${b(k)}. On n'entend pas « ${son} ». Essaie les autres mots.`,
  });
}

// ---------- Choisir la bonne écriture ----------

// son : { écriture: [les mots, la règle] }
const ECRIRE = {
  k: { goal: 'son « k »', c: ['un _anard, une _ouverture, une _abane, un es_argot, un _rayon, une _lé, un _ube', 'Devant <b>a</b>, <b>o</b>, <b>u</b> ou une consonne, on écrit le plus souvent <b>c</b>.'],
    qu: ['un mas_e, un bri_et, _atre, une bar_e, un pi_e-nique, un cir_e, une _estion, un _artier', 'Devant <b>e</b> et <b>i</b>, le c ferait « s ». On écrit <b>qu</b>. Dans quatre et quartier aussi !'],
    k: ['un _oala, un _angourou, un _imono, un s_i, un _iwi, un _araté', 'Peu de mots s\'écrivent avec un <b>k</b>. Ils viennent souvent de loin !'] },
  g: { goal: 'son « gu »', g: ['un _âteau, une _omme, un _arçon, une ci_ale, une _lace, un lé_ume', 'Devant <b>a</b>, <b>o</b>, <b>u</b> ou une consonne, un <b>g</b> tout seul suffit.'],
    gu: ['une _itare, une _êpe, une ba_ette, une _irlande, un _épard, une va_e', 'Devant <b>e</b> et <b>i</b>, le g ferait « j ». Il faut un <b>u</b> pour l\'aider : gu.'] },
  j: { goal: 'son « j »', g: ['une _irafe, un _enou, une bou_ie, une ima_e, un _ilet, une ti_e', 'Devant <b>e</b> et <b>i</b>, la lettre <b>g</b> fait déjà « j ».'],
    ge: ['un pi_on, un plon_on, une oran_ade, un bour_on, une na_oire, un villa_ois', 'Devant <b>a</b> et <b>o</b>, le g ferait « gu ». Il lui faut un <b>e</b> pour faire « j ».'],
    j: ['un _ardin, un _ouet, une _upe, un _ournal, une _ambe, du _us', 'Beaucoup de mots commencent par un <b>j</b> devant a, o et u.'] },
  in: { goal: 'son « in »', in: ['un lap_, un sap_, un mat_, un jard_, un cous_, un pouss_', 'C\'est l\'écriture la plus courante à la fin d\'un mot.'],
    ain: ['du p_, la m_, un tr_, un b_, dem_, un gr_', 'Pense à un mot de la famille avec un <b>a</b> : main, manuel ; pain, panier ; grain, granulé.'],
    ein: ['une c_ture, la p_ture, un fr_, pl_', 'Peu de mots s\'écrivent ainsi : ceinture, peinture, frein, plein. Retiens-les !'],
    im: ['un t_bre, gr_per, s_ple, _possible, _portant', 'Devant <b>m</b>, <b>b</b> et <b>p</b>, le n devient un <b>m</b>.'] },
  f: { goal: 'son « f »', f: ['une _leur, un _antôme, une gira_e, un ca_é, une _ée, une _orêt', 'C\'est l\'écriture la plus simple : un seul <b>f</b>.'],
    ff: ['une a_iche, un co_re, un chi_on, un si_let, une coi_euse, un e_ort', 'Au milieu de certains mots, le f est <b>double</b>.'],
    ph: ['une _oto, un élé_ant, un télé_one, un dau_in, une _rase, une _armacie', 'Dans certains mots, « f » s\'écrit <b>ph</b>. Il faut les retenir.'] },
  ille: { goal: 'son « ill »', il: ['un sole_, un réve_, un trava_, un fauteu_, un écureu_, un porta_, un orte_', 'Regarde le petit mot devant : <b>un</b>. Au masculin, on écrit <b>il</b>.'],
    ille: ['une feu_, une abe_, une boute_, une corbe_, une méda_, une pa_, une grenou_, une citrou_', 'Regarde le petit mot devant : <b>une</b>. Au féminin, on écrit <b>ille</b>.'] },
  m: { goal: '', m: ['un ta_bour, une la_pe, une cha_bre, une ja_be, un po_pier, une te_pête, co_pter, e_porter', 'Devant <b>m</b>, <b>b</b> et <b>p</b>, le n devient un <b>m</b>.'],
    n: ['un pa_talon, une da_se, un po_t, une la_gue, une mo_tre, un do_jon, une bra_che, un e_fant', 'Regarde la lettre d\'après. Il faut un <b>m</b> seulement devant m, b et p. Sinon, c\'est un <b>n</b>.'] },
  e: { goal: '', é: ['une _cole, une cl_, un caf_, une _toile, du bl_, un d_, une f_e, un v_lo', 'L\'accent <b>aigu</b> monte. Il fait le son « é », bouche fermée, comme dans vélo.'],
    è: ['une r_gle, une ch_vre, un p_re, une fl_che, un z_bre, une rivi_re, un li_vre, une sorci_re', 'L\'accent <b>grave</b> descend. Il fait le son « è », bouche ouverte, comme dans mère.'],
    ê: ['une t_te, une f_te, une for_t, une fen_tre, un r_ve, une b_te, une cr_pe, une temp_te', 'L\'accent <b>circonflexe</b> est un petit chapeau. Il faut retenir ces mots.'] },
};
const lettre = '<span class="blank blank--lettre">?</span>';
const ecrire = (son) => () => {
  const { goal, ...S } = ECRIRE[son], ok = pick(Object.keys(S)), s = pick(liste(S[ok][0])), noms = Object.keys(S);
  return Q({
    goal: goal ? `Comment s'écrit le ${goal} ici ?` : son === 'm' ? '<b>m</b> ou <b>n</b> ?' : 'Quel <b>accent</b> faut-il ?', stage: html(s.replace('_', lettre)),
    layout: { 2: 'two', 3: 'three' }[noms.length] || '', options: choix(ok, noms.filter((x) => x !== ok)), answer: ok, fill: ok, good: `${b(s.replace('_', `<u>${ok}</u>`))}<br>${S[ok][1]}`, hint: () => S[ok][1],
  });
};

// ---------- Les accents ----------

// Devant deux lettres pareilles, le e fait « è » sans accent
const SANS = liste('une fourchette, une lunette, une galette, une chaussette, une assiette, une adresse, la terre, un verre, une belle fleur, une poubelle, une princesse, une pelle');
function sansAccent() {
  const s = pick(SANS), i = s.search(/e(?=tt|ss|rr|ll)/), avec = ['è', 'é'].map((x) => s.slice(0, i) + x + s.slice(i + 1));
  return Q({ goal: 'Quel mot est bien écrit ?', stage: '', layout: 'words', options: choix(s, avec), answer: s, variante: s, good: `${b(s)} : devant <b>${s.slice(i + 1, i + 3)}</b>, la lettre e n'a pas d'accent.`,
    hint: () => 'Regarde la lettre d\'après : elle est <b>double</b>. Devant une lettre double, la lettre e ne prend <b>jamais</b> d\'accent.' });
}

// ---------- Bien écrire les mots ----------

// Le mot sans sa dernière lettre, la lettre muette, un mot de la famille où on l'entend
const MUETTES = [
  ['un chan_', 't', 'chanter'], ['du lai_', 't', 'laitier'], ['un sau_', 't', 'sauter'], ['un toi_', 't', 'toiture'], ['peti_', 't', 'petite'], ['du ven_', 't', 'venteux'], ['une den_', 't', 'dentiste'],
  ['gran_', 'd', 'grande'], ['un bor_', 'd', 'bordure'], ['froi_', 'd', 'froide'], ['un marchan_', 'd', 'marchande'], ['un bon_', 'd', 'bondir'],
  ['gro_', 's', 'grosse'], ['un tapi_', 's', 'tapisser'], ['un do_', 's', 'dossier'], ['gri_', 's', 'grise'], ['un matela_', 's', 'matelassé'],
  ['un ran_', 'g', 'ranger'], ['lon_', 'g', 'longue'], ['du san_', 'g', 'sanguin'], ['blan_', 'c', 'blanche'], ['un galo_', 'p', 'galoper'], ['un cam_', 'p', 'camper'], ['un dra_', 'p', 'draper'],
];
function muette() {
  const [s, ok, famille] = pick(MUETTES);
  return Q({
    goal: 'Quelle lettre <b>muette</b> se cache à la fin ?', stage: html(s.replace('_', lettre)), layout: 'quatre', options: choix(ok, shuffle('tdsgpc'.split('').filter((x) => x !== ok)).slice(0, 3)), answer: ok, fill: ok,
    good: `${b(s.replace('_', `<u>${ok}</u>`))}, comme dans ${b(famille)}.`, hint: () => `Cherche un mot de la même famille où on entend la lettre : ${b(famille)}.`,
  });
}

// [phrase, le mot, deux erreurs]
const PETITS = [
  ['Le chat dort _ la table.', 'sous', 'sout', 'sou'], ['Je joue _ mon frère.', 'avec', 'avèc', 'avek'], ['Je vais _ ma mamie.', 'chez', 'ché', 'chèz'], ['Le lait est _ le verre.', 'dans', 'dan', 'dent'],
  ['Elle rit _.', 'toujours', 'toujour', 'toujourd'], ['On goûte _ la classe.', 'après', 'aprè', 'aprés'], ['Il y a _ de monde.', 'beaucoup', 'beaucou', 'bocoup'], ['Cette soupe est _ chaude.', 'très', 'trè', 'trés'],
  ['Il n\'a _ peur.', 'jamais', 'jamai', 'jamès'], ['Je me lave, _ je mange.', 'puis', 'pui', 'puit'], ['Il pleut, _ je prends mon parapluie.', 'alors', 'alor', 'allors'], ['Tu en veux _ ?', 'encore', 'encorre', 'ancore'],
  ['Il est petit, _ il court vite.', 'mais', 'mait', 'mé'], ['Ce cadeau est _ toi.', 'pour', 'poure', 'pourt'], ['Il court _ un lapin.', 'comme', 'come', 'comm'], ['On se lave les mains _ le repas.', 'avant', 'avent', 'avan'],
  ['Le chien marche _ moi.', 'devant', 'devent', 'devan'], ['Je suis là _ ce matin.', 'depuis', 'depui', 'depuit'],
];
const METIERS = [
  ['Il nage dans la piscine. C\'est un _.', 'nageur', 'nageure', 'najeur'], ['Elle danse sur la scène. C\'est une _.', 'danseuse', 'danseusse', 'danceuse'], ['Il vend des glaces. C\'est un _.', 'vendeur', 'vendeure', 'vandeur'],
  ['Elle chante très bien. C\'est une _.', 'chanteuse', 'chanteusse', 'chantteuse'], ['Il joue au foot. C\'est un _.', 'joueur', 'joueure', 'jouheur'], ['Elle coupe les cheveux. C\'est une _.', 'coiffeuse', 'coifeuse', 'coiffeusse'],
  ['Il attrape des poissons. C\'est un _.', 'pêcheur', 'pêcheure', 'pècheur'], ['Il fait du pain. C\'est un _.', 'boulanger', 'boulangé', 'boulangez'], ['Il travaille à la ferme. C\'est un _.', 'fermier', 'fermié', 'fermiez'],
  ['Il éteint le feu. C\'est un _.', 'pompier', 'ponpier', 'pompié'], ['Elle court très vite. C\'est une _.', 'coureuse', 'coureusse', 'courreuse'], ['Il fait des gâteaux. C\'est un _.', 'pâtissier', 'pâtisier', 'pâtissié'],
];
const phrase = (jeu, indice) => () => {
  const [s, ok, ...faux] = pick(jeu);
  return Q({ goal: 'Quel mot est bien écrit ?', stage: html(s.replace('_', BLANK)), layout: 'words', options: choix(ok, faux), answer: ok, fill: ok, good: b(s.replace('_', `<u>${ok}</u>`)), hint: (k) => `« ${k} » ne va pas ici. ${indice}` });
};

// Le mot en syllabes, et deux syllabes qui se disent pareil ou presque
const SYLLABES = [
  ['🍫', 'cho-co-lat', 'ko', 'la'], ['🐘', 'é-lé-phant', 'fan', 'lè'], ['🍄', 'cham-pi-gnon', 'chan', 'nion'], ['🎩', 'cha-peau', 'po', 'chat'], ['🎂', 'gâ-teau', 'to', 'ga'], ['🦋', 'pa-pil-lon', 'pil', 'yon'],
  ['🚤', 'ba-teau', 'to', 'bas'], ['🏠', 'mai-son', 'mé', 'zon'], ['🐦', 'oi-seau', 'zo', 'soi'], ['🍅', 'to-ma-te', 'tau', 'mat'], ['🎸', 'gui-ta-re', 'gi', 'tar'], ['🦒', 'gi-ra-fe', 'ji', 'phe'],
  ['🐰', 'la-pin', 'pain', 'las'], ['🌲', 'sa-pin', 'pain', 'ça'], ['🐌', 'es-car-got', 'go', 'kar'], ['🐿️', 'é-cu-reuil', 'reuille', 'qu'], ['🐊', 'cro-co-di-le', 'cau', 'dil'], ['🦘', 'kan-gou-rou', 'can', 'gu'], ['🚁', 'hé-li-cop-tè-re', 'é', 'cob'],
  ['🥕', 'ca-rot-te', 'ka', 'ro'], ['🐬', 'dau-phin', 'do', 'fin'], ['🍕', 'piz-za', 'pi', 'dza'], ['🎈', 'bal-lon', 'ba', 'long'], ['🧀', 'fro-ma-ge', 'je', 'frau'],
];
const syllabes = (pieges) => () => {
  const [e, mot, ...faux] = pick(SYLLABES.filter((x) => (pieges ? x[1].split('-').length < 4 : x[1].split('-').length > 2))), l = mot.split('-').filter((x, i, t) => t.indexOf(x) === i), ok = mot.replaceAll('-', '');
  return question(pieges ? 'Écris le mot. Attention, il y a des <b>pièges</b> !' : 'Range les syllabes pour écrire le mot.', `<div class="ce1-dessin">${e}</div><div class="cp-cases cp-cases--mots" role="group" aria-label="Le mot">${l.map((_, i) => kase(i)).join('')}</div>`,
    l, shuffle([...l, ...(pieges ? faux.filter((x) => !l.includes(x)) : [])]).map((x) => ({ key: x, html: x })), l.map((x, i) => (i ? `Tu as écrit « ${b(l.slice(0, i).join(''))} ». Quelle syllabe vient après ?${pieges ? ' Pense à la bonne écriture du son.' : ''}` : 'Dis le mot tout bas. Par quoi commence-t-il ?')), b(ok));
};

const POURQUOI = 'Regarde bien les lettres doubles, les accents et la fin du mot.';
const L = niveaux('ce1-so');
const bilan = melange(lire('c'), lire('g'), lire('s'), entendre, ecrire('k'), ecrire('j'), ecrireSon('o'), ecrireSon('an'), ecrire('in'), ecrire('f'), ecrire('ille'), ecrire('m'), ecrire('e'), sansAccent, muette, phrase(PETITS, POURQUOI));
export const LEVELS = [
  L('c', 'lire', '🍋', 'La lettre c', 'citron ou café ?', lire('c'), 'La lettre <b>c</b> a deux sons. Devant <b>e</b>, <b>i</b> et <b>y</b>, elle fait « s » : <b>citron</b>. Sinon, elle fait « k » : <b>café</b>.'),
  L('g', 'lire', '🦒', 'La lettre g', 'girafe ou gâteau ?', lire('g'), 'La lettre <b>g</b> a deux sons. Devant <b>e</b>, <b>i</b> et <b>y</b>, elle fait « j » : <b>girafe</b>. Sinon, elle fait « gu » : <b>gâteau</b>.'),
  L('s', 'lire', '🐟', 'La lettre s', 'poisson ou poison ?', lire('s'), 'Entre deux voyelles, un seul <b>s</b> fait « z » : un <b>poison</b>. Avec deux <b>s</b>, c\'est un <b>poisson</b>. Attention à ne pas les mélanger !'),
  L('longs', 'lire', '🐿️', 'Les sons longs', 'oin, euil, gn, ail…', entendre, 'Certains sons s\'écrivent avec <b>trois ou quatre lettres</b> : <b>oin</b> dans point, <b>euil</b> dans écureuil. Lis chaque mot tout bas.'),

  L('ecrire-s', 'ecrire', '🐍', 'Le son « s »', 's, ss, c ou ç', ecrireSon('s'), 'Le son « s » s\'écrit de plusieurs façons : <b>s</b>erpent, ta<b>ss</b>e, <b>c</b>itron, gar<b>ç</b>on.'),
  L('ecrire-k', 'ecrire', '🦘', 'Le son « k »', 'c, qu ou k', ecrire('k'), 'Le son « k » s\'écrit <b>c</b> dans canard, <b>qu</b> dans masque et <b>k</b> dans koala.'),
  L('ecrire-g', 'ecrire', '🎸', 'Le son « gu »', 'g ou gu', ecrire('g'), 'Devant <b>e</b> et <b>i</b>, il faut ajouter un <b>u</b> : une <b>gu</b>itare. Sinon, <b>g</b> suffit : un <b>g</b>âteau.'),
  L('ecrire-j', 'ecrire', '🌻', 'Le son « j »', 'j, g ou ge', ecrire('j'), 'Le son « j » s\'écrit <b>j</b> dans jardin, <b>g</b> dans girafe et <b>ge</b> dans pigeon.'),
  L('ecrire-o', 'ecrire', '🚲', 'Le son « o »', 'o, au ou eau', ecrireSon('o'), 'Le son « o » s\'écrit <b>o</b> dans vélo, <b>au</b> dans chaussette et <b>eau</b> à la fin de gâteau.'),
  L('ecrire-an', 'ecrire', '🍊', 'Le son « an »', 'an, en, am ou em', ecrireSon('an'), 'Devant <b>m</b>, <b>b</b> et <b>p</b>, le n devient un <b>m</b> : une ch<b>am</b>bre, une t<b>em</b>pête.'),
  L('ecrire-in', 'ecrire', '🐰', 'Le son « in »', 'in, ain, ein ou im', ecrire('in'), 'Le son « in » s\'écrit <b>in</b> dans lapin, <b>ain</b> dans pain, <b>ein</b> dans peinture et <b>im</b> dans timbre.'),
  L('ecrire-f', 'ecrire', '🐘', 'Le son « f »', 'f, ff ou ph', ecrire('f'), 'Le son « f » s\'écrit <b>f</b> dans fleur, <b>ff</b> dans coffre et <b>ph</b> dans éléphant.'),
  L('ecrire-ille', 'ecrire', '🐸', 'Soleil ou abeille ?', 'il ou ille', ecrire('ille'), 'Au masculin, on écrit <b>il</b> : <b>un</b> soleil. Au féminin, on écrit <b>ille</b> : <b>une</b> abeille.'),
  L('ecrire-m', 'ecrire', '🥁', 'Le m devant m, b, p', 'm ou n ?', ecrire('m'), 'Regarde la lettre d\'après. Devant <b>m</b>, <b>b</b> et <b>p</b>, on écrit <b>m</b> et pas n : une ja<b>m</b>be.'),

  L('accents', 'accents', '⛺', 'Quel accent ?', 'é, è ou ê', ecrire('e'), 'L\'accent <b>aigu</b> : une <b>é</b>cole. L\'accent <b>grave</b> : une r<b>è</b>gle. L\'accent <b>circonflexe</b> : une t<b>ê</b>te.'),
  L('sans-accent', 'accents', '🍴', 'Sans accent !', 'fourchette, terre, poubelle', sansAccent, 'Devant une lettre <b>double</b>, la lettre e ne prend pas d\'accent : une fourch<b>ett</b>e.'),

  L('muettes', 'mots', '🤫', 'Les lettres muettes', 'un chant, chanter', muette, 'On n\'entend pas le <b>t</b> de « chant ». Mais on l\'entend dans <b>chanter</b>, un mot de la même famille !'),
  L('petits-mots', 'mots', '🔑', 'Les petits mots', 'toujours, avec, beaucoup…', phrase(PETITS, POURQUOI), 'Ces petits mots reviennent tout le temps, et ils ne changent <b>jamais</b>. Apprends-les par cœur !'),
  L('metiers', 'mots', '💇', 'Nageur, danseuse, fermier', 'les mots en -eur, -euse et -ier', phrase(METIERS, 'Pense à la fin : <b>-eur</b> et <b>-er</b> pour un homme, <b>-euse</b> pour une femme.'), 'Celui qui nage est un nag<b>eur</b>. Celle qui danse est une dans<b>euse</b>. Celui qui fait du pain est un boulang<b>er</b>.'),
  L('syllabes', 'mots', '🧩', 'Les syllabes mélangées', 'range-les pour écrire le mot', syllabes(false), 'Regarde le dessin, dis le mot tout bas, puis touche les <b>syllabes</b> dans l\'ordre.'),
  L('pieges', 'mots', '🪤', 'Les syllabes pièges', 'choisir la bonne écriture', syllabes(true), 'Attention, certaines syllabes <b>se disent pareil</b>. Choisis celles qui sont bien écrites !'),

  L('melange', 'bilan', '🏆', 'Le grand miel', 'tout mélangé', bilan, 'Des sons, des accents, des lettres muettes : tu connais déjà tout. À toi de jouer !'),
];
