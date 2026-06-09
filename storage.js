let wordMap = {};
let phraseMap = {};

function learn(text) {
  if (!text) return;

  const words = text.toLowerCase().trim().split(/\s+/);

  // word frequency
  for (let w of words) {
    if (!w) continue;
    wordMap[w] = (wordMap[w] || 0) + 1;
  }

  // phrase frequency (2-word pairs)
  for (let i = 0; i < words.length - 1; i++) {
    const phrase = words[i] + " " + words[i + 1];
    phraseMap[phrase] = (phraseMap[phrase] || 0) + 1;
  }
}

function getSuggestions(input) {
  if (!input) return [];

  const words = input.toLowerCase().split(/\s+/);
  const last = words[words.length - 1];

  const wordSuggestions = Object.keys(wordMap)
    .filter(w => w.startsWith(last))
    .sort((a, b) => wordMap[b] - wordMap[a])
    .slice(0, 5);

  const phraseSuggestions = Object.keys(phraseMap)
    .filter(p => p.startsWith(input.toLowerCase()))
    .sort((a, b) => phraseMap[b] - phraseMap[a])
    .slice(0, 5);

  return [...phraseSuggestions, ...wordSuggestions];
}