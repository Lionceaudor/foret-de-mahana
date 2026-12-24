// Voix du jeu : des fichiers audio préparés d'avance (dossier voix, écrits par tools/voix.py), les mêmes sur tous les téléphones.
// La voix du téléphone ne sert que de secours, si un fichier manque (hors ligne, et phrase jamais entendue).
import { isVoiceOff } from '../store.js';

const LANGS = { en: 'en-GB', fr: 'fr-FR' };
const synth = globalThis.speechSynthesis;
const player = new Audio();
let turn = 0; // change à chaque nouvelle parole : un fichier qui arrive trop tard n'est pas joué

// iPhone ne laisse jouer un son tout seul que si le même lecteur a déjà servi pendant un appui : un silence, au premier appui
const SILENCE = 'data:audio/mpeg;base64,//NQxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuMTAwVVVVVVVVVVVVVf/zUsR1AAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVV//NSxIkAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/81DEigAAA0gAAAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
addEventListener('click', () => { player.src = SILENCE; player.play().catch(() => {}); }, { once: true, capture: true });

// Texte lisible par la voix : sans balises HTML ni emoji
export const plain = (html) => String(html).replace(/<br>/g, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
// Un fichier par phrase. Un « | » dans le texte coupe aussi : « 42| plus 30| égale 72. » évite un fichier par calcul ;
// la virgule ajoutée garde la voix en suspens.
export const pieces = (text) => (text.replace(/([^,:])\|/g, '$1,|').match(/[^.!?…|]+[.!?…]*/g) || []).map((s) => s.replace(/\.$/, '').trim()).filter((s) => /[\p{L}\d]/u.test(s));
// Les morceaux et leur langue : « ~ » devant un morceau le fait dire en anglais, même dans une phrase française (« Écoute.~seven »)
export const parts = (text, lang) => pieces(text.replaceAll('~', '|~')).map((s) => (s[0] === '~' ? [s.slice(1).trim(), 'en'] : [s, lang]));
// Nom du fichier : une empreinte du texte (FNV-1a) ; tools/voix.py vérifie que deux textes n'ont jamais la même
export const voiceFile = (piece, lang) => `voix/${lang}/${[...piece].reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0, 2166136261).toString(36)}.mp3`;

// Consignes du CP : voix française
export const sayFr = (text, opts = {}) => speak(plain(text), { ...opts, lang: 'fr' });

// Lecture automatique coupée si la voix est coupée dans les options ; un appui sur 🔊 (manual) lit toujours
export async function speak(text, { manual = false, lang = 'en' } = {}) {
  if (!manual && isVoiceOff()) return;
  hush();
  const mine = turn, all = parts(text, lang);
  try {
    const sounds = await Promise.all(all.map(async ([s, l]) => {
      const res = await fetch(voiceFile(s, l));
      if (!res.ok) throw new Error(s);
      return res.blob();
    }));
    if (mine !== turn) return;
    URL.revokeObjectURL(player.src);
    player.src = URL.createObjectURL(new Blob(sounds, { type: 'audio/mpeg' })); // des MP3 mis bout à bout se lisent d'une traite
  } catch {
    if (mine === turn) all.forEach(([s, l]) => phone(s, LANGS[l]));
    return;
  }
  player.play().catch(() => {}); // refusé avant le premier appui, ou coupé par la parole suivante
}

function phone(text, lang) {
  if (!synth) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = 0.85;
  synth.speak(u);
}

// Lecture automatique, juste après l'affichage d'un écran ; hush() l'annule si l'enfant est déjà parti
let later;
export function soon(fn) { clearTimeout(later); later = setTimeout(fn, 300); }
export function hush() { clearTimeout(later); turn++; player.pause(); synth?.cancel(); }

export const sayBtn = (text, cls = '', lang = 'en') =>
  `<button class="say ${cls}" data-say="${text.replace(/"/g, '&quot;')}" data-lang="${lang}" aria-label="Écouter">🔊</button>`;

// Branche tous les boutons 🔊 d'un écran
export function bindSay(root) {
  root.querySelectorAll('[data-say]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    speak(b.dataset.say, { manual: true, lang: b.dataset.lang || 'en' });
    b.classList.remove('is-talking'); void b.offsetWidth; b.classList.add('is-talking');
  }));
}
