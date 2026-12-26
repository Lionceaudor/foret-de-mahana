// Le Ruisseau Curieux : les familles d'animaux, les êtres vivants, le thermomètre et la lampe sont vérifiés sans passer par le jeu
import { texte } from './outils.js';

const VIVANT = /escargot|arbre|poisson|champignon|fleur|abeille|fillette|cactus/;
const PEAUX = { poils: /lapin|ours|chat|cheval|renard/, plumes: /chouette|canard|poule|aigle|manchot/, écailles: /poisson|serpent|lézard|crocodile/, 'six pattes': /fourmi|abeille|coccinelle|criquet/ };
const LIQUIDE = /lait|jus|miel|pluie|huile/;
// Trois dessins justes sur six, et rien que ceux-là
const tri = (bons) => ({ s, q }) => { const l = [...s.querySelectorAll('[data-part]')]; return q.tous && l.length === 6 && l.filter((x) => x.dataset.part === 'oui').length === 3 && l.every((x) => (x.dataset.part === 'oui') === bons.test(texte(x))); };
const cours = ({ q }) => q.options.length === 3 && !!q.stage;
const quatre = ({ q }) => q.options.length === 4 && !!q.stage;
const range = (n) => ({ q }) => q.order.length === n && new Set(q.order).size === n && q.options.length === n;
const PLANTE = ['herbe', 'ble', 'feuille', 'gland', 'salade', 'fleur'];

export const REGLES = {
  vivant: tri(VIVANT), besoins: cours, peau: (x) => tri(PEAUX[Object.keys(PEAUX).find((k) => x.but.includes(k))])(x),
  graine: ({ q }) => (q.order ? new Set(q.order).size === q.order.length : cours({ q })), petits: ({ q }) => (q.options || q.order).length > 2, habitat: quatre, menu: cours,
  chaine: (x) => range(3)(x) && PLANTE.includes(x.q.order[0]) && !x.q.order.slice(1).some((k) => PLANTE.includes(k)),
  grandir: cours, aliments: quatre, sante: ({ q }) => !!q.options || q.touch, eau: cours, matiere: quatre, outils: cours, courant: cours,
  etat: ({ but, rep }) => (rep === 'liquide') === LIQUIDE.test(but),
  // Le haut du rouge, relu sur les traits du dessin : 3,5 points par degré
  degres: ({ s, rep }) => (164 - Number(s.querySelector('path[stroke="#e0453c"]').getAttribute('d').match(/184V([\d.]+)/)[1])) / 3.5 === Number(rep),
  lampe: ({ q }) => q.options?.length > 1 || q.touch,
};
