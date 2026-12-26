// Écrans « leçon » et « jeu » des mondes du CP (maths et français).
// L'enfant ne sait pas encore bien lire : chaque consigne est lue à voix haute (voix française),
// et un bouton 🔊 permet toujours de la réécouter.
import { sayFr, speak, soon, sayBtn, bindSay, plain } from '../anglais/voice.js';
import { gameShell, roundOf, PRAISE, AGAIN, pick, nb } from '../shell.js';
import { mahanaSVG, look } from '../mahana.js';
import { sfx } from '../sound.js';
import { save } from '../store.js';
import { eclairer } from '../ce2/page.js';
import { esc, coinsHTML, keypadHTML, bindKeypad } from '../ui.js';

export const ROUND_SIZE = 8;
export const NEXT = ['Et maintenant ?', 'À toi !', 'On continue !'];
// Forme de la consigne, sans le mot écouté ni les nombres : sert à voir si elle se répète
const frame = (q) => q.say.replace(q.audio || '\0', '').replace(/\d+/g, '#');
const sayFrBtn = (text, cls = '') => sayBtn(plain(text), cls, 'fr');
// Le CE2 lit seul : pas de voix ni de bouton 🔊 (le CP, level.fr, entend tout)
const voice = (level) => (level.fr ? [sayFr, sayFrBtn] : [() => {}, () => '']);

// ---------------- Leçon ----------------

export function renderLesson(root, level, p, nav) {
  const [say, btn] = voice(level);
  root.innerHTML = `
  <div class="screen lesson lesson--cp lesson--${level.world}">
    <header class="topbar">
      <button class="icon-btn" data-back aria-label="Retour">←</button>
      <h1 class="topbar__title">${level.emoji} ${nb(esc(level.title))}</h1>
      ${coinsHTML(p.coins)}
    </header>
    <div class="talk">
      ${mahanaSVG({ mood: 'happy', ...look(p), size: 84 })}
      <div class="bubble">${nb(level.intro)} ${btn(level.sayIntro || level.intro, 'say--inline')}</div>
    </div>
    ${level.vocab ? level.vocab() : ''}
    ${level.example ? `<div class="card cp-example">${level.example}</div>` : ''}
    <div class="sticky-cta"><button class="btn btn--block" data-play>C'est parti ! 🎮</button></div>
  </div>`;
  bindSay(root);
  soon(() => say(level.sayIntro || level.intro));
  root.querySelector('[data-back]').onclick = () => { sfx.tap(); nav(`#/monde/${level.world}`); };
  root.querySelector('[data-play]').onclick = () => { sfx.tap(); nav(`#/jeu/${level.id}`); };
}

// ---------------- Jeu ----------------

// Pas deux fois la même question dans une manche
export function makeRound(level) {
  const round = new Map(), pioche = []; // pioche : ce qui reste à tirer (les histoires)
  while (round.size < ROUND_SIZE) {
    const q = level.make(pioche);
    round.set(q.goal + q.stage + q.audio + q.variante, q);
  }
  return [...round.values()];
}

export function renderGame(root, level, p, nav, review) {
  const [say, btn] = voice(level);
  const replay = () => renderGame(root, level, p, nav);
  const S = gameShell(root, level, p, nav, replay, review);
  const { $ } = S;
  const queue = roundOf(level, makeRound, review);
  const total = queue.length;
  let done = 0, errors = 0, requeued = 0, prev = null, lu = '';

  function next() {
    S.closeSheet();
    if (!queue.length) return S.finish(errors, [1, 4]);
    ask(queue.shift());
  }

  // Un nouveau texte (CE2) : on le lit d'abord seul, sur toute la hauteur de l'écran
  function lire(q) {
    S.setMood('happy');
    S.goal('Lis tranquillement. Tu pourras relire quand tu veux.');
    $('[data-stage]').innerHTML = nb(q.lire);
    $('[data-answers]').innerHTML = '<button class="btn btn--block" data-lu>J\'ai lu !</button>';
    $('[data-lu]').onclick = () => { sfx.tap(); lu = q.lire; S.closeSheet(); ask(q); };
  }

  function ask(q) {
    if (q.lire && q.lire !== lu) return lire(q);
    let attempts = 0, over = false;
    S.setMood('happy');
    S.goal(`<span>${q.goal}</span> ${btn(q.say, 'say--inline')}`);
    const stage = $('[data-stage]');
    stage.innerHTML = (q.big ? `<button class="listen-big" data-say="${esc(q.audio)}" data-lang="fr">🔊<small>Écouter encore</small></button>` : '')
      + nb(q.stage || '') // espace insécable : le « ? » ne part pas seul à la ligne
      + (q.audio && !q.big && !q.bulle ? btn(q.audio, 'say--corner') : ''); // bulle : la scène a déjà son bouton pour réécouter
    stage.dataset.answer = q.answer;
    bindSay(stage);
    bindSay($('[data-goal]'));
    const air = stage.querySelector('[data-air]'); // un air à écouter : pas deux fois en même temps
    if (air) air.onclick = () => { air.disabled = true; setTimeout(() => { air.disabled = false; }, sfx.air(q.air) * 1000); };
    // Même consigne que la question d'avant : on ne dit que l'essentiel (le 🔊 relit toute la consigne)
    const said = !prev || frame(q) !== frame(prev) ? q.say : q.short || q.audio || (q.say === prev.say ? pick(NEXT) : q.say);
    prev = q;
    soon(() => say(said));
    if (q.dit) soon(() => speak(q.dit)); // CE2 : un passager du Bus Rouge parle en anglais

    const answers = $('[data-answers]');
    $('.game').classList.remove('is-vu');
    if (q.touch) { // l'enfant touche une partie du dessin
      answers.innerHTML = '';
      S.say(q.consigne || 'Touche le dessin avec ton doigt.');
      eclairer(stage, []);
      const parts = [...stage.querySelectorAll('[data-part]')];
      const bons = parts.filter((x) => x.dataset.part === q.answer);
      const show = (el) => { parts.forEach((x) => x.classList.remove('is-bad')); el.classList.add(el.dataset.part === q.answer ? 'is-good' : 'is-bad'); };
      parts.forEach((el) => {
        el.onclick = () => {
          if (over || el.matches('.is-bad, .is-good')) return;
          show(el);
          const reste = q.tous ? bons.filter((x) => !x.classList.contains('is-good')).length : 0; // tous : plusieurs parties à trouver
          if (bons.includes(el)) {
            if (reste) { sfx.tap(); return S.say(`Oui ! Encore ${reste}.`); }
            over = true;
            return success(q, attempts, el);
          }
          fail(q, ++attempts, { key: el.dataset.part }, 2, () => { over = true; (q.tous ? bons : bons.slice(0, 1)).forEach(show); });
        };
        el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.onclick(); } };
      });
      return;
    }
    if (q.pad) { // l'enfant tape le résultat au lieu de le choisir
      answers.innerHTML = keypadHTML;
      bindKeypad(answers, (typed) => {
        if (over || !typed) return;
        if (Number(typed) === Number(q.answer)) { over = true; return success(q, attempts, answers); }
        fail(q, ++attempts, { key: typed }, 2, () => { over = true; });
      });
      return;
    }
    if (q.monter) { // l'enfant fait monter les barres d'un diagramme, l'une après l'autre : au doigt, ou avec ▲ et ▼
      const { max, pas } = q.monter, plot = stage.querySelector('.plot'), barres = [...plot.querySelectorAll('[data-i]')];
      let k = 0;
      answers.innerHTML = '<div class="monter"><button class="option" data-d="-1" aria-label="Descendre la barre">▼</button><button class="option" data-d="1" aria-label="Monter la barre">▲</button><button class="btn" data-haut>C\'est bon ✔</button><output></output></div>';
      const regler = (v) => {
        const h = Math.max(0, Math.min(max, v));
        barres[k].dataset.h = h; barres[k].style.setProperty('--v', h / max);
        answers.querySelector('output').textContent = h; // pour un lecteur d'écran seulement : à l'œil, on lit l'échelle
        $('[data-haut]').disabled = !h;
      };
      const poser = (j) => { barres[j].style.setProperty('--v', q.order[j] / max); barres[j].innerHTML = `<span>${q.order[j]}</span>`; barres[j].classList.remove('is-ici'); };
      const ici = () => { barres[k].classList.add('is-ici'); stage.dataset.answer = q.order[k]; regler(0); };
      answers.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => { if (over) return; sfx.tap(); regler(+barres[k].dataset.h + b.dataset.d * pas); }));
      const suivre = (e) => { const r = plot.getBoundingClientRect(); if (!over) regler(Math.round(((r.bottom - e.clientY) / r.height) * max / pas) * pas); };
      plot.classList.add('is-tirable');
      plot.onpointerdown = (e) => { plot.setPointerCapture(e.pointerId); suivre(e); };
      plot.onpointermove = (e) => { if (plot.hasPointerCapture(e.pointerId)) suivre(e); };
      $('[data-haut]').onclick = () => {
        if (over) return;
        if (barres[k].dataset.h !== q.order[k]) return fail(q, ++attempts, { i: k }, 2, () => { over = true; barres.forEach((_, j) => poser(j)); });
        poser(k);
        if (++k === barres.length) { over = true; return success(q, attempts, plot); }
        sfx.tap(); $('[data-bubble]').innerHTML = ''; ici();
      };
      return ici();
    }
    if (q.tray || q.cases) { // l'enfant pose des pièces et des billets (toutes les façons de faire la somme sont bonnes), ou colorie des cases du dessin
      answers.innerHTML = `${q.tray ? `<div class="tray">${q.tray}</div>` : ''}<button class="btn btn--block" data-pay>C'est bon ✔</button>`;
      if (q.cases) S.say('Touche les cases à colorier.');
      const all = [...(q.cases ? stage : answers).querySelectorAll('[data-v]')], fausse = (b) => isOn(b) !== ('ok' in b.dataset);
      const press = (b, on) => b.setAttribute('aria-pressed', on);
      const isOn = (b) => b.getAttribute('aria-pressed') === 'true';
      all.forEach((b) => (b.onclick = () => { if (over) return; sfx.tap(); $('.game').classList.remove('is-vu'); press(b, !isOn(b)); }));
      $('[data-pay]').onclick = () => {
        const given = all.filter(isOn).reduce((n, b) => n + Number(b.dataset.v), 0);
        if (over || !given) return;
        if (q.cases) all.forEach((b) => b.classList.toggle('is-bad', fausse(b))); // à corriger
        if (q.cases ? !all.some(fausse) : given === Number(q.answer)) { over = true; return success(q, attempts, answers); }
        fail(q, ++attempts, { key: given }, 2, () => { over = true; all.forEach((b) => { press(b, 'ok' in b.dataset); b.classList.remove('is-bad'); }); });
      };
      return;
    }
    const cls = { pics: 'options--pics', three: 'options--three', words: 'options--words', tiles: 'options--tiles', quatre: 'options--quatre', one: 'options--one', mots: 'options--mots', chiffres: 'options--chiffres', etapes: 'options--etapes' }[q.layout] || '';
    // 🔊 : un vrai bouton à côté de la réponse, pour écouter sans répondre
    const ear = (o) => (q.optSay ? `<button class="say opt-say" data-say="${esc(o.say)}" data-lang="fr" aria-label="Écouter : ${esc(o.say)}">🔊</button>` : '');
    answers.innerHTML = `<div class="options options--cp ${cls} ${q.optSay ? 'options--say' : ''}">${q.options.map((o, i) => `${ear(o)}<button class="option" data-i="${i}" data-key="${esc(o.key)}">${o.html}</button>`).join('')}</div>`;
    bindSay(answers);
    if (q.layout === 'etapes') S.say(q.consigne);
    const opts = [...answers.querySelectorAll('.option')];
    const order = [...(q.order || [])]; // étiquettes : ce qui reste à poser, dans l'ordre
    // Les cases, dans l'ordre où on les remplit : de gauche à droite, ou selon data-i (opération posée)
    const cases = [...stage.querySelectorAll('.cp-cases b')].sort((a, b) => a.dataset.i - b.dataset.i || 0);
    const remplir = (b, key) => { if (q.images) b.innerHTML = q.options.find((o) => o.key === key).html; else b.textContent = key; }; // images : le dessin de la réponse va dans la case
    const place = () => {
      stage.dataset.answer = order[0] || '';
      const k = q.order.length - order.length;
      cases.forEach((b, j) => b.classList.toggle('is-ici', j === k));
      opts.forEach((b, j) => { const { tour } = q.options[j]; b.hidden = tour !== undefined && tour !== k; }); // tour : une réponse qui ne sert que pour cette case
    };
    if (q.order) place();
    opts.forEach((btn, i) => {
      btn.onclick = () => {
        if (over || btn.classList.contains('is-bad')) return; // un double appui ne compte qu'une fois
        const o = q.options[i];
        if (o.key === order[0]) {
          sfx.tap();
          const k = q.order.length - order.length, mot = order.shift();
          btn.dataset.rang = k + 1; // étapes d'une histoire : pas de case, un numéro sur le bouton
          if (cases[k]) remplir(cases[k], mot);
          eclairer(stage, []);
          if (q.layout !== 'chiffres' && !q.resservir) { btn.disabled = true; delete btn.dataset.key; } // un chiffre, un cœur peut resservir
          place();
          $('[data-bubble]').innerHTML = ''; // l'indice parlait de la case d'avant
          if (order.length) return;
        }
        if (o.correct || (q.order && !order.length)) {
          over = true;
          btn.classList.add('is-good');
          opts.forEach((b) => (b.disabled = true));
          return success(q, attempts, btn);
        }
        attempts++;
        btn.classList.add('is-bad');
        // une étiquette touchée trop tôt servira peut-être plus tard
        if (q.order) setTimeout(() => btn.classList.remove('is-bad'), 600); else btn.disabled = true;
        const left = opts.filter((b) => !b.disabled).length;
        fail(q, attempts, { ...o, i: q.order?.length - order.length }, left, () => {
          over = true;
          opts.forEach((b, j) => { b.disabled = true; if (q.options[j].correct) b.classList.add('is-good'); });
          cases.forEach((b, j) => { remplir(b, q.order[j]); b.classList.remove('is-ici'); });
        });
      };
    });
  }

  function fill(q) {
    q.montre?.($('[data-stage]'), q.answer);
    if (q.fill === undefined) return;
    $('[data-stage] .blank')?.replaceWith(Object.assign(document.createElement('b'), { innerHTML: String(q.fill), className: 'filled' }));
  }

  function success(q, attempts, fromEl) {
    $('.game').classList.add('is-vu');
    done++; S.progress(done / total);
    S.found(q, attempts);
    sfx.good();
    fill(q);
    const praise = pick(PRAISE);
    say(`${praise} ${q.good.say}`);
    if (q.apres) speak(q.apres); // apres : la réponse, en anglais
    S.setMood('cheer');
    S.burst(fromEl);
    const won = S.addCoins(attempts === 0 ? 2 : 1);
    S.say(`<b>${praise}</b><br>${q.good.html} ${btn(q.good.say, 'say--inline')}`);
    bindSay($('[data-bubble]'));
    S.sheet('good', [S.nextBtn(!queue.length, next)], won);
    eclairer($('[data-stage]'), q.good.lum || []);
  }

  function fail(q, attempts, wrong, left, reveal) {
    $('.game').classList.add('is-vu'); // l'équerre se pose dans l'angle
    if (!q.order || attempts === 1) errors++; // un mot raté ne compte qu'une erreur
    S.missed(q);
    sfx.oops();
    if (q.dit) speak(q.dit);
    S.setMood('cheerup');
    const h = q.hint(wrong.key, wrong.i); // i : la case à remplir
    // Un indice, puis un deuxième essai ; s'il ne reste qu'une réponse (un/une…), on la montre directement
    if (attempts < (q.order ? 3 : 2) && left > 1 && h.html) {
      const again = pick(AGAIN);
      S.say(`<b>${again}</b><br>${h.html} ${btn(h.say || q.say, 'say--inline')}`);
      bindSay($('[data-bubble]'));
      say(`${again} ${h.say || q.say}`);
      eclairer($('[data-stage]'), h.lum || []);
      q.montre?.($('[data-stage]'), wrong.key); // montre : ce que la réponse change au dessin
      return;
    }
    reveal();
    fill(q);
    S.setMood('happy');
    say(`Ce n'est pas grave. ${q.good.say}`);
    if (q.apres) speak(q.apres);
    S.say(`Ce n'est pas grave, on apprend en se trompant ! 🌱<br>${q.good.html} ${btn(q.good.say, 'say--inline')}`);
    bindSay($('[data-bubble]'));
    if (requeued < 2) { queue.push(q.encore?.() || level.make()); requeued++; } else { done++; S.progress(done / total); }
    S.sheet('reveal', [{ label: 'Continuer ➜', fn: next }]);
    eclairer($('[data-stage]'), q.good.lum || []);
  }

  S.progress(0);
  next();
}
