// La Cascade des Phrases : les classes de mots sont relues avec des listes, les accords refaits sur l'écran
import { texte } from './outils.js';

const juste = (q) => q.options.find((o) => o.correct).key;
const DETS = 'le la les un une des ce cette ces mon ma mes ta son sa'.split(' '), PRON = 'je tu il elle nous vous ils elles'.split(' '), PROPRES = 'Mahana Léa Paris Tom Zoé Marseille Nina Lyon'.split(' ');
const VERBES = /^(dort|mange|picorent|prépare|chantent|regarde|court|visitons|roule|ranges|saute|choisit|jouaient|traverse|écoutent|garde|parle|fermons|habitent|porte|dessinez|pousse|cherchent|promène|part|apprend|combat|visitent)$/;
const ADJ = /^(petit|grand|grosse|blanc|rouge|vieille|belle|gentil|vert|jolie|déserte|noir|longue|courageux)$/;
const classe = (m) => (PRON.includes(m.toLowerCase()) ? 'p' : DETS.includes(m.toLowerCase()) ? 'd' : PROPRES.includes(m) ? 'N' : ADJ.test(m) ? 'a' : VERBES.test(m) ? 'v' : 'n');
const NOMS = { déterminant: 'd', 'nom commun': 'n', adjectif: 'a', verbe: 'v' };
// Un mot demandé par sa classe : lui seul en est, parmi les réponses
const trouver = ({ but, q, rep }) => { const c = NOMS[but.match(/un (déterminant|nom commun|adjectif|verbe)/)[1]]; return q.options.every((o) => (classe(o.key) === c) === (o.key === rep)); };
const souligne = (s) => texte(s.querySelector('u'));
const tri = ({ s, rep }) => classe(souligne(s)) === rep;
const nom = (x) => (/nom propre \?/.test(x.but) ? tri(x) : trouver(x));
const determinant = (x) => { if (!/va avec/.test(x.but)) return trouver(x); const n = x.t.split(' ').pop(), g = /[sx]$/.test(n) ? 'p' : /^(tortue|pomme|chaise|fleur|voiture)$/.test(n) ? 'f' : 'm', de = (d) => (/s$/.test(d) ? 'p' : /^(la|une|cette|ma)$/.test(d) ? 'f' : 'm'); return x.q.options.every((o) => (de(o.key) === g) === (o.key === x.rep)); };
const mot = ({ q, rep }) => juste(q) === rep;
const point = ({ t, rep }) => rep === (/^(Où|Est-ce|Comment|Pourquoi|Quand|As-tu|Combien|À quelle)/.test(t) ? '?' : /^(Quel|Comme|Que|Bravo|Au secours)/.test(t) ? '!' : '.');
const type = ({ t, rep }) => rep === (/\?$/.test(t) ? 'interrogative' : /^(Ferme|Range|Mange|Ne|Écoute|Prenez|Attends|Donne)/.test(t) ? 'impérative' : 'déclarative');
const exclamer = ({ q, rep }) => q.options.every((o) => /!$/.test(o.key) === (o.key === rep));
const negation = ({ q, rep }) => q.options.every((o) => (/(^| )(ne |n'|Ne |N')/.test(o.key) && !/ne pas/i.test(o.key) && / pas( |\.)/.test(o.key)) === (o.key === rep));
const sujet = ({ t, but, rep }) => { const v = but.match(/« (\S+) »/)[1], avant = t.split(` ${v}`)[0].split(', ').pop(); return avant.toLowerCase() === rep.toLowerCase(); };
const fonction = ({ s, t, rep }) => { const u = souligne(s), m = t.replace(/[.,]/g, '').split(' '), v = m.findIndex((x) => VERBES.test(x)), i = t.replace(/[.,]/g, '').split(' ').indexOf(u.split(' ')[0]), fin = i + u.split(' ').length; return rep === (i === v ? 'verbe' : fin === v ? 'sujet' : 'complément'); };
const pronoms = ({ s, rep }) => { const u = souligne(s), n = /^(Les|Mes)| et /.test(u) ? 's' : '', f = /(maîtresse|poules|Léa et Zoé|sœur|cousines|lune)$/.test(u); return rep === (f ? 'elle' : 'il') + n; };
const pluriel = ({ t, rep }) => rep.endsWith('s') === /(des|les|mes|ces) \?/.test(t) && !/nt$/.test(rep);
const feminin = ({ t, rep }) => rep === `${t.match(/Il est (\S+)\./)[1]}e`;
const GENRE = { f: ['la mer', 'la balle', 'la feuille', 'la girafe', 'la souris', 'la valise', 'la neige', 'l\'aiguille', 'la nuit', 'la rose', 'la chèvre', 'la moto'] };
const devinettes = ({ t, q, rep }) => { const f = /e\.$/.test(t); return q.options.every((o) => (GENRE.f.includes(o.key) === f) === (o.key === rep)); };
const groupe = ({ t, rep }) => rep === `deux ${t.replace(/ ?\?$/, '').split(' ').slice(1).map((m) => `${m}s`).join(' ')}`;
const verbe = ({ t, rep }) => /(nt)$/.test(rep) === /^(Les|Mes|Ces|Tes|Léa et|Tom et)/.test(t);

export const REGLES = {
  ordre: ({ q }) => /^[A-ZÉÈÀO]/.test(q.order[0]) && /[.?!]$/.test(q.order.at(-1)) && q.order.length === q.options.length,
  combien: ({ t, rep }) => t.match(/[.?!]/g).length === +rep, point, type, exclamer, negation, verbe: trouver, sujet, fonction, pronoms, nom, determinant, adjectif: (x) => (/Complète/.test(x.but) ? x.q.options.every((o) => ADJ.test(o.key) === (o.key === x.rep)) : trouver(x)),
  tri, pluriel, feminin, devinettes, groupe, 'verbe-nt': verbe,
  melange: (x) => (/Quel point/.test(x.but) ? point : /sert/.test(x.but) ? type : /émotion/.test(x.but) ? exclamer : /contraire/.test(x.but) ? negation : /Quel mot est/.test(x.but) ? trouver : /sujet du verbe/.test(x.but) ? sujet : /complément/.test(x.but) ? fonction
    : /remplacer/.test(x.but) ? pronoms : /va avec/.test(x.but) ? determinant : /nature/.test(x.but) ? tri : /trou/.test(x.but) ? pluriel : /féminin/.test(x.but) ? feminin : /Qui parle/.test(x.but) ? devinettes : /tout le groupe/.test(x.but) ? groupe : /Accorde le verbe/.test(x.but) ? verbe : mot)(x),
};
