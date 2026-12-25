// Mode test, caché : 5 touches sur le titre « Options », puis le code parent.
// Tout est ouvert et rien n'est enregistré : en quittant (ou en rechargeant la page), la vraie progression revient.
import { isTest } from './store.js';
import { sfx } from './sound.js';

// Les boutons ajoutés en haut d'un jeu
export const testToolsHTML = () => (isTest() ? '<div class="test-tools"><button data-solve>✅ Répondre</button><button data-finish>🏁 Finir</button></div>' : '');

export function bindTestTools(S) {
  if (!isTest()) return;
  S.$('[data-solve]').onclick = () => solve(S);
  S.$('[data-finish]').onclick = () => { sfx.tap(); S.finish(0); };
}

// Joue la bonne réponse à la place de l'enfant ; si elle est déjà donnée, passe à la suite
function solve({ $, setClock }) {
  const all = (s) => [...$('.game').querySelectorAll(s)];
  const suite = all('.sheet.is-open .btn').pop();
  if (suite) return suite.click();
  if ($('[data-lu]')) return $('[data-lu]').click();
  const answer = $('[data-stage]').dataset.answer;
  const cards = all('.mcard:not(.is-matched)'), first = cards.find((c) => c.classList.contains('is-open')) || cards[0];
  if (first) return cards.filter((c) => c.dataset.pair === first.dataset.pair && c !== first).concat(first).forEach((c) => c.click());
  const next = all('.ocard:not(.is-placed)').sort((a, b) => a.dataset.t - b.dataset.t)[0];
  if (next) return next.click();
  if ($('[data-pay]')) {
    all('[data-v]').filter((b) => ('ok' in b.dataset) !== (b.getAttribute('aria-pressed') === 'true')).forEach((b) => b.click());
    return $('[data-pay]').click();
  }
  if ($('[data-haut]')) { // une barre à faire monter
    const reste = () => answer - $('.is-ici').dataset.h;
    while (reste()) $(`[data-d="${Math.sign(reste())}"]`).click();
    return $('[data-haut]').click();
  }
  if ($('[data-check]')) { setClock(); return $('[data-check]').click(); }
  if ($('[data-k]')) return [...answer, 'OK'].forEach((k) => $(`[data-k="${k}"]`).click());
  if ($('[data-part]')) return all(`[data-part="${answer}"]`).forEach((e) => e.dispatchEvent(new MouseEvent('click', { bubbles: true }))); // un dessin SVG n'a pas de click()
  all('.option').find((o) => 'ok' in o.dataset || (answer && o.dataset.key === answer))?.click();
}
