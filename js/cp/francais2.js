// Le français du CP, la suite : accents, sons du c, du g et du s, points, phrases avec « ne… pas », fins des verbes, synonymes, familles de mots.
// Ici, la fabrication des questions ; les niveaux sont rangés dans francais.js.
import { num, pick, shuffle, word } from './pics.js';

const strip = (html) => html.replace(/<br>/g, ' ').replace(/<[^>]*>/g, '');
const lu = (html) => ({ html, say: strip(html) });
const rien = () => ({ html: '', say: '' }); // deux réponses seulement : après une erreur, le jeu montre la bonne
const pic = (e) => `<div class="cp-pic"><span class="pic-emoji">${e}</span></div>`;
const trou = (avant, apres = '') => `<div class="cp-sentence">${avant}<span class="blank">?</span>${apres}</div>`;
const mots = (l, ok) => shuffle(l).map((x) => ({ key: x, html: word(x, 'cp-word--opt'), correct: x === ok, say: x }));
const enListe = (s) => s.split(' ').map((x) => x.split(':'));

// ---------- Les sons ----------

// « _ » : la place du e. Un seul e à trouver par mot, et jamais è et ê ensemble : ils font le même son
const ACCENTS = {
  é: enListe('v_lo:🚲 fus_e:🚀 cl_:🔑 d_:🎲 _cole:🏫 _toile:⭐ _cureuil:🐿️ poup_e:🪆 caf_:☕'),
  è: enListe('z_bre:🦓 ch_vre:🐐 r_gle:📏 sir_ne:🧜‍♀️ sorci_re:🧙‍♀️ man_ge:🎠'),
  ê: enListe('fen_tre:🪟 cr_pe:🥞 for_t:🌲 f_te:🎉'),
  e: enListe('ch_val:🐴 r_nard:🦊 r_quin:🦈 m_lon:🍈 c_rise:🍒 ch_mise:👔'),
};
const COMME = { é: 'bébé', è: 'zèbre', ê: 'zèbre', e: 'renard' };
const NOM_ACCENT = { é: 'On met un accent aigu', è: 'On met un accent grave', ê: 'On met un accent circonflexe', e: 'On ne met pas d\'accent' };

export function accents() {
  const l = pick(['é', 'é', 'è', 'ê', 'e']), [t, e] = pick(ACCENTS[l]), m = t.replace('_', l), [avant, apres] = t.split('_');
  return {
    say: `Écoute :| ${m}.| Quel e faut-il mettre ?`, short: `${m}.`, goal: 'Quel <b>e</b> faut-il mettre ?', audio: m, stage: pic(e) + trou(avant, apres),
    layout: 'three', options: mots(['é', l === 'ê' ? 'ê' : 'è', 'e'], l), answer: l, fill: l,
    good: { html: `<b>${avant}<u>${l}</u>${apres}</b><br>${NOM_ACCENT[l]}.`, say: `${m}.| ${NOM_ACCENT[l]}.` },
    hint: (k) => ({ html: `<b>${k}</b> fait le son de <b>${COMME[k]}</b>.<br>Écoute encore : <b>${m}</b>`, say: `Cette lettre fait le son de ${COMME[k]}.| Écoute encore :| ${m}.` }),
  };
}

// La lettre, puis ses deux sons : [le mot repère, son image, la règle, les mots]
const DEUX_SONS = {
  c: [['canard', '🦆', 'Devant a, o et u', 'cadeau:🎁 carotte:🥕 cochon:🐷 école:🏫 escargot:🐌 avocat:🥑 couronne:👑'],
    ['cerise', '🍒', 'Devant e et i', 'citron:🍋 glace:🍦 ciseaux:✂️ pouce:👍 princesse:👸 pinceau:🖌️']],
  g: [['gâteau', '🎂', 'Devant a, o et u', 'dragon:🐉 kangourou:🦘 wagon:🚃 escargot:🐌 garçon:👦'],
    ['girafe', '🦒', 'Devant e et i', 'singe:🐒 orange:🍊 nuage:☁️ bougie:🕯️ fromage:🧀 luge:🛷 plage:🏖️ manège:🎠']],
  s: [['serpent', '🐍', 'Au début d\'un mot', 'soleil:🌞 sapin:🎄 salade:🥗 singe:🐒 sac:🎒 sirène:🧜‍♀️'],
    ['maison', '🏠', 'Entre deux voyelles', 'rose:🌹 valise:🧳 fusée:🚀 fraise:🍓 chaise:🪑 oiseau:🐦 raisin:🍇 cerise:🍒']],
};
const souligne = (m, l) => m.replace(l, `<u>${l}</u>`);

export function deuxSons() {
  const l = pick(['c', 'g', 's']), sons = DEUX_SONS[l], ok = pick(sons), [repere, , regle] = ok, [m, e] = pick(enListe(ok[3]));
  return {
    say: `Écoute :| ${m}.| La lettre ${l} fait le même son que dans quel mot ?`, goal: `<b>${m}</b> : le <b>${l}</b> fait le même son que dans…`, audio: m,
    stage: `${pic(e)}<div class="cp-sentence">${souligne(m, l)}</div>`, layout: 'pics', optSay: true,
    options: sons.map(([r, img]) => ({ key: r, html: `<span class="opt-pic"><span class="pic-emoji">${img}</span><span class="cp-word">${souligne(r, l)}</span></span>`, correct: r === repere, say: r })), answer: repere,
    good: { html: `<b>${souligne(m, l)}</b>, comme <b>${souligne(repere, l)}</b>.<br>${regle}, le <b>${l}</b> fait ce son.`, say: `${m},| ${repere}.| ${regle}, la lettre ${l} fait ce son.` }, hint: rien,
  };
}

const NASALES = {
  m: enListe('ta_bour:🥁 ja_be:🦵 cha_pignon:🍄 tro_pette:🎺 po_pier:🧑‍🚒 la_pe:💡'),
  n: enListe('pa_talon:👖 di_de:🦃 ora_ge:🍊 si_ge:🐒 ma_teau:🧥 pi_ceau:🖌️ mo_tagne:⛰️ fa_tôme:👻 de_t:🦷 te_te:⛺ pa_da:🐼 pi_gouin:🐧'),
};
export function nouM() {
  const l = pick(['m', 'm', 'n']), [t, e] = pick(NASALES[l]), [avant, apres] = t.split('_'), m = avant + l + apres;
  return {
    say: `${m}.| On écrit n, ou m ?`, short: `${m}.`, goal: 'On écrit <b>n</b> ou <b>m</b> ?', audio: m, stage: pic(e) + trou(avant, apres),
    layout: 'two', options: mots(['n', 'm'], l), answer: l, fill: l,
    good: { html: `<b>${avant}<u>${l}</u>${apres}</b><br>Devant <b>${apres[0]}</b>, on écrit <b>${l}</b>.`, say: `${m}.| Devant la lettre ${apres[0]}, on écrit ${l}.` }, hint: rien,
  };
}

// ---------- J'écris ----------

const PHRASES = {
  '.': ['Le chat dort sur le lit', 'Je mange une pomme', 'Nous allons à la plage', 'Il y a un oiseau dans l\'arbre', 'Lani lit un livre', 'Mon vélo est bleu', 'Hier, il a plu'],
  '?': ['Où est le chat', 'Qui a mangé le gâteau', 'Est-ce que tu viens', 'Pourquoi pleures-tu', 'Quel âge as-tu', 'Veux-tu une pomme', 'Combien de billes as-tu', 'Que fait Mahana'],
  '!': ['Comme tu es grand', 'Quel beau gâteau', 'Vive la neige', 'Attention, ça brûle', 'Quelle belle surprise', 'Au secours', 'Oh non, je suis tombé'],
};
const POINTS = { '.': 'un point', '?': 'un point d\'interrogation', '!': 'un point d\'exclamation' };
const ROLE = { '.': 'La phrase raconte quelque chose', '?': 'La phrase pose une question', '!': 'On dit cette phrase très fort, avec de la joie, de la peur ou de la surprise' };

export function pointFinal() {
  // Jamais « . » contre « ! » : les deux pourraient aller
  const p = pick(['.', '?', '?', '!']), s = pick(PHRASES[p]), autre = p === '?' ? pick(['.', '!']) : '?', fin = p === '.' ? '.' : ` ${p}`;
  return {
    say: 'Lis la phrase. Quel point faut-il mettre à la fin ?', goal: 'Quel point faut-il mettre <b>à la fin</b> ?', stage: `<div class="cp-sentence">${s}<span class="blank">&nbsp;</span></div>`,
    layout: 'two', optSay: true, options: shuffle([p, autre]).map((x) => ({ key: x, html: num(x), correct: x === p, say: POINTS[x] })), answer: p, fill: fin,
    good: { html: `<b>${s}${fin}</b><br>${ROLE[p]} : c'est ${POINTS[p]}.`, say: `${s}${fin}| ${ROLE[p]}.| C'est ${POINTS[p]}.` }, hint: rien,
  };
}

const QUI = ['Le chat:🐱', 'Le chien:🐶', 'Le lapin:🐰', 'La poule:🐔', 'Le loup:🐺', 'La souris:🐭'].map((x) => x.split(':'));
const FAIT = [['dort', ''], ['chante', ''], ['danse', ''], ['saute', ''], ['mange', 'la salade'], ['regarde', 'la lune'], ['porte', 'un chapeau'], ['joue', 'au ballon']];
export function nePas() {
  const [qui, e] = pick(QUI), [v, suite] = pick(FAIT), order = suite ? [qui, 'ne', v, 'pas', `${suite}.`] : [qui, 'ne', v, 'pas.'], oui = `${qui} ${v}${suite && ` ${suite}`}.`, non = order.join(' ');
  return {
    say: 'Lis la phrase. Puis écris le contraire, avec ne et pas.', goal: 'Écris le contraire, avec <b>ne</b> et <b>pas</b>',
    stage: `<div class="cp-sentence">${e} ${oui}</div><div class="cp-cases cp-cases--mots" role="group" aria-label="La phrase à écrire" aria-live="polite">${'<b></b>'.repeat(order.length)}</div>`,
    layout: 'tiles', order, options: mots(order), answer: non, good: { html: `<b>${qui} <u>ne</u> ${v} <u>pas</u>${suite && ` ${suite}`}.</b>`, say: non },
    hint: (_, i = 0) => lu(['La phrase commence par une <b>majuscule</b>.', 'Le mot <b>ne</b> se met juste avant le verbe.', 'Après <b>ne</b>, on met le <b>verbe</b> : c\'est ce que fait l\'animal.',
      'Le mot <b>pas</b> se met juste après le verbe.', 'Il reste la fin de la phrase, avec son <b>point</b>.'][i]),
  };
}

// ---------- Un, une, des ----------

const FINS = { Je: 'e', Tu: 'es', Il: 'e', Elle: 'e', Nous: 'ons', Vous: 'ez' };
const AVEC = { e: 'je, il ou elle', es: 'tu', ons: 'nous', ez: 'vous' };
const VERBES = [['chant', 'une chanson'], ['jou', 'au ballon'], ['saut', 'dans l\'eau'], ['dans', 'sous la pluie'], ['dessin', 'un chat'], ['march', 'dans la neige'], ['regard', 'la lune']];
export function terminaisons() {
  const qui = pick(['Tu', 'Tu', 'Nous', 'Nous', 'Vous', 'Vous', 'Je', 'Il', 'Elle']), [v, suite] = pick(VERBES), ok = FINS[qui], s = `${qui} ${v}${ok} ${suite}.`;
  return {
    say: 'Lis la phrase. Comment finit le verbe ?', goal: 'Comment finit le <b>verbe</b> ?', stage: trou(`${qui} ${v}`, ` ${suite}.`),
    options: mots(Object.keys(AVEC), ok), answer: ok, fill: ok,
    good: { html: `<b>${qui} ${v}<u>${ok}</u> ${suite}.</b><br>Avec <b>${qui.toLowerCase()}</b>, le verbe finit par <b>${ok}</b>.`, say: `${s}${qui === 'Tu' ? '| Avec tu, on ajoute un s qu\'on n\'entend pas.' : ''}` },
    hint: (k) => ({ html: `La fin <b>${k}</b> va avec <b>${AVEC[k]}</b>.<br>Ici, c'est <b>${qui.toLowerCase()}</b>.`, say: `Cette fin va avec ${AVEC[k]}.| Ici, c'est ${qui.toLowerCase()}.` }),
  };
}

// Des mots qui ne vont que dans une boîte (« rouge » ou « rire » iraient dans deux)
const NATURES = {
  nom: ['une personne, un animal ou une chose', 'chat maison école fleur ballon vélo gâteau lapin table bateau bébé sœur'.split(' ')],
  verbe: ['ce qu\'on fait', 'courir dormir chanter sauter nager dessiner jouer écrire marcher tomber'.split(' ')],
  adjectif: ['comment on est', 'content triste gentil rapide lourd léger propre joli immense fatigué'.split(' ')],
};
export function trier() {
  const l = Object.entries(NATURES).map(([n, [dit, m]]) => [n, dit, pick(m)]), [n, dit, ok] = pick(l), unN = (x) => `${x === 'adjectif' ? 'l\'' : 'le '}${x}`;
  return {
    say: `Touche ${unN(n)}. Il dit ${dit}.`, goal: `Touche ${unN(n).replace(n, `<b>${n}</b>`)} : il dit ${dit}`, stage: '', variante: l.map((x) => x[2]).join(),
    layout: 'mots', optSay: true, options: mots(l.map((x) => x[2]), ok), answer: ok,
    good: { html: `<b>${ok}</b> dit ${dit} : c'est un <b>${n}</b>.`, say: `${ok}.| C'est un ${n}.` },
    hint: (k) => { const [n2, dit2] = l.find((x) => x[2] === k); return { html: `<b>${k}</b> dit ${dit2} : c'est un <b>${n2}</b>.`, say: `${k}.| Ce mot dit ${dit2} : c'est un ${n2}.` }; },
  };
}

// ---------- Jouer avec les mots ----------

// Par sortes de mots : les pièges sont pris dans la même ligne. [mot, son synonyme, une phrase pour comprendre]
const SYNONYMES = [
  [['content', 'joyeux', 'Koa a gagné : il est content.'], ['beau', 'joli', 'Ce dessin est très beau.'], ['drôle', 'amusant', 'Le clown nous fait rire : il est drôle.'],
    ['énorme', 'immense', 'L\'éléphant est énorme.'], ['fâché', 'en colère', 'On a cassé son jouet : il est fâché.'], ['fatigué', 'épuisé', 'Il a couru longtemps : il est fatigué.']],
  [['finir', 'terminer', 'Je vais finir mon dessin, puis je le range.'], ['casser', 'briser', 'Attention, tu vas casser le verre !'], ['crier', 'hurler', 'Le loup va crier très fort.'],
    ['regarder', 'observer', 'J\'aime regarder les étoiles.'], ['sauter', 'bondir', 'La grenouille aime sauter.'], ['laver', 'nettoyer', 'Il faut laver la table sale.'], ['parler', 'bavarder', 'Les deux amis aiment parler ensemble.']],
  [['copain', 'ami', 'Je joue avec mon copain.'], ['docteur', 'médecin', 'Je suis malade : je vais voir le docteur.'], ['bateau', 'navire', 'Le bateau va sur la mer.'],
    ['vélo', 'bicyclette', 'Je roule sur mon vélo.'], ['voiture', 'automobile', 'Papa conduit la voiture.']],
];
export function synonyme() {
  const groupe = pick(SYNONYMES), [m, ok, phrase] = pick(groupe), faux = shuffle(groupe.filter((x) => x[0] !== m)).slice(0, 3).map((x) => x[1]);
  return {
    say: `Quel mot veut dire presque pareil que :| ${m} ?`, goal: 'Quel mot veut dire <b>presque pareil</b> ?', audio: m, stage: `<div class="cp-big">${word(m, 'cp-word--read')}</div>`,
    layout: 'mots', optSay: true, options: mots([ok, ...faux], ok), answer: ok,
    good: { html: `<b>${m}</b> et <b>${ok}</b> veulent dire presque pareil.`, say: `${m},| ${ok}.| Ces deux mots veulent dire presque pareil.` }, hint: () => lu(phrase),
  };
}

// Le début du mot : [le verbe, avec dé, avec re]
const DEBUTS = 'coller décoller recoller,faire défaire refaire,visser dévisser revisser,coiffer décoiffer recoiffer,plier déplier replier,brancher débrancher rebrancher,charger décharger recharger,lacer délacer relacer'.split(',').map((x) => x.split(' '));
export function debutDuMot() {
  const l = pick(DEBUTS), [m, de, re] = l, encore = Math.random() < 0.5, ok = encore ? re : de, d = encore ? 're' : 'dé';
  return {
    say: encore ? `Quel mot veut dire :| ${m} encore une fois ?` : `Quel mot veut dire le contraire de :| ${m} ?`, goal: encore ? `Quel mot veut dire : ${m} <b>encore une fois</b> ?` : `Quel mot veut dire le <b>contraire</b> de ${m} ?`,
    stage: `<div class="cp-big">${word(m, 'cp-word--read')}</div>`, layout: 'mots', optSay: true, options: mots(l, ok), answer: ok,
    good: { html: `<b><u>${d}</u>${m}</b> : ${encore ? `${m} encore une fois` : `le contraire de ${m}`}.`, say: `${ok}.| ${encore ? 'Avec re, on le fait encore une fois' : 'Avec dé, on fait le contraire'}.` },
    hint: (k) => (k === m ? lu('C\'est le même mot ! Cherche un mot avec un petit morceau devant.') : k === de ? { html: '<b>dé</b> au début : on fait le contraire.', say: 'Avec dé, on fait le contraire.' } : { html: '<b>re</b> au début : on le fait encore une fois.', say: 'Avec re, on le fait encore une fois.' }),
  };
}

// Le mot sans sa dernière lettre, cette lettre, et le mot de la même famille où on l'entend
const MUETTES = ['cha:t:chaton', 'peti:t:petite', 'gran:d:grande', 'gro:s:grosse', 'den:t:dentiste', 'cam:p:camper', 'lon:g:longue', 'ron:d:ronde', 'len:t:lente', 'hau:t:haute', 'froi:d:froide',
  'galo:p:galoper', 'lour:d:lourde', 'ver:t:verte', 'bavar:d:bavarde', 'sau:t:sauter', 'chan:t:chanter', 'toi:t:toiture', 'renar:d:renarde'].map((x) => x.split(':'));
export function muette() {
  const [debut, l, aide] = pick(MUETTES), m = debut + l;
  return {
    say: `Quelle lettre muette finit le mot :| ${m} ?| Pense à :| ${aide}.`, short: `${m}.| Pense à :| ${aide}.`, goal: `Quelle lettre <b>muette</b> finit ce mot ? Pense à <b>${aide}</b>`, audio: m, stage: trou(debut),
    options: mots([l, ...shuffle(['t', 'd', 's', 'g', 'p'].filter((x) => x !== l)).slice(0, 3)], l), answer: l, fill: l,
    good: { html: `<b>${debut}<u>${l}</u></b>, comme dans <b>${aide.replace(m, `${debut}<u>${l}</u>`)}</b>.`, say: `${m},| ${aide}.| Dans le premier mot, la dernière lettre ne s'entend pas.` },
    hint: () => ({ html: `Dis tout doucement : <b>${aide}</b>.<br>La lettre qui se cachait, on l'entend !`, say: `Dis tout doucement :| ${aide}.| La lettre qui se cachait, on l'entend !` }),
  };
}
