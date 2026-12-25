// « Revoir mes erreurs » : une petite partie avec les questions ratées, tous niveaux mélangés.
// Une question trouvée du premier coup sort de la liste ; sinon elle reste à revoir.
import { save, markDay } from './store.js';
import { worldsFor } from './worlds.js';
import { checkBadges } from './badges.js';
import { checkAmis } from './amis.js';
import { mahanaSVG, look } from './mahana.js';
import { showBadges, showAmis } from './ui.js';
import { sayFr } from './anglais/voice.js';
import { sfx } from './sound.js';
import { confetti } from './confetti.js';
import { nb } from './shell.js';

const SIZE = 8;

// Les erreurs des mondes de la classe du joueur, niveau par niveau
const groups = (p, errors = p.errors) => worldsFor(p).filter((w) => w.open).flatMap((w) => w.levels.map((level) => ({ w, level, refs: errors.filter((e) => e.l === level.id) })))
  .filter((g) => g.refs.length);
const flat = (gs) => gs.flatMap((g) => g.refs);

export const toReview = (p) => flat(groups(p)).length;

export function renderReview(root, p, nav) {
  const mine = flat(groups(p));
  // Les plus anciennes d'abord
  const todo = groups(p, p.errors.filter((e) => mine.includes(e)).slice(0, SIZE));
  if (!todo.length) return nav('#/accueil');
  const review = { total: flat(todo).length, done: 0, coins: 0, refs: [], next };

  function next(shell) {
    if (shell) {
      review.done += review.refs.length;
      review.coins += shell.earned;
      p.stats.seconds += Math.round((Date.now() - shell.t0) / 1000);
    }
    const g = todo.shift();
    if (!g) return end();
    review.refs = g.refs;
    g.w.game(root, g.level, p, nav, review);
  }

  function end() {
    const left = toReview(p);
    markDay(p);
    const fresh = checkBadges(p), amis = checkAmis(p);
    save();
    const msg = left ? `Bravo d'avoir réessayé ! Il reste ${left} question${left > 1 ? 's' : ''} à revoir.` : 'Tu as corrigé toutes tes erreurs ! Mahana est très fière de toi !';
    root.innerHTML = `
    <div class="screen end">
      <div class="end__mahana decor decor--${p.decor}">${mahanaSVG({ mood: 'cheer', ...look(p), size: 180, corps: true })}</div>
      <div class="end__panel">
        <h1 class="end__title">${left ? 'Bien joué !' : 'Plus aucune erreur !'}</h1>
        <p class="end__msg">${nb(msg)}</p>
        <div class="end__gains"><div class="end__gain"><b>🪙 +${review.coins}</b></div></div>
        ${left ? '<button class="btn btn--big btn--block" data-again>Continuer à revoir 🔁</button>' : ''}
        <button class="btn btn--block ${left ? 'btn--ghost' : 'btn--big'}" data-home>Retour à l'accueil 🏠</button>
      </div>
    </div>`;
    sfx.win();
    confetti({ count: 120 });
    if (p.classe === 'CP') sayFr(msg);
    setTimeout(() => showBadges(fresh).then(() => showAmis(amis)), 600);
    root.querySelector('[data-again]')?.addEventListener('click', () => { sfx.tap(); renderReview(root, p, nav); });
    root.querySelector('[data-home]').onclick = () => { sfx.tap(); nav('#/accueil'); };
  }

  next();
}
