// Le Taxi Noir : ce que dit la voix, traduit une deuxième fois, sans passer par le jeu
const N = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const FR = {
  happy: 'content', sad: 'triste', tired: 'fatigué', angry: 'colère', cold: 'froid', hot: 'chaud', scared: 'peur', sick: 'malade',
  hat: 'chapeau', shoes: 'chaussures', dress: 'robe', coat: 'manteau', scarf: 'écharpe', gloves: 'gants', socks: 'chaussettes', trousers: 'pantalon', 'T-shirt': 'T-shirt', cap: 'casquette',
  dog: 'chien', cat: 'chat', fish: 'poisson', rabbit: 'lapin', mouse: 'souris', bird: 'oiseau', turtle: 'tortue', horse: 'cheval',
  swim: 'nager', run: 'courir', dance: 'danser', sing: 'chanter', ski: 'skier', climb: 'grimper', draw: 'dessiner', read: 'lire', cook: 'cuisiner', surf: 'surf',
  apple: 'pomme', banana: 'banane', cheese: 'fromage', bread: 'pain', egg: 'œuf', milk: 'lait', chocolate: 'chocolat', tomato: 'tomate', tea: 'thé', sandwich: 'sandwich', water: 'eau',
  Christmas: 'Noël', Halloween: 'Halloween', Easter: 'Pâques', Year: 'An', birthday: 'anniversaire', Mother: 'Mères',
  Ben: 'cloche', Bridge: 'pont', Eye: 'roue', King: 'roi', guard: 'garde', bus: 'bus', taxi: 'taxi', umbrella: 'parapluie',
};
const IMAGES = { '🏊': 'swim', '🏃': 'run', '💃': 'dance', '🎤': 'sing', '⛷️': 'ski', '🧗': 'climb', '🎨': 'draw', '📖': 'read', '🍳': 'cook', '🏄': 'surf' };
const mots = (dit) => dit.match(/[\w-]+/g);
const dit = (q) => (q.dit || '').replaceAll('|', '');
const traduit = ({ q, rep }) => { const bons = mots(dit(q)).filter((m) => FR[m]); return bons.length === 1 && q.options.filter((o) => new RegExp(`(?<!\\p{L})${FR[bons[0]]}(?!\\p{L})`, 'u').test(o.key)).map((o) => o.key).join() === rep; };
const capable = ({ q, s }) => { const [oui, non] = dit(q).split(' but '); return [...s.querySelectorAll('li')].every((li, i) => mots(q.order[i] === '✅' ? oui : non).includes(IMAGES[li.querySelector('.bus-image').textContent])); };
const deux = ({ q }) => q.options.length >= 3 && q.options.filter((o) => o.correct).length === 1;

export const REGLES = {
  saluer: deux, humeur: traduit, repondre: deux, numero: ({ q, rep }) => dit(q) === `Taxi number ${N[rep]}.`, combien: ({ s, rep }) => [...s.querySelector('.troupeau').textContent.matchAll(/\p{Extended_Pictographic}/gu)].length === N.indexOf(rep),
  couleur: ({ q, rep }) => dit(q) === `My taxi is ${rep}.`, habits: traduit, maison: ({ q, rep }) => dit(q) === `I'm in the ${rep}.`, animal: traduit, sait: traduit, capable,
  phrase: ({ q, s }) => { const [x, y] = [...s.querySelectorAll('.gout .bus-image')].map((e) => IMAGES[e.textContent]); return q.order.join() === ['I can', x, 'but', 'I can\'t', y].join(); },
  menu: traduit, fetes: traduit, londres: traduit,
};
