// La Ruche des Sons : les règles d'orthographe sont réappliquées sur le mot affiché
import { el, texte } from './outils.js';

const DOUX = /^[eéèêiîy]/, VOYELLE = /[aeiouyéèêâîôû]/;
const juste = (q) => q.options.find((o) => o.correct).key;
// Le mot complété, relu sur l'écran ; et ce qui suit le trou
const complet = ({ t, q, bon }) => { const m = t.replace('?', q.fill); return bon.startsWith(m) ? m : ''; };
const apres = (t) => t.split('?')[1] || '';
const lire = (f) => ({ s, rep }) => { const u = s.querySelector('u'), m = texte(s), i = m.indexOf(u.textContent); return f(u.textContent, m[i - 1] || '', m.slice(i + u.textContent.length)) === rep; };
const c = lire((_, a, z) => (DOUX.test(z) ? 's' : 'k')), g = lire((_, a, z) => (DOUX.test(z) ? 'j' : 'gu')), s = lire((x, a, z) => (x.length === 1 && VOYELLE.test(a) && VOYELLE.test(z[0] || '') ? 'z' : 's'));
const trou = (f) => (x) => !!complet(x) && juste(x.q) === x.rep && f(x.rep, apres(x.t), x.t);
const REGLE = {
  'ecrire-s': trou((r, z) => (r === 'c' ? DOUX.test(z) : r === 'ç' ? /^[aou]/.test(z) : true)),
  'ecrire-k': trou((r, z) => (r === 'c' ? !DOUX.test(z) : true)),
  'ecrire-g': trou((r, z) => (r === 'gu') === DOUX.test(z)),
  'ecrire-j': trou((r, z) => (r === 'g' ? DOUX.test(z) : r === 'ge' ? /^[aou]/.test(z) : /^[aou]/.test(z))),
  'ecrire-o': trou((r, z) => (r === 'eau' ? !z : true)),
  'ecrire-an': trou((r, z) => /^[mbp]/.test(z) === r.endsWith('m')),
  'ecrire-in': trou((r, z) => /^[mbp]/.test(z) === r.endsWith('m')),
  'ecrire-f': trou(() => true),
  'ecrire-ille': trou((r, z, t) => (r === 'ille') === t.startsWith('une ')),
  'ecrire-m': trou((r, z) => (r === 'm') === /^[mbp]/.test(z)),
  accents: trou((r) => 'éèê'.includes(r)),
};
const SON = { oin: /oin/, ien: /ien/, ion: /ion/, ail: /ail/, eil: /(?<!u)eil/, euil: /euil/, ouil: /ouil/, gn: /gn/, ch: /ch/, oi: /oi(?!n)/ };
const longs = ({ but, q, rep }) => { const son = but.match(/« (\w+) »/)[1]; return q.options.filter((o) => SON[son].test(o.key)).map((o) => o.key).join() === rep; };
const sansAccent = ({ q, rep }) => /e(tt|ss|rr|ll)/.test(rep) && q.options.every((o) => (o.key === rep) === !/[éè](tt|ss|rr|ll)/.test(o.key));
const muettes = (x) => { const m = complet(x).split(' ').at(-1), famille = x.bon.match(/comme dans (\S+)\./)[1]; return !!m && famille.slice(0, m.length - 1) === m.slice(0, -1) && (famille[m.length - 1] === m.at(-1) || (m === 'blanc' && famille === 'blanche')); };
const mot = (x) => !!complet(x) && juste(x.q) === x.rep;
const syllabes = ({ q, bon }) => q.order.join('') === bon && q.order.every((o) => q.options.some((k) => k.key === o));

export const REGLES = {
  ...REGLE, c, g, s, longs, 'sans-accent': sansAccent, muettes, 'petits-mots': mot, metiers: mot, syllabes, pieges: syllabes,
  melange: (x) => (/quel son/.test(x.but) ? { c, g, s }[x.but.match(/lettre (\w)/)[1]](x) : /entend-on/.test(x.but) ? longs(x) : /muette/.test(x.but) ? muettes(x) : /bien écrit/.test(x.but) && !x.t ? sansAccent(x)
    : /m ou n/.test(x.but) ? REGLE['ecrire-m'](x) : /« ill »/.test(x.but) ? REGLE['ecrire-ille'](x) : mot(x)),
};
