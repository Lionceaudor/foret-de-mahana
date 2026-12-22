// Pièces et billets, images de img/argent (nom du fichier = valeur en centimes).
// Pièces : la face commune des vraies, que l'on a le droit de reproduire en image. Billets : inventés, car copier un vrai billet
// oblige à écrire SPECIMEN en travers (décision BCE/2013/10) ; seules leur couleur et leur taille rappellent les vrais.

// Taille à l'écran : les pièces entre elles, et les billets entre eux, gardent leurs proportions réelles
const TAILLES = { 1: [37, 37], 2: [43, 43], 5: [49, 49], 10: [45, 45], 20: [51, 51], 50: [56, 56], 100: [53, 53], 200: [59, 59], 500: [74, 38], 1000: [79, 42], 2000: [82, 44], 5000: [87, 48] };
const nom = (v) => `${v >= 500 ? 'billet' : 'pièce'} de ${v >= 100 ? `${v / 100} euro${v > 100 ? 's' : ''}` : `${v} centime${v > 1 ? 's' : ''}`}`;

export const argent = (v) => `<img class="argent" src="img/argent/${v}.svg" width="${TAILLES[v][0]}" height="${TAILLES[v][1]}" alt="${nom(v)}">`;
