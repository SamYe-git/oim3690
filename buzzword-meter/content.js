const BUZZWORDS = [
  'thrive', 'impact', 'cross-functional', 'fast-paced', 'leverage', 'end-to-end',
  'ownership', 'passionate', 'ambiguity', 'innovative', 'world-class',
  'best-in-class', 'self-starter', 'north star', 'seamless', 'synergy', 'collaborative'
];

const PATTERN = new RegExp(BUZZWORDS.join('|'), 'gi');

function highlightBuzzwords() {
  const counts = {};
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  for (const node of textNodes) {
    if (node.parentElement.closest('script, style, #buzzword-banner')) continue;
    const text = node.nodeValue;
    const matches = [...text.matchAll(PATTERN)];
    if (matches.length === 0) continue;

    const fragment = document.createDocumentFragment();
    let last = 0;
    for (const match of matches) {
      fragment.append(text.slice(last, match.index));
      const mark = document.createElement('mark');
      mark.className = 'buzzword';
      mark.textContent = match[0];
      fragment.append(mark);
      const word = match[0].toLowerCase();
      counts[word] = (counts[word] || 0) + 1;
      last = match.index + match[0].length;
    }
    fragment.append(text.slice(last));
    node.replaceWith(fragment);
  }
  return counts;
}

function showBanner(counts) {
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const total = entries.reduce((sum, [, n]) => sum + n, 0);
  const details = entries.map(([word, n]) => `${word} ${n}`).join(', ');
  const banner = document.createElement('div');
  banner.id = 'buzzword-banner';
  banner.textContent = `Buzzword score: ${total}` + (details ? ` — ${details}` : '');
  document.body.prepend(banner);
}

showBanner(highlightBuzzwords());
