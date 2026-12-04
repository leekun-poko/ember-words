// Ember Words — the fire's dictionary.
//
// The game is built around racks: each rack is seven letter tiles and a
// hand-checked list of words the fire knows for those tiles. A word only
// counts when it is in the current rack's list, is at least three letters
// long and can be spelled from the tiles (each tile at most once).
// Keeping the word list per rack means every rack is guaranteed to hide
// many answers, including one big seven-letter BONFIRE word.

export const RACKS = [
  {
    name: 'The First Logs',
    letters: ['P', 'L', 'A', 'S', 'T', 'E', 'R'],
    words: [
      'ale', 'ape', 'apt', 'art', 'ate', 'ear', 'eat', 'era', 'lap', 'let',
      'pal', 'par', 'pat', 'pea', 'per', 'pet', 'rap', 'rat', 'rep', 'sap',
      'sat', 'sea', 'set', 'spa', 'tap', 'tar', 'tea',
      'ales', 'alps', 'arts', 'ears', 'east', 'eats', 'laps', 'last', 'late',
      'leap', 'lest', 'lets', 'pale', 'pals', 'pare', 'pars', 'part', 'past',
      'pate', 'pats', 'pear', 'peas', 'peat', 'pelt', 'pert', 'pest', 'pets',
      'plea', 'raps', 'rasp', 'rats', 'real', 'reap', 'rest', 'sale', 'salt',
      'seal', 'sear', 'seat', 'slap', 'spar', 'spat', 'star', 'step', 'tale',
      'teal', 'tear', 'trap',
      'alert', 'alter', 'later', 'leapt', 'pales', 'paler', 'pares', 'parts',
      'paste', 'petal', 'plate', 'pleat', 'prate', 'rapes', 'rates', 'reaps',
      'repast', 'slater', 'spare', 'spear', 'splat', 'sprat', 'tapers',
      'alerts', 'alters', 'palest', 'petals', 'plater', 'plates', 'pleats',
      'septal', 'staple',
      'plaster', 'stapler', 'psalter',
    ],
  },
  {
    name: 'Pine and Rain',
    letters: ['R', 'E', 'T', 'I', 'N', 'A', 'S'],
    words: [
      'air', 'ant', 'are', 'art', 'ate', 'ear', 'eat', 'era', 'net', 'ran',
      'rat', 'sat', 'sea', 'set', 'sin', 'sir', 'sit', 'tan', 'tar', 'tea',
      'ten', 'tin', 'tie',
      'ants', 'arts', 'ears', 'east', 'eats', 'near', 'neat', 'nest', 'nets',
      'rain', 'rant', 'rate', 'rats', 'rein', 'rent', 'rest', 'rinse', 'rise',
      'rite', 'sane', 'sari', 'sate', 'seat', 'sent', 'sire', 'site', 'star',
      'stir', 'tear', 'tens', 'tern', 'ties', 'tine', 'tire', 'tsar',
      'anise', 'arise', 'inert', 'inter', 'irate', 'niter', 'rains', 'raise',
      'rants', 'rates', 'reins', 'resin', 'risen', 'rites', 'saint', 'satin',
      'sitar', 'snare', 'stare', 'stern', 'tares', 'tears', 'tiers',
      'tinea', 'tines', 'tires', 'train', 'tries', 'trine',
      'astern', 'insert', 'inerts', 'inters', 'satire', 'strain',
      'nastier', 'retains', 'retinas', 'stainer', 'stearin', 'antsier',
    ],
  },
  {
    name: 'The Loud Log',
    letters: ['B', 'L', 'A', 'S', 'T', 'E', 'R'],
    words: [
      'ale', 'are', 'art', 'ate', 'bar', 'bat', 'bet', 'ear', 'eat', 'era',
      'lab', 'let', 'rat', 'sat', 'sea', 'set', 'tab', 'tar', 'tea',
      'able', 'ales', 'arts', 'bale', 'bare', 'bars', 'base', 'bate', 'bats',
      'bear', 'beat', 'belt', 'best', 'bets', 'earl', 'ears', 'east', 'eats',
      'labs', 'last', 'late', 'lets', 'rats', 'real', 'rest', 'sale', 'salt',
      'seal', 'sear', 'seat', 'slab', 'slat', 'stab', 'star', 'tale', 'teal',
      'tear', 'teas',
      'abler', 'alert', 'alter', 'baler', 'bales', 'baser', 'baste', 'bears',
      'beast', 'beats', 'blare', 'blast', 'bleat', 'blest', 'earls', 'later',
      'least', 'sable', 'table', 'tales', 'teals', 'tears',
      'ablest', 'alerts', 'alters', 'balers', 'baster', 'blares', 'breast',
      'labret', 'ratels', 'salter', 'staler', 'tables',
      'blaster', 'stabler',
    ],
  },
  {
    name: 'The Sure Thing',
    letters: ['C', 'E', 'R', 'T', 'A', 'I', 'N'],
    words: [
      'ace', 'act', 'air', 'ant', 'arc', 'are', 'art', 'ate', 'can', 'car',
      'cat', 'ear', 'eat', 'era', 'ice', 'net', 'ran', 'rat', 'tan', 'tar',
      'tea', 'ten', 'tin', 'tie',
      'acre', 'anti', 'cane', 'cant', 'care', 'cart',
      'cent', 'cite', 'earn', 'near', 'neat', 'race',
      'rain', 'rant', 'rate', 'rein', 'rent', 'rice', 'rite', 'tare',
      'tarn', 'tear', 'tern', 'tier', 'tine', 'tire',
      'antic', 'caret', 'cater', 'crane', 'crate', 'enact', 'inert', 'inter',
      'irate', 'nacre', 'nicer', 'tinea', 'trace', 'train',
      'canter', 'carnet', 'ceratin', 'nectar', 'recant', 'retain', 'retina',
      'trance',
      'certain', 'creatin',
    ],
  },
  {
    name: 'The Stone Hearth',
    letters: ['T', 'E', 'A', 'R', 'I', 'N', 'G'],
    words: [
      'age', 'air', 'ant', 'are', 'art', 'ate', 'ear', 'eat', 'era', 'gar',
      'gin', 'nag', 'net', 'rag', 'ran', 'rat', 'rig', 'tag', 'tan', 'tar',
      'tea', 'ten', 'tie', 'tin',
      'anti', 'gain', 'gait', 'gear',
      'gent', 'gnat', 'grin', 'grit', 'near', 'neat', 'rage', 'rain',
      'rang', 'rant', 'rate', 'rent', 'ring', 'rite', 'tang', 'tare',
      'tarn', 'tear', 'tern', 'tine', 'ting', 'tire',
      'agent', 'earing', 'eating', 'irate', 'tiger',
      'gainer', 'gaiter', 'garnet', 'ratine', 'reagin', 'regain', 'retain',
      'triage',
      'tearing', 'granite', 'ingrate', 'tangier',
    ],
  },
  {
    name: 'The Whispering Log',
    letters: ['S', 'L', 'A', 'N', 'D', 'E', 'R'],
    words: [
      'ads', 'ale', 'and', 'are', 'den', 'ear', 'end', 'era', 'lad', 'lea',
      'led', 'ran', 'red', 'sad', 'sea',
      'ales', 'ands', 'ares', 'dale', 'dane', 'dare', 'darn', 'deal', 'dean',
      'dear', 'dens', 'earl', 'earn', 'ears', 'elan', 'ends', 'eras', 'lade',
      'lads', 'land', 'lane', 'lard', 'lase', 'lead', 'lean', 'lens', 'lend',
      'nard', 'near', 'nerd', 'rand', 'read', 'real', 'rend', 'sale', 'sand',
      'sane', 'sard', 'seal', 'sear', 'send', 'sera', 'sled',
      'dales', 'darns', 'dears', 'deans', 'earls', 'earns', 'eland', 'elans',
      'lands', 'lanes', 'lards', 'laser', 'leads', 'leans', 'lends', 'nards',
      'nares', 'nears', 'nerds', 'rales', 'rands', 'rased', 'reads', 'reals',
      'renal', 'snare',
      'alders', 'denars', 'lander', 'reland', 'resand', 'sadler', 'sander',
      'snared', 'darnel',
      'slander', 'darnels', 'landers',
    ],
  },
];

// Points by word length: longer words feed the fire far better, and a
// seven-letter word that uses every tile is the BONFIRE word.
export const POINTS = { 3: 30, 4: 50, 5: 80, 6: 120, 7: 200 };

export function canSpell(word, letters) {
  const pool = {};
  for (const ch of letters) pool[ch] = (pool[ch] || 0) + 1;
  for (const ch of word.toUpperCase()) {
    if (!pool[ch]) return false;
    pool[ch] -= 1;
  }
  return true;
}

export function longestWord(rack) {
  let best = '';
  for (const w of rack.words) if (w.length > best.length) best = w;
  return best;
}
