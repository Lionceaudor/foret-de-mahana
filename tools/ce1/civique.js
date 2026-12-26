// La Rue des Voisins : les voix sont recomptées ; les dessins à toucher, le tri et les droits sont vérifiés sans passer par le jeu
import { nombres, texte } from './outils.js';

const cours = ({ q }) => q.options.length === 3 && !!q.stage;
const tri = (bons) => ({ s, q }) => { const l = [...s.querySelectorAll('[data-part]')]; return q.tous && l.length === 6 && l.filter((x) => x.dataset.part === 'oui').length === 3 && l.every((x) => (x.dataset.part === 'oui') === bons.test(texte(x))); };
const BACS = { jaune: /plastique|conserve|journal|carton/, verre: /en verre/, compost: /banane|trognon|épluchures/, ordures: /éponge|brosse/ };
const PAYS = { france: '🇫🇷', italie: '🇮🇹', belgique: '🇧🇪', allemagne: '🇩🇪', espagne: '🇪🇸', suisse: '🇨🇭', uk: '🇬🇧', irlande: '🇮🇪', paysbas: '🇳🇱' };

export const REGLES = {
  politesse: cours, calmer: cours, moquerie: cours, differences: cours, droits: cours, egalite: cours, mairie: cours, ecrans: cours, internet: cours, secours: cours,
  emotions: ({ q }) => q.options.length === 4,
  regles: ({ q, rep, but }) => q.options.length === 2 && (rep === 'interdit') === /téléphone|cailloux|Copier|surnom|tout seul/.test(but),
  devoirs: ({ q, rep, but }) => q.options.length === 2 && (rep === 'un devoir') === /Respecter|Écouter|Prendre soin|Arriver|Ramasser/.test(but),
  symboles: tri(/tricolore|Marseillaise|coq|14 juillet/), gestes: tri(/vélo|éteindre|douche|trier|réparer|planter/),
  drapeau: (x) => (x.q.options.length === 4 ? x.t.includes(PAYS[x.rep]) : cours(x)),
  devise: ({ q, rep }) => q.options.length === 3 && ['Liberté', 'Égalité', 'Fraternité'].includes(rep),
  vote: ({ s, but, rep }) => {
    const l = [...s.querySelectorAll('.voix li')].map((x) => [texte(x.querySelector('small')), nombres(texte(x.querySelector('b')))[0]]), m = Math.max(...l.map(([, n]) => n));
    return l.length === 3 && (/Combien/.test(but) ? l.reduce((a, [, n]) => a + n, 0) === Number(rep) : l.filter(([, n]) => n === m).length === 1 && l.find(([, n]) => n === m)[0] === rep);
  },
  maison: (x) => (x.q.touch ? tri(/feu|couteau|médicaments|prise|lessive|scie/)(x) : cours(x)),
  rue: ({ q }) => (q.order ? q.order.length === 4 : q.options.length === 3), tri: ({ q, but, rep }) => q.options.length === 4 && BACS[rep].test(but) && Object.values(BACS).filter((x) => x.test(but)).length === 1,
};
