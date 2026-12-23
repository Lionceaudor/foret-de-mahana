// Horloge à aiguilles en SVG, affichage ou manipulable au doigt.
// La petite aiguille pointe toujours exactement sur l'heure (pas d'avance avec les minutes),
// et les deux aiguilles se manipulent indépendamment, chacune aimantée sur son cran.
// Avec real (dernière étape), c'est une vraie horloge : la petite aiguille avance avec la grande.
// Code couleur constant dans toute l'appli :
//   petite aiguille ORANGE = les heures, grande aiguille BLEUE = les minutes.
import { sfx } from '../sound.js';

const NS = 'http://www.w3.org/2000/svg';

export function createClock({ h = 12, m = 0, interactive = false, step = 5, minuteLabels = false, real = false, onChange } = {}) {
  let t = ((h % 12) * 60 + m) % 720; // minutes depuis 12 h 00

  const wrap = document.createElement('div');
  wrap.className = 'clock' + (interactive ? ' clock--interactive' : '');

  let ticks = '';
  for (let i = 0; i < 60; i++) {
    const big = i % 5 === 0;
    const a = (i * 6 * Math.PI) / 180;
    const r1 = big ? 84 : 89, r2 = 95;
    ticks += `<line x1="${(Math.sin(a) * r1).toFixed(2)}" y1="${(-Math.cos(a) * r1).toFixed(2)}" x2="${(Math.sin(a) * r2).toFixed(2)}" y2="${(-Math.cos(a) * r2).toFixed(2)}" stroke="${big ? '#5b4636' : '#b9a998'}" stroke-width="${big ? 3 : 1.5}" stroke-linecap="round"/>`;
  }
  let nums = '';
  for (let i = 1; i <= 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    nums += `<text x="${(Math.sin(a) * 68).toFixed(2)}" y="${(-Math.cos(a) * 68 + 8).toFixed(2)}" class="clock__num">${i}</text>`;
  }
  let mins = '';
  if (minuteLabels) {
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 * Math.PI) / 180;
      mins += `<text x="${(Math.sin(a) * 116).toFixed(2)}" y="${(-Math.cos(a) * 116 + 4.5).toFixed(2)}" class="clock__min">${String(i * 5).padStart(2, '0')}</text>`;
    }
  }
  const vb = minuteLabels ? 130 : 110;

  wrap.innerHTML = `
  <svg viewBox="${-vb} ${-vb} ${vb * 2} ${vb * 2}" class="clock__svg" role="img">
    ${minuteLabels ? `<circle r="125" class="clock__minring"/>` : ''}
    <circle r="104" class="clock__rim"/>
    <circle r="98" class="clock__face"/>
    ${ticks}${nums}${mins}
    <g class="clock__hand clock__hand--h" data-hand="h">
      <line y1="10" y2="-50" stroke-width="11" stroke-linecap="round"/>
      <line y1="10" y2="-58" class="clock__grab" stroke-width="34"/>
    </g>
    <g class="clock__hand clock__hand--m" data-hand="m">
      <line y1="14" y2="-82" stroke-width="6.5" stroke-linecap="round"/>
      <line y1="0" y2="-92" class="clock__grab" stroke-width="30"/>
    </g>
    <circle r="7" fill="#5b4636"/><circle r="3" fill="#fff"/>
  </svg>`;

  const svg = wrap.querySelector('svg');
  const hh = wrap.querySelector('[data-hand="h"]');
  const mh = wrap.querySelector('[data-hand="m"]');
  svg.setAttribute('aria-label', 'Horloge');
  if (real) mh.after(hh); // les aiguilles se croisent : la petite, dessus, reste visible et facile à attraper

  function render() {
    hh.setAttribute('transform', `rotate(${real ? t / 2 : Math.floor(t / 60) * 30})`);
    mh.setAttribute('transform', `rotate(${(t % 60) * 6})`);
  }
  render();

  const api = {
    el: wrap,
    get: () => ({ h: Math.floor(t / 60) || 12, m: t % 60, total: t }),
    set(nh, nm) { t = ((nh % 12) * 60 + nm) % 720; render(); },
    highlight(which) {
      wrap.querySelectorAll('.clock__hand').forEach((g) => g.classList.remove('is-glow'));
      if (which) wrap.querySelector(`[data-hand="${which}"]`)?.classList.add('is-glow');
    },
    lock() { wrap.classList.add('is-locked'); },
  };

  if (interactive) {
    let dragging = null;
    const angleOf = (ev) => {
      // La position affichée, et pas getScreenCTM : Firefox peut y oublier la réduction de l'image (js/shell.js)
      const r = svg.getBoundingClientRect(), k = (vb * 2) / r.width;
      const p = { x: (ev.clientX - r.left - r.width / 2) * k, y: (ev.clientY - r.top - r.height / 2) * k };
      let a = (Math.atan2(p.x, -p.y) * 180) / Math.PI;
      if (a < 0) a += 360;
      return { a, dist: Math.hypot(p.x, p.y) };
    };
    svg.addEventListener('pointerdown', (ev) => {
      if (wrap.classList.contains('is-locked')) return;
      const target = ev.target.closest('[data-hand]');
      const { dist } = angleOf(ev);
      dragging = target ? target.dataset.hand : dist < 56 ? 'h' : 'm';
      svg.setPointerCapture(ev.pointerId);
      wrap.querySelector(`[data-hand="${dragging}"]`).classList.add('is-drag');
      move(ev);
      ev.preventDefault();
    });
    const move = (ev) => {
      if (!dragging) return;
      const { a } = angleOf(ev);
      const before = t;
      if (dragging === 'm') {
        const nm = (Math.round(a / 6 / step) * step) % 60;
        // Vraie horloge : par le chemin le plus court, donc passer le 12 change d'heure
        if (real) t = (t + ((nm - (t % 60) + 89) % 60) - 29 + 720) % 720;
        else t = Math.floor(t / 60) * 60 + nm;
      } else {
        const nh = Math.round((a - (real ? (t % 60) / 2 : 0) + 360) / 30) % 12;
        t = nh * 60 + (t % 60);
      }
      if (t !== before) { render(); sfx.tick(); onChange?.(api.get()); }
    };
    svg.addEventListener('pointermove', move);
    const end = () => {
      wrap.querySelectorAll('.is-drag').forEach((g) => g.classList.remove('is-drag'));
      dragging = null;
    };
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
  }

  return api;
}

// Petit affichage « réveil digital »
export function digitalHTML(h, m) {
  return `<div class="digital"><span>${String(h).padStart(2, '0')}</span><span class="digital__colon">:</span><span>${String(m).padStart(2, '0')}</span></div>`;
}
