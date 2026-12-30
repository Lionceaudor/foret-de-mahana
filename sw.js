// Service worker : l'appli fonctionne hors ligne (sauf les vidéos YouTube).
// Penser à changer VERSION à chaque mise en ligne.
const VERSION = 'v100';
const CACHE = `foret-bambou-${VERSION}`;
const VOIX = 'foret-bambou-voix-1'; // gardé d'une version à l'autre ; changer le numéro si on change de voix
importScripts('js/emojis-liste.js'); // EMOJIS, emojiFile
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  ...['foret', 'plage', 'neige', 'mer', 'ciel-nuit', 'arc'].map((d) => `img/decors/${d}.svg`),
  ...['moulin', 'moulin-haut', 'clairiere', 'clairiere-haut', 'prairie', 'prairie-haut', 'jardin', 'jardin-haut', 'cabane', 'cabane-haut', 'bois', 'bois-haut', 'marche', 'marche-haut', 'riviere', 'riviere-haut', 'montagne', 'montagne-haut', 'verger', 'verger-haut', 'potager', 'potager-haut', 'nid', 'nid-haut', 'terrier', 'terrier-haut', 'perroquets', 'perroquets-haut', 'dauphins', 'dauphins-haut', 'ruche', 'ruche-haut', 'castors', 'castors-haut', 'lucioles', 'lucioles-haut', 'cameleon', 'cameleon-haut', 'cascade', 'cascade-haut', 'observatoire', 'observatoire-haut', 'bus', 'bus-haut', 'mare', 'mare-haut', 'serre', 'serre-haut', 'ballon', 'ballon-haut', 'cour', 'cour-haut', 'caverne', 'caverne-haut', 'cigognes', 'cigognes-haut', 'village', 'village-haut', 'port', 'port-haut', 'ferme', 'ferme-haut', 'agence', 'agence-haut', 'pizzeria', 'pizzeria-haut', 'carte'].map((f) => `img/fonds/${f}.svg`),
  ...[1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].map((v) => `img/argent/${v}.svg`),
  'fonts/baloo2.woff2', 'fonts/nunito.woff2',
  'js/app.js', 'js/amis.js', 'js/noel.js', 'js/store.js', 'js/sound.js', 'js/confetti.js', 'js/mahana.js', 'js/dessin.js', 'js/emojis.js', 'js/emojis-liste.js', 'js/ui.js', 'js/badges.js', 'js/argent.js',
  'js/heure/clock.js', 'js/heure/format.js', 'js/heure/levels.js', 'js/heure/game.js',
  'js/shell.js', 'js/revoir.js', 'js/bilan.js', 'js/test.js', 'js/worlds.js', 'js/heure/durees.js', 'js/heure/memory.js', 'js/heure/order.js',
  'js/anglais/levels.js', 'js/anglais/cp.js', 'js/anglais/croisiere.js', 'js/anglais/bus.js', 'js/anglais/game.js', 'js/anglais/body.js', 'js/anglais/voice.js',
  'js/cp/pics.js', 'js/cp/maths.js', 'js/cp/maths2.js', 'js/cp/francais.js', 'js/cp/francais2.js', 'js/cp/serre.js', 'js/cp/ballon.js', 'js/cp/copains.js', 'js/cp/game.js', 'js/ce1/mondes.js', 'js/ce1/outils.js', 'js/ce1/civique.js', 'js/ce1/temps-espace.js', 'js/ce1/sciences.js', 'js/ce1/anglais.js', 'js/ce1/mots.js', 'js/ce1/lecture.js', 'js/ce1/textes.js', 'js/ce1/verbes.js', 'js/ce1/grammaire.js', 'js/ce1/sons.js', 'js/ce1/geometrie.js', 'js/ce1/monnaie.js', 'js/ce1/temps.js', 'js/ce1/mesures.js', 'js/ce1/fractions.js', 'js/ce1/problemes.js', 'js/ce1/tables.js', 'js/ce1/calcul.js', 'js/ce1/nombres.js', 'js/ce2/verbes.js', 'js/ce2/phrases.js', 'js/ce2/orthographe.js', 'js/ce2/nombres.js', 'js/ce2/problemes.js', 'js/ce2/fractions.js', 'js/ce2/tables.js', 'js/ce2/monnaie.js', 'js/ce2/mesures.js', 'js/ce2/geometrie.js', 'js/ce2/dessins.js', 'js/ce2/symetrie.js', 'js/ce2/solides.js', 'js/ce2/lecture.js', 'js/ce2/textes.js', 'js/ce2/enquetes.js', 'js/ce2/page.js', 'js/ce2/vocabulaire.js', 'js/ce2/mots.js', 'js/ce2/cases.js', 'js/ce2/operations.js', 'js/ce2/donnees.js', 'js/ce2/sciences.js', 'js/ce2/histoire.js', 'js/ce2/geographie.js', 'js/ce2/cartes.js', 'js/ce2/civique.js', 'js/ce2/croquis.js',
  ...new Set(EMOJIS.map(emojiFile)),
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== VOIX).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

// Réseau d'abord (pour avoir les nouveautés), cache si hors ligne
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // Voix (42 Mo en tout) : chaque fichier est gardé la première fois qu'on l'entend, puis relu sans réseau
  if (url.pathname.includes('/voix/')) {
    e.respondWith(caches.open(VOIX).then(async (c) => {
      const kept = await c.match(e.request);
      if (kept) return kept;
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone()).catch(() => {}); // mémoire pleine : on l'entend quand même
      return res;
    }));
    return;
  }
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) { // une page d'erreur ne remplace pas la bonne copie
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
