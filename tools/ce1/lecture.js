// Les Lanternes du Soir : la réponse et les phrases à éclairer. Les textes eux-mêmes sont relus par tools/check_lecture.py.
const lire = ({ q, s, rep }) => {
  const dit = s.querySelector('.page').textContent;
  if (!q.lire || (q.good.lum || []).some((x) => !dit.includes(x))) return false;
  if (q.order) return q.order.length === q.options.length;
  if (q.touch) return s.querySelectorAll(`[data-part="${rep}"]`).length === 1;
  return q.options.length === 4;
};
export const REGLES = Object.fromEntries('qui ou ordre titre il noms deviner ressentir mots fiches recettes affiches genre histoires'.split(' ').map((id) => [id, lire]));
