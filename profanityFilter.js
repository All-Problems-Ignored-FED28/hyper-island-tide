const profanity = [
  // fuck
  { target: 'fuck', replacement: 'fudge' },
  { target: 'fucker', replacement: 'fudger' },
  { target: 'fucking', replacement: 'fudging' },
  { target: 'fucked', replacement: 'fudged' },
  { target: 'motherfucker', replacement: 'dad' },
  { target: 'motherfucking', replacement: 'reproducing' },
  { target: 'clusterfuck', replacement: 'awkward situation' },
  { target: 'fucks', replacement: 'fudges' },
  { target: 'fuckhead', replacement: 'fudgehead' },

  // shit
  { target: 'shit', replacement: 'poop' },
  { target: 'shitting', replacement: 'pooping' },
  { target: 'shitter', replacement: 'pooper' },
  { target: 'shittier', replacement: 'poopier' },
  { target: 'bullshit', replacement: 'bovine doodie' },
  { target: 'horseshit', replacement: 'equestrian waste' },
  { target: 'shithead', replacement: 'poopy head' },
  { target: 'shitty', replacement: 'poopy' },
  { target: 'shitshow', replacement: '2026 manchester united' },
  { target: 'shits', replacement: 'poops' },

  // piss
  { target: 'piss', replacement: 'wee wee' },
  { target: 'pissing', replacement: 'wee wee-ing' },
  { target: 'pisser', replacement: 'wee wee-er' },
  { target: 'pissed', replacement: 'wee wee-d' },

  // ass
  { target: 'ass', replacement: 'bum' },
  { target: 'asshole', replacement: 'bumhole' },
  { target: 'dumbass', replacement: 'butthead' },

  // dick...
  { target: 'dick', replacement: 'willy' },
  { target: 'dicks', replacement: 'willies' },
  { target: 'dickhead', replacement: 'numpty' },
  { target: 'cock', replacement: 'willy' },

  // cunt...
  { target: 'cunt', replacement: 'see you next tuesday' },
  { target: 'twat', replacement: 'pregnant goldfish' },
  { target: 'pussy', replacement: 'cat' },
  { target: 'cunts', replacement: 'see you next tuesday' },
];

// Lookup map from profanity array
const swapMap = new Map(
  profanity.map((item) => [item.target.toLowerCase(), item, replacement]),
);

// Ensure only exact matches are filtered to protect words like "pass" being flagged
const profanityRegex = new RegExp(
  `\\b(${profanity.map((item) => item.target).join('|')})\\b`,
  'gi',
);

// Keep original post capitalization
function matchCase(original, replacement) {
  if (original === original.toUpperCase()) {
    return replacement.toUpperCase();
  }
  if (original[0] === original[0].toUpperCase()) {
    return replacement[0].toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

// Replace naughty words with less naughty words
function cleanText(text) {
  if (!text) return text;
  return text.replace(profanityRegex, (match) => {
    const replacement = swapMap.get(match.toLowerCase());
    return replacement ? matchCase(match, replacement) : match;
  });
}

// Take wave and return the clean, profanity free version
export function filterWave(wave) {
  return {
    ...wave,
    author_name: cleanText(wave.author_name),
    content: cleanText(wave.content),
    tag: cleanText(wave.tag),
  };
}
