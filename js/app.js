// La Forêt de Mahana — point d'entrée, navigation et écrans principaux.
import * as store from './store.js';
import { sfx } from './sound.js';
import { mahanaSVG, itemSVG, coffreSVG, look, TABS, CATALOG, findItem } from './mahana.js';
import { isNoel, dodos, garlandHTML, snowHTML } from './noel.js';
import { AMIS, amiOf, amiSVG, amiProgress, checkAmis, unlockOf } from './amis.js';
import { nb } from './shell.js';
import { MATIERES, world, worldsFor, findLevel, isUnlocked, levelToPlay, ouvrirCoffre } from './worlds.js';
import { renderReview, toReview } from './revoir.js';
import { renderBilan } from './bilan.js';
import { badgesFor, checkBadges } from './badges.js';
import { sayFr, soon, hush } from './anglais/voice.js';
import { esc, modal, calm, coinsHTML, starsHTML, confirmDialog, showBadges, showAmis, showCoffre, parentGate } from './ui.js';
import { confetti } from './confetti.js';
import './emojis.js';

// Safari (iPhone) ignore user-scalable=no : on bloque le pincement à la main
document.addEventListener('gesturestart', (e) => e.preventDefault());

const root = document.getElementById('app');
const AVATARS = ['🐼', '🦊', '🐰', '🐨', '🦉', '🐢', '🦔', '🐸', '🦋', '🐿️', '🐱', '🦄'];

export function nav(hash) {
  if (location.hash === hash) route(); else location.hash = hash;
}

function route() {
  const hash = location.hash || '#/';
  const p = store.current();
  const [, page, arg] = hash.split('/');
  window.scrollTo(0, 0);
  calm(root);
  hush();
  document.querySelector('.snow')?.remove();
  document.querySelectorAll('.modal').forEach((m) => m.remove()); // ferme les fenêtres restées ouvertes

  document.querySelector('.mainnav')?.remove();
  renderTestBar();
  if (page === 'nouveau') return renderNewProfile();
  if (!p || page === 'profils' || page === '' || page === undefined) {
    if (!store.getState().profiles.length) return renderNewProfile(true);
    if (!p || page === 'profils') return renderProfiles();
  }
  switch (page) {
    case 'monde': return world(arg) ? renderMap(p, world(arg)) : nav('#/accueil');
    case 'lecon': {
      const f = findLevel(arg);
      return f ? f.w.lesson(root, f.level, p, nav) : nav('#/accueil');
    }
    case 'jeu': {
      const f = findLevel(arg);
      return f ? f.w.game(root, f.level, p, nav) : nav('#/accueil');
    }
    case 'revoir': return renderReview(root, p, nav);
    case 'garde-robe': return renderShop(p, arg);
    case 'amis': return renderAmis(p);
    case 'badges': return renderBadges(p);
    case 'options': return renderOptions(p);
    case 'bilan': return renderBilan(root, p, nav);
    case 'modifier': return renderNewProfile(false, p);
    default: return renderHome(p);
  }
}

// ---------- Profils ----------

function renderProfiles() {
  const { profiles } = store.getState();
  root.innerHTML = `
  <div class="screen profiles">
    <div class="home__scene decor decor--foret">
      <div class="duo">${mahanaSVG({ mood: 'cheer', size: 150, corps: true })}</div>
      <div class="bubble" data-ask>Qui vient jouer avec moi&nbsp;?</div>
    </div>
    <div class="home__panel">
    <h1 class="logo">La Forêt de Mahana</h1>
    <div class="profile-list">
      ${profiles.map((p) => `
        <button class="profile" data-id="${p.id}">
          <span class="profile__avatar">${p.avatar}</span>
          <span class="profile__name">${esc(p.name)}</span>
          <span class="profile__meta"><b class="classe-tag">${store.classeOf(p)}</b><span>⭐ ${store.totalStars(p)}</span><span>🪙 ${p.coins}</span></span>
        </button>`).join('')}
      <button class="profile profile--add" data-add><span class="profile__avatar">➕</span><span class="profile__name">Ajouter</span></button>
    </div>
    <button class="link-btn" data-manage>🗑️ Supprimer un profil</button>
    </div>
  </div>`;
  root.querySelectorAll('[data-id]').forEach((b) => (b.onclick = () => { sfx.tap(); store.selectProfile(b.dataset.id); nav('#/accueil'); }));
  root.querySelector('[data-add]').onclick = () => { sfx.tap(); nav('#/nouveau'); };
  root.querySelector('[data-manage]').onclick = async () => {
    sfx.tap();
    if (!(await parentGate('Pour supprimer un profil, demande à un adulte.'))) return;
    root.classList.add('is-managing');
    root.querySelector('[data-ask]').textContent = 'Touche le profil à supprimer';
    root.querySelectorAll('[data-id]').forEach((b) => {
      b.onclick = async () => {
        const p = store.getState().profiles.find((x) => x.id === b.dataset.id);
        if (await confirmDialog(`Supprimer le profil de <b>${esc(p.name)}</b> ?<br><small>Toute sa progression sera effacée.</small>`, 'Supprimer', 'Annuler')) {
          store.deleteProfile(p.id);
        }
        root.classList.remove('is-managing');
        renderProfiles();
      };
    });
  };
}

// Nouveau profil, ou modification du prénom, de l'animal et de la classe (edit = le joueur)
function renderNewProfile(first = false, edit = null) {
  let avatar = edit?.avatar || AVATARS[0];
  let classe = edit ? store.classeOf(edit) : null; // pour un nouveau profil, la classe est choisie exprès
  root.innerHTML = `
  <div class="screen newprofile">
    ${first ? '' : `<header class="topbar"><button class="icon-btn" data-back aria-label="Retour">←</button><h1 class="topbar__title">${edit ? 'Modifier' : 'Nouveau profil'}</h1><span class="topbar__spacer"></span></header>`}
    <div class="talk">
      ${mahanaSVG({ mood: 'cheer', size: 96 })}
      <div class="bubble" data-bubble>${first ? 'Bienvenue dans ma forêt ! Je suis <b>Mahana</b> 🐼<br>Comment tu t\'appelles&nbsp;?' : edit ? 'Tu veux changer de prénom, d\'animal ou de classe ?' : 'Un nouvel ami !<br>Comment tu t\'appelles&nbsp;?'}</div>
    </div>
    <form class="card form" data-form>
      <label class="form__label" for="name">Ton prénom</label>
      <input id="name" class="input" maxlength="20" autocomplete="off" autocapitalize="words" required placeholder="Ton prénom" value="${edit ? esc(edit.name) : ''}">
      <span class="form__label">Choisis ton animal</span>
      <div class="avatar-grid">${AVATARS.map((a) => `<button type="button" class="avatar ${a === avatar ? 'is-on' : ''}" aria-pressed="${a === avatar}" data-a="${a}">${a}</button>`).join('')}</div>
      <span class="form__label">Ta classe</span>
      <div class="classe-pick" role="radiogroup">${store.CLASSES.map((c) => `<button type="button" class="classe ${c.id === classe ? 'is-on' : ''}" role="radio" aria-checked="${c.id === classe}" data-c="${c.id}"><b>${c.name}</b><small>${c.sub}</small></button>`).join('')}</div>
      ${edit ? '<small class="form__note">Changer de classe garde les étoiles, les pièces et la garde-robe.</small>' : ''}
      <button class="btn btn--block" type="submit">${edit ? 'Enregistrer ✔' : 'C\'est moi ! ✨'}</button>
    </form>
    ${first ? '<button class="link-btn" data-load>J\'ai déjà une sauvegarde</button>' : ''}
  </div>`;
  root.querySelector('[data-back]')?.addEventListener('click', () => { sfx.tap(); nav(edit ? '#/options' : '#/profils'); });
  root.querySelector('[data-load]')?.addEventListener('click', loadBackup);
  root.querySelectorAll('[data-a]').forEach((b) => (b.onclick = () => {
    sfx.tap();
    avatar = b.dataset.a;
    root.querySelectorAll('[data-a]').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); });
  }));
  root.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => {
    sfx.tap();
    classe = b.dataset.c;
    root.querySelectorAll('[data-c]').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
  }));
  root.querySelector('[data-form]').onsubmit = (e) => {
    e.preventDefault();
    const name = root.querySelector('#name').value.trim();
    if (!name) return;
    if (!classe) {
      sfx.oops();
      root.querySelector('[data-bubble]').innerHTML = 'Dernière question : tu es en quelle <b>classe</b> ? 🎒';
      const pickEl = root.querySelector('.classe-pick');
      pickEl.classList.remove('shake'); void pickEl.offsetWidth; pickEl.classList.add('shake');
      return;
    }
    if (edit) { store.updateProfile(edit, name, avatar, classe); sfx.tap(); return nav('#/options'); }
    store.newProfile(name, avatar, classe);
    sfx.win();
    confetti({ count: 80 });
    nav('#/accueil');
  };
}

// ---------- Sauvegarde dans un fichier ----------

function saveBackup() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([store.backup()], { type: 'application/json' }));
  a.download = `foret-de-mahana-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

function loadBackup() {
  const input = Object.assign(document.createElement('input'), { type: 'file' });
  input.onchange = async () => {
    const st = store.readBackup(await input.files[0].text());
    if (!st) { sfx.oops(); return confirmDialog('Ce fichier n\'est pas une sauvegarde du jeu.', 'D\'accord', 'Retour'); }
    if (store.getState().profiles.length) { // il y a quelque chose à perdre
      if (!(await parentGate('Pour recharger une sauvegarde, demande à un adulte.'))) return;
      const names = (ps) => ps.map((p) => esc(p.name)).join(', ');
      if (!(await confirmDialog(`Recharger <b>${names(st.profiles)}</b> ?<br><small>Les profils de cet appareil (${names(store.getState().profiles)}) seront remplacés.</small>`, 'Recharger', 'Annuler'))) return;
    }
    store.restore(st);
    sfx.win();
    nav('#/profils');
  };
  input.click();
}

// ---------- Cadre des écrans principaux : barre du haut et menu du bas ----------

// Pas de prénom en haut (il peut être long) : l'animal du joueur, ses étoiles, ses pièces et les options
function header(p) {
  return `
  <header class="topbar">
    <button class="me" data-me aria-label="Changer de joueur"><span class="me__avatar">${p.avatar}</span></button>
    <span class="me__stats">⭐ <b>${store.totalStars(p)}</b></span>
    <span data-coins>${coinsHTML(p.coins)}</span>
    <button class="icon-btn" data-options aria-label="Options">⚙️</button>
  </header>`;
}

const TABBAR = [['#/accueil', '🌳', 'Mondes'], ['#/garde-robe', '🎀', 'Garde-robe'], ['#/amis', '🐾', 'Amis'], ['#/badges', '🏆', 'Badges']];

// Le menu du bas est placé hors de l'écran (qui s'anime en entrant) pour rester bien fixe
function mainFrame(p, active, html) {
  root.innerHTML = `<div class="screen screen--main">${header(p)}${html}</div>`;
  document.querySelector('.mainnav')?.remove();
  const bar = document.createElement('nav');
  bar.className = 'mainnav';
  bar.innerHTML = TABBAR.map(([h, e, t]) => `<button class="${h === active ? 'is-on' : ''}" ${h === active ? 'aria-current="page"' : ''} data-go="${h}"><span>${e}</span>${t}</button>`).join('');
  document.body.append(bar);
  bar.querySelectorAll('[data-go]').forEach((b) => (b.onclick = () => { if (b.dataset.go !== active) { sfx.tap(); nav(b.dataset.go); } }));
  root.querySelector('[data-me]').onclick = () => { sfx.tap(); nav('#/profils'); };
  root.querySelector('[data-options]').onclick = () => { sfx.tap(); nav('#/options'); };
}

// Mahana et l'ami qui l'accompagne
function duo(p, size, mood, hat) {
  const f = p.friend && amiOf(p.friend);
  return `<div class="duo">${mahanaSVG({ mood, ...look(p), ...(hat ? { hat } : {}), size, corps: true })}${f ? amiSVG(f, Math.round(size * 0.5), { cls: 'duo__ami' }) : ''}</div>`;
}

// ---------- Accueil : les mondes ----------

const spokenHello = new Set();

let matiere; // l'onglet ouvert à la main ; sinon, celui du niveau à jouer

function renderHome(p) {
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Bonjour' : hour < 18 ? 'Coucou' : 'Bonsoir';
  const f = p.friend && amiOf(p.friend);
  const noel = isNoel();
  const n = dodos();
  // Du 1er au 25 décembre : guirlande, neige, bonnet de Noël et nombre de dodos avant Noël
  const msg = !noel ? `${hello} <b>${esc(p.name)}</b> ! 🌿<br>${f ? `${esc(f.name)} et moi, on t'attendait !` : 'Où allons-nous aujourd\'hui ?'}`
    : n === 0 ? `<b>Joyeux Noël ${esc(p.name)} !</b> 🎄🎁<br>${f ? `${esc(f.name)} et moi, on` : 'On'} te fait plein de bisous !`
    : `${hello} <b>${esc(p.name)}</b> ! 🎄<br>Plus que <span class="dodos">${n}</span> dodo${n > 1 ? 's' : ''} avant Noël !`;
  // « Jouer » reprend dans le dernier monde joué, sinon dans le premier où il reste des étoiles à gagner
  const open = worldsFor(p).filter((w) => w.open);
  const stars = (id) => store.levelStars(p, id);
  const play = [...open].sort((a, b) => (findLevel(p.last)?.w === b) - (findLevel(p.last)?.w === a))
    .map((w) => ({ w, l: levelToPlay(w, stars, p.last) })).find((x) => x.l);
  const errors = toReview(p);
  const onglets = MATIERES.map(([id, emoji, nom]) => ({ id, emoji, nom, mondes: open.filter((w) => w.matiere === id) })).filter((o) => o.mondes.length);
  const ouvert = [matiere, play?.w.matiere, 'maths'].find((m) => onglets.some((o) => o.id === m)); // un onglet du CE2 peut manquer au CP
  const cadeau = (w) => w.coffres.some((c) => store.coffrePret(p, c));
  mainFrame(p, '#/accueil', `
    <div class="home__scene decor decor--${p.decor}">
      ${noel ? garlandHTML() : ''}
      ${duo(p, 140, 'cheer', noel ? 'noel' : null)}
      <div class="bubble">${nb(msg)}</div>
    </div>
    <div class="home__panel">
      ${play ? `<div class="dock"><span class="dock__emoji">${play.l.emoji}</span>
        <span class="dock__txt"><small>${play.w.name}</small><b>${esc(play.l.title)}</b></span><button class="btn" data-play>Jouer</button></div>` : ''}
      ${errors ? `<button class="review" data-review><span class="dock__emoji">🔁</span><b>Revoir mes erreurs</b><span class="review__n">${errors}</span></button>` : ''}
      <div class="matieres" role="tablist" aria-label="Matières">
        ${onglets.map((o) => `<button class="matiere" role="tab" id="onglet-${o.id}" aria-controls="mondes-${o.id}" aria-selected="${o.id === ouvert}" data-matiere="${o.id}">
          <span>${o.emoji}</span>${o.nom}${o.mondes.some(cadeau) ? '<i class="matiere__coffre" role="img" aria-label="Un coffre à ouvrir">🎁</i>' : ''}</button>`).join('')}
      </div>
      ${onglets.map((o) => `<div class="worlds" role="tabpanel" id="mondes-${o.id}" aria-labelledby="onglet-${o.id}" data-matiere="${o.id}" ${o.id === ouvert ? '' : 'hidden'}>
        ${o.mondes.map((w) => `
          <button class="world" style="--c:${w.color}" data-world="${w.id}">
            <span class="world__emoji">${w.emoji}</span>
            <b class="world__name">${w.name}</b>
            <small class="world__topic">${w.short || w.topic}</small>
            <span class="world__go">${worldProgress(p, w.id)}</span>
            ${cadeau(w) ? '<span class="world__coffre" role="img" aria-label="Un coffre à ouvrir">🎁</span>' : ''}
          </button>`).join('')}
      </div>`).join('')}
    </div>`);
  root.querySelector('[data-play]')?.addEventListener('click', () => { sfx.tap(); matiere = null; nav(`#/lecon/${play.l.id}`); });
  root.querySelector('[data-review]')?.addEventListener('click', () => { sfx.tap(); nav('#/revoir'); });
  root.querySelectorAll('.matiere').forEach((b) => (b.onclick = () => {
    sfx.tap();
    matiere = b.dataset.matiere;
    root.querySelectorAll('.matiere').forEach((x) => x.setAttribute('aria-selected', x === b));
    root.querySelectorAll('.worlds').forEach((x) => { x.hidden = x.dataset.matiere !== matiere; });
  }));
  root.querySelectorAll('[data-world]').forEach((b) => (b.onclick = () => { sfx.tap(); nav(`#/monde/${b.dataset.world}`); }));
  if (noel) document.body.insertAdjacentHTML('beforeend', snowHTML());
  // Au CP, Mahana dit bonjour à voix haute (une fois par visite)
  const said = msg.replace(` <b>${esc(p.name)}</b>`, '').replace(` ${esc(p.name)} !`, ' !'); // sans le prénom : il n'a pas de fichier audio
  if (store.classeOf(p) === 'CP' && !spokenHello.has(p.id)) { spokenHello.add(p.id); soon(() => sayFr(said)); }
  // Amis déjà mérités (progression d'avant leur arrivée, ou badge gagné ailleurs)
  const fresh = checkAmis(p);
  if (fresh.length) { store.save(); setTimeout(() => showAmis(fresh).then(() => nav('#/accueil')), 400); }
}

function worldProgress(p, id) {
  const lv = world(id).levels.filter((l) => !l.soon);
  const s = lv.reduce((n, l) => n + store.levelStars(p, l.id), 0);
  return `⭐ ${s}/${lv.length * 3}`;
}

// ---------- Carte d'un monde (un sentier par chapitre) ----------

// Rose des vents (carte d'explorateur)
const COMPASS = `<svg class="compass" viewBox="-50 -50 100 100" aria-hidden="true">
  <circle r="44" fill="none" stroke="#6b4423" stroke-width="2"/><circle r="38" fill="none" stroke="#6b4423" stroke-width="1" stroke-dasharray="2 4"/>
  <path d="M0 -40 L7 -7 L0 0 Z M0 40 L-7 7 L0 0 Z M40 0 L7 7 L0 0 Z M-40 0 L-7 -7 L0 0 Z" fill="#6b4423"/>
  <path d="M0 -40 L-7 -7 L0 0 Z M0 40 L7 7 L0 0 Z M40 0 L7 -7 L0 0 Z M-40 0 L-7 7 L0 0 Z" fill="#c9a46a"/>
  <text y="-46" text-anchor="middle" font-size="12" font-weight="800" fill="#c0392b" font-family="Baloo 2, sans-serif">N</text>
</svg>`;

// Papillons du Jardin des Verbes : chaque aile bat, chaque papillon flotte à son rythme
const butterfly = (c1, c2, cls) => `<svg class="papillon ${cls}" viewBox="-30 -26 60 52" aria-hidden="true">
  <g class="papillon__aile"><path d="M-2 -2 C-14 -26 -32 -20 -26 -4 C-22 4 -10 4 -2 0Z" fill="${c1}"/><path d="M-2 2 C-16 6 -22 20 -12 22 C-6 22 -2 12 -2 2Z" fill="${c2}"/></g>
  <g class="papillon__aile papillon__aile--d"><path d="M2 -2 C14 -26 32 -20 26 -4 C22 4 10 4 2 0Z" fill="${c1}"/><path d="M2 2 C16 6 22 20 12 22 C6 22 2 12 2 2Z" fill="${c2}"/></g>
  <rect x="-2" y="-12" width="4" height="28" rx="2" fill="#5d4037"/><path d="M-1 -12 Q-6 -22 -10 -24 M1 -12 Q6 -22 10 -24" stroke="#5d4037" stroke-width="1.5" fill="none"/>
</svg>`;
const BUTTERFLIES = butterfly('#ba68c8', '#f48fb1', 'papillon--1') + butterfly('#4fc3f7', '#fff176', 'papillon--2') + butterfly('#ffb74d', '#ef6f8e', 'papillon--3');

function renderMap(p, w) {
  const stars = (id) => store.levelStars(p, id);
  const L = w.levels;
  const play = levelToPlay(w, stars, p.last);
  const won = L.reduce((n, l) => n + stars(l.id), 0), max = L.length * 3;
  const sections = w.coffres.map((coffre, i) => ({ c: w.chapters?.[i], coffre, idx: coffre.levels.map((l) => L.indexOf(l)) }));
  const ROW = 124;
  const explorer = w.id === 'anglais';

  const trail = ({ c, coffre, idx }) => {
    const pts = idx.map((_, k) => ({ x: [50, 68, 50, 32][k % 4], y: 110 + k * ROW }));
    // Le sentier mène au coffre du chapitre
    const end = { x: [50, 68, 50, 32][idx.length % 4], y: 110 + (idx.length - 1) * ROW + 118 };
    pts.push(end);
    const height = 150 + idx.length * ROW;
    const ready = store.coffrePret(p, coffre), opened = p.coffres.includes(coffre.id);
    const path = pts.map((pt, k) => (k === 0 ? `M ${pt.x} ${pt.y}` : `C ${pts[k - 1].x} ${pts[k - 1].y + ROW / 2}, ${pt.x} ${pt.y - ROW / 2}, ${pt.x} ${pt.y}`)).join(' ');
    return `
    ${c ? `<h2 class="chapter"><span class="chapter__emoji">${c.emoji}</span><span><b>${esc(c.title)}</b><small>${esc(c.subtitle)}</small></span></h2>` : ''}
    <div class="trail" style="height:${height}px">
      <svg class="trail__path" viewBox="0 0 100 ${height}" preserveAspectRatio="none">
        <path d="${path}" vector-effect="non-scaling-stroke"/>
      </svg>
      ${idx.map((i, k) => {
        const l = L[i];
        const unlocked = isUnlocked(w, i, stars);
        const st = stars(l.id);
        const cls = !unlocked ? 'is-locked' : st ? 'is-done' : 'is-current';
        return `
        <div class="node-wrap" style="left:${pts[k].x}%;top:${pts[k].y}px">
          <button class="node ${cls}" ${unlocked ? `data-level="${l.id}"` : `data-locked="${idx.find((n) => !stars(L[n].id))}"`} aria-label="${esc(l.title)}${unlocked ? '' : ' (fermé)'}">
            <span class="node__emoji">${unlocked ? l.emoji : '🔒'}</span>
          </button>
          <div class="node__label"><b>${esc(l.title)}</b>${st ? starsHTML(st) : ''}</div>
          ${l === play ? `<div class="node__mahana">${mahanaSVG({ mood: 'happy', ...look(p), size: 58 })}</div>` : ''}
        </div>`;
      }).join('')}
      <button class="coffre ${opened ? 'is-open' : ready ? 'is-ready' : ''}" style="left:${end.x}%;top:${end.y}px" aria-label="Coffre du chapitre${opened ? ' (déjà ouvert)' : ready ? ' : ouvrir' : ' (fermé)'}"
        ${opened ? 'disabled' : ready ? `data-coffre="${coffre.id}"` : `data-locked="${idx.find((n) => !stars(L[n].id))}"`}>${coffreSVG(opened)}</button>
    </div>`;
  };

  root.innerHTML = `
  <div class="screen map map--${w.id}">
    ${explorer ? COMPASS : ''}${w.id === 'conjugaison' ? BUTTERFLIES : ''}
    <header class="topbar">
      <button class="icon-btn" data-back aria-label="Retour">←</button>
      <div class="map__title"><h1>${esc(w.name)}</h1><span class="bar"><i style="width:${Math.round((won / max) * 100)}%"></i></span></div>
      <span class="me__stats">⭐ <b>${won}/${max}</b></span>
    </header>
    ${sections.map(trail).join('')}
    ${play ? `<div class="dock dock--map"><span class="dock__txt" data-dock aria-live="polite"></span><button class="btn" data-play>Jouer</button></div>` : ''}
  </div>`;
  root.querySelector('[data-back]').onclick = () => { sfx.tap(); nav('#/accueil'); };
  root.querySelectorAll('[data-level]').forEach((b) => (b.onclick = () => { sfx.tap(); nav(`#/lecon/${b.dataset.level}`); }));
  // En bas : le niveau à jouer. Toucher un niveau fermé y montre celui qu'il faut réussir d'abord.
  const dock = (l, note) => {
    root.querySelector('[data-dock]').innerHTML = `<small>${note}</small><b>${esc(l.title)}</b>`;
    root.querySelector('[data-play]').onclick = () => { sfx.tap(); nav(`#/lecon/${l.id}`); };
  };
  if (play) dock(play, 'À toi de jouer !');
  root.querySelectorAll('[data-locked]').forEach((b) => (b.onclick = () => {
    const l = L[b.dataset.locked], note = 'C\'est fermé ! Réussis d\'abord :';
    sfx.oops();
    b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
    dock(l, note);
    if (w.fr) sayFr(`${note}| ${l.sayTitle || l.title}`);
  }));
  root.querySelectorAll('[data-coffre]').forEach((b) => (b.onclick = () => {
    const gain = ouvrirCoffre(p, w, w.coffres.find((c) => c.id === b.dataset.coffre));
    if (!gain) return;
    if (w.fr) sayFr(`Bravo, tu as ouvert le coffre !${gain.tresor ? ' Tu as gagné un objet trésor pour Mahana !' : ''}`);
    showCoffre(p, gain).then(() => renderMap(p, w));
  }));
  // Fait défiler jusqu'au coffre à ouvrir, sinon jusqu'au niveau à jouer
  const target = root.querySelector('[data-coffre]') || (play && root.querySelector(`[data-level="${play.id}"]`));
  if (target) setTimeout(() => target.scrollIntoView({ block: 'center', behavior: 'smooth' }), 150);
}

// ---------- Garde-robe de Mahana (un onglet par type d'objet) ----------

let shopTab = 'hat';

function renderShop(p, tab = shopTab, preview = null) {
  shopTab = TABS.some((t) => t.id === tab) ? tab : 'hat';
  const T = TABS.find((t) => t.id === shopTab);
  const worn = (a) => (a.kind === 'fur' ? p.fur === a.id : a.kind === 'decor' ? p.decor === a.id : p.wear[a.kind] === a.id);
  // Tenue affichée : celle du joueur, avec l'objet essayé (pas encore acheté)
  const L = { ...look(p), decor: p.decor };
  if (preview) L[preview.kind] = preview.id;
  const card = (a) => {
    const owned = p.owned.includes(a.id);
    const on = worn(a);
    const icon = a.kind === 'fur'
      ? `<span class="item__swatch" style="--dark:${a.dark};--face:${a.face}"></span>`
      : a.kind === 'decor' ? `<span class="item__decor decor decor--${a.id}"></span>`
      : itemSVG(a);
    return `<button class="item ${on ? 'is-on' : ''} ${preview === a ? 'is-try' : ''} ${owned ? '' : a.monde ? 'is-secret' : p.coins < a.price ? 'is-poor' : ''}" data-item="${a.id}">
      ${icon}
      <span class="item__name">${esc(a.name)}</span>
      <span class="item__price">${on ? (T.removable ? 'Enlever ✖' : 'Porté ✔') : owned ? 'Mettre' : a.monde ? `🎁 ${world(a.monde).emoji}` : `🪙 ${a.price}`}</span>
    </button>`;
  };
  // Les objets trésors : ceux des mondes de sa classe, et ceux déjà gagnés
  const mine = worldsFor(p).map((w) => w.id);
  const items = CATALOG.filter((a) => a.kind === shopTab && (!a.monde || mine.includes(a.monde) || p.owned.includes(a.id)));
  const f = p.friend && amiOf(p.friend);
  mainFrame(p, '#/garde-robe', `
    <div class="shop__top">
    <div class="shop__stage decor decor--${L.decor}">
      ${mahanaSVG({ mood: 'cheer', hat: L.hat, eyes: L.eyes, neck: L.neck, fur: L.fur, size: 125, corps: true })}
      ${f ? amiSVG(f, 70, { cls: 'shop__ami' }) : ''}
    </div>
    <div class="shop__buy">${!preview ? '<span>👆 Touche un objet pour l\'essayer</span>' : `
      <button class="shop__undo" data-undo aria-label="Ne plus essayer">✖</button>
      <b>${preview.monde ? `🎁 Pour le gagner, finis ${esc(world(preview.monde).name.replace(/^L/, 'l'))}` : esc(preview.name)}</b>
      ${preview.monde ? '' : p.coins < preview.price ? `<span class="shop__miss">Encore ${preview.price - p.coins} 🪙</span>`
        : `<button class="btn shop__ok" data-buy>Acheter 🪙 ${preview.price}</button>`}`}
    </div>
    <div class="tabs" role="tablist">
      ${TABS.map((t) => `<button class="tab ${t.id === shopTab ? 'is-on' : ''}" role="tab" data-tab="${t.id}">${t.emoji} ${t.name}</button>`).join('')}
    </div>
    </div>
    <div class="shop__grid">${items.map(card).join('')}</div>`);
  // Redessiner sans remonter en haut de la page ni refaire l'animation d'entrée
  const redraw = (pv) => {
    const y = scrollY;
    renderShop(p, shopTab, pv);
    root.firstElementChild.style.animation = 'none';
    scrollTo(0, y);
  };
  root.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { sfx.tap(); shopTab = b.dataset.tab; redraw(); }));
  root.querySelector('.tab.is-on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  const wear = (a) => {
    if (a.kind === 'fur' || a.kind === 'decor') p[a.kind] = a.id;
    else p.wear[a.kind] = a.id;
  };
  root.querySelectorAll('[data-item]').forEach((b) => (b.onclick = () => {
    const a = findItem(b.dataset.item);
    sfx.tap();
    if (!p.owned.includes(a.id)) return redraw(preview === a ? null : a);
    if (T.removable && worn(a)) p.wear[a.kind] = null; else wear(a);
    store.save(); redraw();
  }));
  root.querySelector('[data-undo]')?.addEventListener('click', () => { sfx.tap(); redraw(); });
  root.querySelector('[data-buy]')?.addEventListener('click', ({ currentTarget: b }) => {
    if (!b.classList.contains('is-sure')) { // premier appui : on demande ; une courte pause évite le double appui
      sfx.tap();
      b.classList.add('is-sure'); b.textContent = `Sûr ? 🪙 ${preview.price}`;
      b.disabled = true; setTimeout(() => (b.disabled = false), 500);
      return;
    }
    p.coins -= preview.price; p.owned.push(preview.id); wear(preview);
    const fresh = checkBadges(p);
    const amis = checkAmis(p);
    store.save(); sfx.win(); confetti({ count: 90 });
    redraw();
    showBadges(fresh).then(() => showAmis(amis)).then(() => { if (amis.length) redraw(); });
  });
}

// ---------- Les amis de Mahana ----------

function renderAmis(p) {
  p.amis = p.amis || [];
  const f = p.friend && amiOf(p.friend);
  mainFrame(p, '#/amis', `
    <h1 class="page-title">🐾 Les amis de Mahana <span class="page-title__count">${p.amis.length}/${AMIS.length}</span></h1>
    ${f ? `<div class="fact">${amiSVG(f, 54)}<span><b>Le savais-tu ?</b> ${esc(f.fact)}</span></div>`
      : '<div class="fact"><span>🌱 Gagne des étoiles pour rencontrer ton premier ami !</span></div>'}
    <div class="ami-grid">
      ${AMIS.map((a) => {
        if (p.amis.includes(a.id)) {
          const on = p.friend === a.id;
          return `<button class="ami-card ${on ? 'is-on' : ''}" data-ami="${a.id}">
            ${amiSVG(a, 84)}<b>${esc(a.name)}</b><small>${esc(a.animal)}</small>
            <span class="ami-card__act">${on ? 'Avec Mahana ✔' : 'Inviter'}</span></button>`;
        }
        const g = amiProgress(p, a);
        return `<div class="ami-card is-locked">
          ${amiSVG(a, 84, { locked: true })}<b>???</b><small>${esc(unlockOf(p, a))}</small>
          <span class="ami-card__bar"><i style="width:${Math.round((g.n / g.goal) * 100)}%"></i></span>
          <small>${g.n}/${g.goal} ${g.unit}</small></div>`;
      }).join('')}
    </div>`);
  root.querySelectorAll('[data-ami]').forEach((b) => (b.onclick = () => {
    sfx.tap();
    p.friend = p.friend === b.dataset.ami ? null : b.dataset.ami;
    store.save();
    renderAmis(p);
  }));
}

// ---------- Badges ----------

function renderBadges(p) {
  const all = badgesFor(p), won = all.filter((b) => p.badges.includes(b.id));
  mainFrame(p, '#/badges', `
    <h1 class="page-title">🏆 Mes badges <span class="page-title__count">${won.length}/${all.length}</span></h1>
    <div class="badge-grid">
      ${[...won, ...all.filter((b) => !won.includes(b))].map((b) => `<div class="badge ${won.includes(b) ? 'is-on' : ''}">
          <span class="badge__emoji">${b.emoji}</span>
          <b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}
    </div>`);
}

// ---------- Options : joueur, son, progression ----------

function renderOptions(p) {
  const st = store.getState();
  const mins = Math.round((p.stats.seconds || 0) / 60);
  const time = mins >= 60 ? `${Math.floor(mins / 60)} h ${String(mins % 60).padStart(2, '0')}` : `${mins} min`;
  const toggle = (key, on, title, sub) => `
    <button class="opt-row" data-toggle="${key}" role="switch" aria-checked="${on}">
      <span class="opt-row__txt"><b>${title}</b><small>${sub}</small></span><span class="switch ${on ? 'is-on' : ''}"></span></button>`;
  root.innerHTML = `
  <div class="screen settings">
    <header class="topbar"><button class="icon-btn" data-back aria-label="Retour">←</button><h1 class="topbar__title">⚙️ Options</h1><span class="topbar__spacer"></span></header>
    <section class="opt">
      <h2>👤 Joueur</h2>
      <button class="opt-row" data-edit><span class="opt-row__icon">${p.avatar}</span><span class="opt-row__txt"><b>${esc(p.name)}</b><small>Classe : ${store.classeOf(p)} · prénom, animal ou classe</small></span><span class="pill">Modifier</span></button>
      <button class="opt-row" data-players><span class="opt-row__icon">👥</span><span class="opt-row__txt"><b>Changer de joueur</b><small>${st.profiles.length} profil${st.profiles.length > 1 ? 's' : ''} sur cet appareil</small></span><span class="pill">Profils</span></button>
    </section>
    <section class="opt">
      <h2>🔊 Son</h2>
      ${toggle('sfx', !st.muted, 'Bruitages', 'Pièces, bravo, confettis…')}
      ${toggle('voice', !st.voiceOff, 'Voix', store.classeOf(p) === 'CP' ? 'Les consignes lues à voix haute toutes seules' : 'Les mots anglais lus à voix haute tout seuls')}
      <p class="soon">Voix : Piper, d'après les corpus SIWIS et Hi-Fi TTS (CC BY 4.0).</p>
    </section>
    <section class="opt">
      <h2>📈 Progression</h2>
      <div class="opt-stats">
        <div><b>${store.totalStars(p)} ⭐</b><small>étoiles</small></div>
        <div><b>${time}</b><small>de jeu</small></div>
        <div><b>${p.stats.correct}</b><small>bonnes réponses</small></div>
      </div>
      <button class="opt-row" data-bilan><span class="opt-row__txt"><b>Bilan pour les parents</b><small>Ce qui est acquis et ce qui coince</small></span><span class="pill">Voir</span></button>
      <button class="opt-row" data-save><span class="opt-row__txt"><b>Enregistrer dans un fichier</b><small>Tous les profils, à garder en cas de perte</small></span><span class="pill">Enregistrer</span></button>
      <button class="opt-row" data-load><span class="opt-row__txt"><b>Recharger une sauvegarde</b><small>Remplace les profils de cet appareil</small></span><span class="pill">Choisir</span></button>
      <button class="opt-row" data-reset-world><span class="opt-row__txt"><b>Recommencer un monde</b><small>Remet ses étoiles à zéro, garde les pièces et les objets</small></span><span class="pill">Choisir</span></button>
      <button class="opt-row opt-row--danger" data-reset-all><span class="opt-row__txt"><b>Tout effacer</b><small>Étoiles, pièces, garde-robe, amis et badges</small></span><span class="pill pill--red">Effacer</span></button>
    </section>
  </div>`;
  root.querySelector('[data-back]').onclick = () => { sfx.tap(); nav('#/accueil'); };
  // Caché : 5 touches sur le titre ouvrent le mode test
  let taps = 0;
  root.querySelector('.topbar__title').onclick = async () => {
    if (++taps < 5 || store.isTest()) return;
    taps = 0;
    if (!(await parentGate('Le <b>mode test</b> ouvre tous les niveaux. Rien n\'est enregistré.'))) return;
    store.startTest();
    store.getState().profiles.forEach((x) => { x.coins = 9999; x.amis = AMIS.map((a) => a.id); });
    nav('#/accueil');
  };
  root.querySelector('[data-edit]').onclick = () => { sfx.tap(); nav('#/modifier'); };
  root.querySelector('[data-players]').onclick = () => { sfx.tap(); nav('#/profils'); };
  root.querySelectorAll('[data-toggle]').forEach((b) => (b.onclick = () => {
    if (b.dataset.toggle === 'sfx') store.setMuted(!st.muted); else store.setVoiceOff(!st.voiceOff);
    sfx.tap();
    renderOptions(p);
  }));
  root.querySelector('[data-bilan]').onclick = () => { sfx.tap(); nav('#/bilan'); };
  root.querySelector('[data-save]').onclick = () => { sfx.tap(); saveBackup(); };
  root.querySelector('[data-load]').onclick = loadBackup;
  root.querySelector('[data-reset-world]').onclick = async () => {
    sfx.tap();
    const open = worldsFor(p).filter((w) => w.open);
    const id = await new Promise((resolve) => {
      const m = modal(`<p class="modal__text">Quel monde recommencer ?</p>
        <div class="pick">${open.map((w) => `<button class="world world--pick" style="--c:${w.color}" data-w="${w.id}"><span class="world__emoji">${w.emoji}</span><b class="world__name">${w.name}</b><span class="world__go">${worldProgress(p, w.id)}</span></button>`).join('')}</div>
        <button class="btn btn--ghost btn--block" data-close>Annuler</button>`, { onClose: () => resolve(null) });
      m.el.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { sfx.tap(); const v = b.dataset.w; m.close(); setTimeout(() => resolve(v), 0); }));
    });
    if (!id) return;
    const w = world(id);
    if (!(await parentGate(`Pour recommencer <b>${esc(w.name)}</b>, demande à un adulte.`))) return;
    if (!(await confirmDialog(`Remettre à zéro les étoiles de <b>${esc(w.name)}</b> ?<br><small>Les pièces, les objets, les amis et les badges sont gardés.</small>`, 'Recommencer', 'Annuler'))) return;
    w.levels.forEach((l) => delete p.levels[l.id]);
    p.errors = p.errors.filter((e) => !w.levels.some((l) => l.id === e.l));
    store.save();
    renderOptions(p);
  };
  root.querySelector('[data-reset-all]').onclick = async () => {
    sfx.tap();
    if (!(await parentGate('Pour tout effacer, demande à un adulte.'))) return;
    if (!(await confirmDialog(`Effacer toute la progression de <b>${esc(p.name)}</b> ?<br><small>Étoiles, pièces, garde-robe, amis et badges. Le prénom et l'animal sont gardés.</small>`, 'Tout effacer', 'Annuler'))) return;
    store.resetProgress(p);
    nav('#/accueil');
  };
}

// Bandeau du mode test (js/test.js), visible sur tous les écrans pour ne pas l'oublier
function renderTestBar() {
  document.querySelector('.test-bar')?.remove();
  if (!store.isTest()) return;
  root.insertAdjacentHTML('beforebegin', '<div class="test-bar"><b>🧪 Test</b><button>Quitter</button></div>');
  document.querySelector('.test-bar button').onclick = () => { store.stopTest(); nav('#/accueil'); };
}

// ---------- Démarrage ----------

addEventListener('hashchange', route);
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); }); // jeu quitté ou écran éteint
route();

// Empêche le « tirer pour rafraîchir » du navigateur (Firefox ignore la règle CSS overscroll-behavior) :
// en haut de la page, un doigt qui glisse vers le bas en appuyant sur un bouton rechargeait le jeu.
// Un glissement surtout horizontal (les onglets de la garde-robe) reste permis.
let touchY = 0, touchX = 0;
addEventListener('touchstart', (e) => { touchY = e.touches[0].clientY; touchX = e.touches[0].clientX; }, { passive: true });
addEventListener('touchmove', (e) => {
  const dy = e.touches[0].clientY - touchY, dx = e.touches[0].clientX - touchX;
  const down = dy > 0 && dy >= Math.abs(dx);
  if (down && (document.scrollingElement?.scrollTop || 0) <= 0 && e.cancelable) e.preventDefault();
}, { passive: false });

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
