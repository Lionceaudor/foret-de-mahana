// Le Verger des Verbes : chaque verbe est conjugué une deuxième fois, sans passer par le jeu
import { texte } from './outils.js';

const TEMPS = {
  présent: { être: 'suis es est sommes êtes sont', avoir: 'ai as a avons avez ont', er: 'e es e ons ez ent' },
  imparfait: { être: 'étais étais était étions étiez étaient', avoir: 'avais avais avait avions aviez avaient', er: 'ais ais ait ions iez aient' },
  futur: { être: 'serai seras sera serons serez seront', avoir: 'aurai auras aura aurons aurez auront', er: 'erai eras era erons erez eront' },
};
const dire = (inf, temps, n) => {
  if (temps === 'passé composé') return `${dire('avoir', 'présent', n)} ${{ être: 'été', avoir: 'eu' }[inf] || `${inf.slice(0, -2)}é`}`;
  const T = TEMPS[temps], f = (T[inf] || T.er).split(' ')[n];
  return T[inf] ? f : inf.slice(0, -2) + f;
};
// La personne, lue sur le sujet
const qui = (s) => (/^j('|e\b)/i.test(s) ? 0 : /^tu\b/i.test(s) ? 1 : /^nous\b/i.test(s) ? 3 : /^vous\b/i.test(s) ? 4 : /^(ils|elles|les)\b| et /i.test(s) ? 5 : 2);
const juste = (q) => q.options.filter((o) => o.correct).map((o) => o.key).join();
const conjuguer = ({ t, but, rep, q }) => {
  const [, inf, temps] = but.match(/Conjugue (\S+) (?:au |à l')(.+)\./), sujet = t.split(', ').slice(1).join(', ').split('?')[0];
  return juste(q) === rep && rep === dire(inf, temps, qui(sujet));
};
const ER = 'chanter jouer danser dessiner regarder écouter aimer sauter parler'.split(' '), INF = ['être', 'avoir', ...ER];
const formes = (temps) => new Set(INF.flatMap((v) => [0, 1, 2, 3, 4, 5].map((n) => dire(v, temps, n))));
const F = Object.fromEntries(['présent', 'imparfait', 'futur', 'passé composé'].map((x) => [x, formes(x)]));
const quand = (v) => (F['passé composé'].has(v) || F.imparfait.has(v) ? 'passé' : F.futur.has(v) ? 'futur' : 'présent');
const trouver = ({ q, rep }) => q.options.every((o) => ['présent', 'imparfait', 'futur'].some((x) => F[x].has(o.key)) === (o.key === rep));
const moment = ({ s, rep }) => quand(texte(s.querySelector('u'))) === rep;
const bonTemps = ({ t, q, rep }) => { const m = /^(Aujourd|Maintenant|En ce)/.test(t) ? 'présent' : /^(Demain|Plus|L'été)/.test(t) ? 'futur' : 'passé'; return q.options.every((o) => (quand(o.key) === m) === (o.key === rep)); };
const infinitif = ({ t, rep }) => /er$/.test(rep) && t.split(' ')[1].startsWith(rep.slice(0, -2)) && ['présent', 'imparfait', 'futur'].some((x) => dire(rep, x, qui(t)) === t.split(' ')[1]);
const terminaison = ({ t, but, rep }) => { const rad = but.match(/verbe (\S+)\./)[1].slice(0, -2); return t.split(' ')[1] === rad + rep; };
const sujet = ({ t, q, rep }) => { const v = t.split(' ')[1], inf = ER.find((x) => v.startsWith(x.slice(0, -2))); return q.options.every((o) => ['présent', 'futur'].some((x) => dire(inf, x, qui(o.key)) === v) === (o.key === rep)); };
const changer = ({ t, but, rep }) => { const [, s, v] = t.match(/^Aujourd'hui, (.+?) (\S+)\./), inf = ER.find((x) => v.startsWith(x.slice(0, -2))); return rep === dire(inf, but.match(/(imparfait|futur|passé composé)/)[1], qui(s)); };

export const REGLES = {
  trouver, moment, infinitif, terminaison, 'present-etre': conjuguer, 'present-avoir': conjuguer, 'present-er': conjuguer, 'present-sujet': sujet, 'imparfait-etre': conjuguer, 'imparfait-er': conjuguer,
  'futur-etre': conjuguer, 'futur-er': conjuguer, 'passe-etre': conjuguer, 'passe-er': conjuguer, 'bon-temps': bonTemps, changer,
  melange: (x) => (/Conjugue/.test(x.but) ? conjuguer : /infinitif/.test(x.but) ? infinitif : /terminaison/.test(x.but) ? terminaison : /sujet/.test(x.but) ? sujet : changer)(x),
};
