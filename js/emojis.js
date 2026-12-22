// Remplace les émojis affichés par les images Fluent de img/emojis (les mêmes sur tous les téléphones).
import './emojis-liste.js';

// Les plus longs d'abord, pour ne pas couper un émoji composé
const RX = new RegExp([...self.EMOJIS].sort((a, b) => b.length - a.length).join('|'), 'gu');

function swap(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (node.data.search(RX) < 0) return;
    const parts = document.createElement('e-moji'); // un seul élément, pour ne pas changer les mises en page en flex
    let end = 0;
    for (const m of node.data.matchAll(RX)) {
      parts.append(node.data.slice(end, m.index), Object.assign(new Image(), { className: 'emoji', alt: m[0], src: self.emojiFile(m[0]) }));
      end = m.index + m[0].length;
    }
    parts.append(node.data.slice(end));
    node.replaceWith(parts);
  } else if (node.namespaceURI !== 'http://www.w3.org/2000/svg') [...node.childNodes].forEach(swap);
}

swap(document.body);
new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach(swap))).observe(document.body, { childList: true, subtree: true });
