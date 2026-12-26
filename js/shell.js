// Cadre commun à tous les jeux : barre du haut, Mahana, question, image, panneau des réponses et des indices, fin de manche.
import { mahanaSVG, look, coffreSVG } from './mahana.js';
import { sfx } from './sound.js';
import { confetti } from './confetti.js';
import { save, markDay, coffrePret } from './store.js';
import { checkBadges } from './badges.js';
import { calm, coinsHTML, showBadges, showAmis, confirmDialog } from './ui.js';
import { AMIS, amiSVG, amiProgress, checkAmis } from './amis.js';
import { testToolsHTML, bindTestTools } from './test.js';
import { sayFr } from './anglais/voice.js';

export const PRAISE = ['Bravo !', 'Génial !', 'Super !', 'Bien joué !', 'Excellent !', 'Parfait !', 'Waouh, bravo !', 'Mahana fait la fête !'];
export const AGAIN = ['Presque !', 'Tu y es presque !', 'Pas de souci, on réessaie !', 'Courage, tu vas trouver !'];
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
// Espace insécable avant ! ? : pour éviter qu'ils partent seuls à la ligne, et pas de coupure après le tiret de « -er » ni dans « y a-t-il » (\u2060)
export const nb = (html) => html.replace(/ ([!?:;»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;').replace(/-t-/g, '-\u2060t-\u2060').replace(/-(?=tu\b)/g, '-\u2060').replace(/(^|[\s>])-(?=\p{L})/gu, '$1-\u2060');

// Hasard rejouable : avec la même graine, « make » refait exactement les mêmes questions
function seeded(seed, make) {
  const random = Math.random;
  Math.random = () => { // mulberry32
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
  try { return make(); } finally { Math.random = random; }
}

// Les questions d'une manche. Chacune porte sa référence { l: niveau, s: graine, i: rang } : c'est elle qu'on garde
// dans p.errors si l'enfant se trompe, et review.refs (js/revoir.js) permet de refaire les mêmes questions.
export function roundOf(level, makeRound, review) {
  const round = (s) => seeded(s, () => makeRound(level));
  if (review) return review.refs.map((ref) => { const qs = round(ref.s); return { ...qs[ref.i % qs.length], ref }; });
  const s = Math.floor(Math.random() * 2 ** 31);
  return round(s).map((q, i) => ({ ...q, ref: { l: level.id, s, i } }));
}

const MAX_ERRORS = 30; // les plus anciennes s'effacent

// review : partie « Revoir mes erreurs », qui enchaîne plusieurs niveaux (js/revoir.js)
export function gameShell(root, level, p, nav, replay, review) {
  if (!review) { p.last = level.id; save(); } // l'accueil propose de reprendre ici
  // Un niveau déjà réussi avec 3 étoiles rapporte moitié moins de pièces : on avance plutôt que de rejouer le plus facile
  const mastered = (p.levels[level.id]?.stars || 0) >= 3;
  const pay = (n) => (mastered ? Math.ceil(n / 2) : n);
  root.innerHTML = `
  <div class="screen game game--${level.world} game--${level.matiere} game--${level.classe}">
    ${testToolsHTML()}
    <header class="topbar">
      <button class="icon-btn" data-quit aria-label="Arrêter">✕</button>
      <div class="progress"><div class="progress__bar"></div>${level.world === 'bus' ? AMIS.slice(0, 8).map((a) => `<i>${amiSVG(a, 30)}</i>`).join('') : level.world === 'dauphins-cp' || level.matiere === 'decouvrir' ? '<i></i>'.repeat(8) : ''}</div>
      <span data-coins>${coinsHTML(p.coins)}</span>
    </header>
    <div class="talk talk--game">
      <div data-mahana>${mahanaSVG({ mood: 'happy', ...look(p), size: 76 })}</div>
      <div class="bubble goal"><span data-goal></span></div>
    </div>
    <div class="game__view"><div class="game__stage" data-stage></div></div>
    <div class="game__panel" data-panel>
      <div class="game__say" data-bubble aria-live="polite"></div>
      <div class="game__answers" data-answers></div>
      <div class="sheet" data-sheet></div>
    </div>
  </div>`;

  const $ = (s) => root.querySelector(s);
  // L'image rétrécit s'il le faut : la question et les réponses restent toujours à l'écran
  const view = $('.game__view'), stage = $('[data-stage]'), indice = $('[data-bubble]');
  // et la place d'un indice est gardée dessous, sauf si elle en a besoin : elle ne bouge pas quand il arrive
  const INDICE = 140;
  let place = 0; // hauteur donnée à l'image
  const fit = new ResizeObserver(() => {
    stage.style.height = 'auto';
    const h = stage.offsetHeight, libre = view.offsetHeight;
    stage.style.height = '';
    place = Math.min(libre, Math.max(h, indice.textContent ? place : libre - INDICE));
    view.style.gridTemplateRows = `${place}px`;
    stage.style.scale = Math.min(1, place / stage.offsetHeight);
  });
  fit.observe(view); fit.observe(stage);
  const shell = {
    $,
    earned: 0,
    t0: Date.now(),
    setMood(mood) { $('[data-mahana]').innerHTML = mahanaSVG({ mood, ...look(p), size: 76 }); },
    say(html) { const b = $('[data-bubble]'); b.innerHTML = nb(html); b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); },
    goal(html) { $('[data-goal]').innerHTML = nb(html); $('[data-bubble]').innerHTML = ''; }, // nouvelle question : l'indice d'avant s'efface
    progress(f) {
      if (review) f = (review.done + f * review.refs.length) / review.total;
      $('.progress__bar').style.width = `${Math.min(1, f) * 100}%`;
      root.querySelectorAll('.progress i').forEach((x, i) => x.classList.toggle('est-monte', i < Math.round(f * 8))); // les passagers du Bus Rouge, les dauphins de la Croisière, les nénuphars de la Mare, les fleurs de la Serre
    },
    missed(q) { // question ratée : à revoir
      if (q.ref && !p.errors.includes(q.ref)) p.errors = [...p.errors, q.ref].slice(-MAX_ERRORS);
      p.stats.wrong++; save();
    },
    found(q, attempts) { // en révision, trouvée du premier coup : elle n'est plus à revoir
      if (review && q.ref && !attempts) { // sans ref : reposée juste après une erreur
        p.errors = p.errors.filter((e) => e !== q.ref);
        p.stats.fixed = (p.stats.fixed || 0) + 1; // absent des sauvegardes d'avant les badges de révision
      }
      p.stats.correct++;
      if (attempts) p.stats.recovered++;
    },
    // Le bouton de la question suivante (last : c'était la dernière du niveau)
    nextBtn: (last, fn) => ({ label: last && !review ? 'Voir mes étoiles ⭐' : 'Continuer ➜', fn }),
    addCoins(n) { // renvoie les pièces vraiment gagnées
      n = pay(n);
      p.coins += n; shell.earned += n; save();
      const c = $('[data-coins]');
      c.innerHTML = coinsHTML(p.coins);
      c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
      setTimeout(sfx.coin, 250);
      return n;
    },
    burst(el, count = 35) {
      const r = el?.getBoundingClientRect();
      confetti({ count, spread: 0.6, x: r ? r.left + r.width / 2 : innerWidth / 2, y: r ? r.top : innerHeight / 2 });
    },
    // Question terminée : l'explication reste affichée, les boutons arrivent sous les réponses
    sheet(kind, buttons, coins) {
      calm(root);
      const s = $('[data-sheet]');
      s.className = `sheet sheet--${kind} is-open`;
      $('[data-panel]').className = `game__panel is-${kind}`;
      s.innerHTML = buttons.map((b, i) => `<button class="btn ${b.ghost ? 'btn--ghost' : ''}" data-b="${i}">${b.label}${coins && !b.ghost ? ` <small>+${coins} 🪙</small>` : ''}</button>`).join('');
      buttons.forEach((b, i) => { s.querySelector(`[data-b="${i}"]`).onclick = () => { sfx.tap(); b.fn(); }; });
    },
    closeSheet() { calm(root); $('[data-sheet]').className = 'sheet'; $('[data-panel]').className = 'game__panel'; },
    // seuils : nombre d'erreurs maximum pour 3 étoiles, puis pour 2 étoiles
    finish(errors, [three, two] = [1, 4]) {
      calm(root);
      if (review) return review.next(shell);
      const stars = errors <= three ? 3 : errors <= two ? 2 : 1;
      const prev = p.levels[level.id] || { stars: 0, plays: 0 };
      p.levels[level.id] = { stars: Math.max(prev.stars, stars), plays: prev.plays + 1 };
      p.stats.rounds++;
      if (errors === 0) p.stats.perfect++;
      p.stats.seconds += Math.round((Date.now() - shell.t0) / 1000);
      const bonus = pay(stars * 5);
      p.coins += bonus;
      markDay(p);
      const fresh = checkBadges(p);
      const amis = checkAmis(p);
      save();
      renderEnd(root, level, p, nav, replay, { stars, earned: shell.earned + bonus, bonus, fresh, amis, mastered, improved: stars > prev.stars && prev.plays > 0 });
    },
  };

  $('[data-quit]').onclick = async () => {
    sfx.tap();
    if (await confirmDialog('Tu veux faire une pause ?<br><small>Tes pièces sont gardées 🪙</small>', 'Oui, pause', 'Non, je continue')) nav(review ? '#/accueil' : `#/monde/${level.world}`);
  };
  bindTestTools(shell);
  return shell;
}

function renderEnd(root, level, p, nav, replay, { stars, earned, bonus, fresh, amis, mastered, improved }) {
  const msg = stars === 3 ? 'Incroyable ! Tu maîtrises ! 🏆'
    : stars === 2 ? 'Super travail ! Encore un petit effort pour la 3ᵉ étoile !'
    : 'Bravo d\'avoir persévéré jusqu\'au bout ! Chaque essai t\'aide à progresser 🌱';
  const nextLevel = level.next; // niveau suivant du même chapitre (posé par worlds.js)
  // L'ami le plus près d'être gagné
  const near = AMIS.filter((a) => !p.amis.includes(a.id)).map((a) => ({ a, ...amiProgress(p, a) })).sort((x, y) => y.n / y.goal - x.n / x.goal)[0];
  root.innerHTML = `
  <div class="screen end">
    <div class="end__mahana decor decor--${p.decor}">${mahanaSVG({ mood: 'cheer', ...look(p), size: 180, corps: true })}</div>
    <div class="end__panel">
      <h1 class="end__title">Niveau réussi !</h1>
      <div class="end__stars" role="img" aria-label="${stars} étoile${stars > 1 ? 's' : ''} sur 3">${[0, 1, 2].map((i) => `<span class="star star--big" data-s="${i}">★</span>`).join('')}</div>
      <p class="end__msg">${nb(msg)}</p>
      ${improved ? '<p class="chip chip--gold">Nouveau record ! 🎉</p>' : ''}
      <div class="end__gains">
        <div class="end__gain"><b>🪙 +${earned}</b><small>dont ${bonus} de bonus</small></div>
        ${near ? `<div class="end__gain end__ami">${amiSVG(near.a, 48, { locked: true })}<span><small>Prochain ami</small><span class="ami-card__bar"><i style="width:${Math.round((near.n / near.goal) * 100)}%"></i></span><small>${near.n}/${near.goal} ${near.unit}</small></span></div>` : ''}
      </div>
      ${mastered ? '<small class="end__note">Niveau déjà réussi à 3 ⭐ : moitié des pièces. Un nouveau niveau t\'en donnera plus !</small>' : ''}
      ${nextLevel ? '<button class="btn btn--block" data-next>Niveau suivant ➜</button>' : ''}
      ${coffrePret(p, level.coffre) ? `<button class="btn btn--block end__coffre" data-map>${coffreSVG()} Ouvrir le coffre</button>` : ''}
      <div class="end__btns">
        <button class="btn btn--ghost" data-again>Rejouer 🔁</button>
        <button class="btn btn--ghost" data-map>Le sentier 🗺️</button>
      </div>
    </div>
  </div>`;
  sfx.win();
  confetti({ count: 120 });
  if (level.fr) sayFr(`Niveau réussi ! ${msg}`); // CP : l'enfant ne lit pas encore tout seul
  root.querySelectorAll('[data-s]').forEach((el, i) => {
    if (i < stars) setTimeout(() => { el.classList.add('is-on'); sfx.star(i); }, 500 + i * 450);
  });
  setTimeout(() => showBadges(fresh).then(() => showAmis(amis)), 600 + stars * 450);
  root.querySelector('[data-next]')?.addEventListener('click', () => { sfx.tap(); nav(`#/lecon/${nextLevel.id}`); });
  root.querySelector('[data-again]').onclick = () => { sfx.tap(); replay(); };
  root.querySelectorAll('[data-map]').forEach((b) => (b.onclick = () => { sfx.tap(); nav(`#/monde/${level.world}`); }));
}
