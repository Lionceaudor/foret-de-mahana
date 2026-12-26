// Pour relire une question comme l'enfant la voit (tools/check_ce1.py)
export const el = (html) => Object.assign(document.createElement('div'), { innerHTML: html });
export const texte = (e) => e.textContent.replace(/[\u00a0\u202f]/g, ' ').replace(/[\u00ad\u2060]/g, '').replace(/\s+/g, ' ').trim();
export const nombres = (t) => (t.replace(/[\u00a0\u202f]/g, ' ').replace(/(\d) (?=\d{3}(?!\d))/g, '$1').match(/\d+/g) || []).map(Number); // 1 000 compte pour un seul nombre
// « 24 × 13 » : calcule une ligne écrite avec + − × ÷ et des parenthèses
export const val = (t) => { const x = t.replace(/\s/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-'); return /^[\d*/+()-]+$/.test(x) ? Function(`return ${x}`)() : NaN; };
export const egales = (t) => { const v = t.split('=').map(val); return v.length > 1 && v.every((x) => x === v[0]); };
// Les nombres en lettres, relus mot à mot sans passer par le jeu
const MOTS = { zéro: 0, un: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
export const lis = (t) => t.split('-').reduce(([n, avant], m) => {
  if (m === 'et') return [n, avant];
  if (/^cents?$/.test(m)) return [Math.max(n, 1) * 100, 0];
  if (/^vingts?$/.test(m) && n % 100 === 4 && avant === 4) return [n - 4 + 80, 80];
  return [n + MOTS[m], MOTS[m]];
}, [0, 0])[0];
