// Bilan pour les parents : ce qui est acquis et ce qui coince, dans les mondes de la classe du joueur.
// Tout vient de worlds.js : un nouveau monde y apparaît sans rien ajouter ici.
import { classeOf, levelStars } from './store.js';
import { worldsFor } from './worlds.js';
import { esc } from './ui.js';
import { nb } from './shell.js';
import { sfx } from './sound.js';

const STATUS = { acquis: 'Acquis', cours: 'En cours', coince: 'À retravailler', rien: 'Pas commencé' };
const STUCK = 3; // questions à revoir à partir desquelles un niveau coince

const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

// Chaque monde ouvert avec l'état de ses niveaux : { w, rows: [{ w, l, stars, errors, status }] }
export const bilan = (p) => worldsFor(p).filter((w) => w.open).map((w) => ({
  w,
  rows: w.levels.filter((l) => !l.soon).map((l) => {
    const stars = levelStars(p, l.id), errors = p.errors.filter((e) => e.l === l.id).length;
    const status = stars === 1 || errors >= STUCK ? 'coince' : stars === 3 ? 'acquis' : stars || errors ? 'cours' : 'rien';
    return { w, l, stars, errors, status };
  }),
}));

export function renderBilan(root, p, nav) {
  const worlds = bilan(p), all = worlds.flatMap((x) => x.rows);
  const count = (rows, status) => rows.filter((r) => r.status === status).length;
  const stuck = all.filter((r) => r.status === 'coince').sort((a, b) => b.errors - a.errors || a.stars - b.stars);
  const last = p.days.at(-1);
  const played = last ? `${plural(p.days.length, 'jour')} de jeu, le dernier ${new Date(`${last}T12:00`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}` : 'Pas encore de niveau terminé';

  const why = (r) => (r.errors >= STUCK ? `${r.errors} questions à revoir` : '1 étoile sur 3');
  const chapterOf = ({ w, l }) => w.chapters?.find((c) => c.id === l.chapter);

  const stuckRow = (r) => `
    <button class="opt-row" data-lesson="${r.l.id}">
      <span class="opt-row__icon">${r.l.emoji}</span>
      <span class="opt-row__txt"><b>${esc(r.l.title)}</b><small>${esc([r.w.topic, chapterOf(r)?.title].filter(Boolean).join(' : '))}</small><small class="bilan__why">${why(r)}</small></span>
      <span class="pill">Leçon</span>
    </button>`;

  const levelRow = (r, i, rows) => {
    const c = chapterOf(r);
    return `${c && c !== (i && chapterOf(rows[i - 1])) ? `<h3>${esc(c.title)}</h3>` : ''}
      <p class="bilan__level"><span>${esc(r.l.title)}</span><b class="etat etat--${r.status}">${STATUS[r.status]}</b></p>`;
  };

  root.innerHTML = nb(`
  <div class="screen settings">
    <header class="topbar"><button class="icon-btn" data-back aria-label="Retour">←</button><h1 class="topbar__title">📈 Bilan</h1><span class="topbar__spacer"></span></header>
    <section class="opt">
      <div class="opt-row"><span class="opt-row__icon">${p.avatar}</span><span class="opt-row__txt"><b>${esc(p.name)}, ${classeOf(p)}</b><small>${played}</small></span></div>
      <div class="opt-stats">${['acquis', 'cours', 'coince'].map((s) => `<div><b>${count(all, s)}</b><small class="etat etat--${s}">${STATUS[s]}</small></div>`).join('')}</div>
      <p class="bilan__note">Un niveau est acquis avec 3 étoiles. Il est à retravailler avec 1 seule étoile, ou à partir de ${STUCK} questions à revoir.</p>
    </section>
    <section class="opt">
      <h2>🔁 À retravailler</h2>
      ${stuck.map(stuckRow).join('') || `<p class="bilan__note">${count(all, 'rien') === all.length ? 'Le bilan se remplit dès le premier niveau joué.' : 'Rien ne coince pour le moment.'}</p>`}
    </section>
    <section class="opt">
      <h2>🗺️ Matière par matière</h2>
      ${worlds.map(({ w, rows }) => `
      <details class="bilan__world">
        <summary class="opt-row">
          <span class="opt-row__icon">${w.emoji}</span>
          <span class="opt-row__txt"><b>${w.topic}</b><small>${count(rows, 'acquis')} acquis sur ${rows.length}</small>
            <span class="tige" aria-hidden="true">${rows.map((r) => `<i class="etat--${r.status}"></i>`).join('')}</span></span>
        </summary>
        ${rows.map(levelRow).join('')}
      </details>`).join('')}
    </section>
  </div>`);
  root.querySelector('[data-back]').onclick = () => { sfx.tap(); nav('#/options'); };
  root.querySelectorAll('[data-lesson]').forEach((b) => (b.onclick = () => { sfx.tap(); nav(`#/lecon/${b.dataset.lesson}`); }));
}
