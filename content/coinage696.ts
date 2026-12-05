import type {Episode} from './types';

/**
 * ʿAbd al-Malik's coinage reform, Damascus, 696–699 CE. DRAFT — needs specialist review.
 *
 * Built on Britannica's "coin" article (Islamic coins section): early
 * imitations of Byzantine and Sasanian coins, the reformed gold, silver and
 * copper coinage with inscriptions only, the 4.25 g dinar standard, the
 * coin names and their origins, the legends, and the later reach of dinars
 * and dirhams. The standing-figure experiments, the AH 79 dirham at 14 mints
 * and Justinian II's image of Christ come from Wikipedia.
 *
 * Deliberately vague: which metal was reformed first. Britannica puts the
 * silver first; Wikipedia puts the gold first. The text says "between 696
 * and 699" and never orders them. The adviser role, budget units and
 * outcomes are fictional.
 *
 * Artwork: placeholder. This reuses the Cairo scene; it does not depict
 * Damascus or its coins. Replace `art` when artwork exists.
 */
export const coinage696: Episode = {
  id: 'damascus-coinage-696',
  badge: 'DAMASCUS · 696',
  chapter: 'THE NEW COINAGE',
  cardTitle: 'Coins without pictures · 696–699 CE',
  cardBody: 'An empire still pays with its rivals’ coins. Should money carry pictures, a portrait or only words? Draft case.',
  art: require('../assets/cairo.png'),
  hero: {
    title: 'Borrowed coins.\nA new message.\nYour counsel.',
    body: 'Help decide what an empire’s money should say to everyone who holds it.',
  },

  sceneTitles: [
    'Every coin is a message.',
    'Familiar money, foreign faces.',
    'New coins or trusted ones?',
    'What will you recommend?',
    'A coin travels far.',
    'Before you turn the page…',
    'Your historical debrief.',
  ],

  intro: {
    heading: 'Counsel for a caliph.',
    body: 'Imagine serving as a junior adviser to the caliph ʿAbd al-Malik in Damascus. Sixty years after the conquests, his empire still pays with coins copied from the Byzantine and Persian empires. Weigh the reasons, divide a limited budget and make a recommendation.',
    note: 'Your role, dialogue, budgets and consequences are fictional teaching devices. The coins and their designs are drawn from sources. The artwork is a placeholder and does not show Damascus. No timer.',
    cta: 'Enter the story',
  },

  perspectives: {
    heading: 'Hear the reasons.',
    body: 'Coins pass through every hand in the empire. Consider what each voice asks of a new design.',
    items: [
      {title: 'The treasurer', body: 'In the west we strike gold and copper modelled on Byzantine coins, with the cross altered. In the east, silver copies of Persian coins still show a fire altar. Merchants trust what they know, and the gold coin’s weight follows the Byzantine standard.'},
      {title: 'The scholar', body: 'Our coins repeat the images of other empires and other faiths. A Muslim state could say something of its own on them.'},
      {title: 'The historical setting', body: 'Around 692 the Byzantine emperor Justinian II began putting the image of Christ on his gold coins. The mints have already tried gold coins showing a standing figure, often taken to be the caliph.'},
    ],
    note: 'Treasurer and scholar are imagined voices. The coins they describe are documented.',
    cta: 'Consider your priorities',
  },

  budget: {
    heading: 'Divide 100 budget units.',
    body: 'How much will you commit to new designs and dies, leaving the rest for winning merchants’ trust?',
    total: 100,
    start: 50,
    min: 20,
    max: 80,
    step: 10,
    primaryLabel: 'new designs and dies',
    primaryShort: 'new designs',
    secondaryLabel: 'merchants’ trust',
    secondaryTitle: 'Merchants’ trust',
    highAt: 60,
    lowAt: 40,
    highNote: 'A bold, clean break, with less effort spent persuading people to accept it.',
    lowNote: 'A careful change that keeps trade flowing, with less that is new to see.',
    balancedNote: 'An even split keeps the message and the market both in view.',
    disclaimer: 'These units are illustrative, not historical financial records.',
    cta: 'Commit this allocation',
  },

  recommendation: {
    heading: 'Give your counsel.',
    body: 'Choose the principle that will guide your advice.',
    options: [
      {label: 'Only words: inscriptions, no images', outcome: 'Your coins carry a statement of faith that anyone who reads Arabic can understand. Your challenge is that people used to familiar faces may doubt unfamiliar coins.'},
      {label: 'Put the caliph’s own figure on them', outcome: 'Your coins show who rules, as other empires do. Your challenge is that they still answer the Byzantine coins in Byzantium’s own visual language.'},
      {label: 'Keep copying familiar designs', outcome: 'Your coins keep trade moving with no disruption. Your challenge is that the empire’s money keeps advertising other rulers and other faiths.'},
    ],
    cta: 'See the imagined outcome',
  },

  outcome: {
    note: 'This is a designed consequence, not a prediction of a historical result.',
    cta: 'Reflect on the history',
  },

  quiz: {
    heading: 'Which fits the history?',
    options: [
      {text: 'The reformed gold and silver coins had no pictures, only Arabic inscriptions, including a statement of faith and the year they were struck.', correct: true},
      {text: 'The reformed coins showed the caliph’s portrait on every coin.'},
      {text: 'The reform ended gold coinage and kept only silver.'},
    ],
    rightFeedback: 'Exactly. The new dinar and dirham carried only carefully arranged inscriptions: a statement of faith, a verse of the Qurʾān, and where and when they were struck.',
    wrongFeedback: 'The standing-figure coins were an experiment that was dropped, and the reform included gold, silver and copper. Try again.',
  },

  debrief: {
    heading: 'Money that speaks in words.',
    paragraphs: [
      'After the conquests, Muslim rulers copied the coins they found: Byzantine-style gold and copper in the west, Persian-style silver in the east. In the early 690s the mints tried gold coins with a standing figure.',
      'Between 696 and 699 ʿAbd al-Malik introduced a reformed coinage of gold, silver and copper. The gold dinar kept the weight of the Byzantine solidus, about 4.25 grams. The gold and silver coins had no pictures at all. They read “There is no god but God: he has no associate”, with a verse of the Qurʾān and a line saying where and in which year the coin was struck.',
      'The names kept their history: dinar from the Roman denarius, dirham from the Greek drachma, fals from the Roman follis. When the Abbasids replaced the Umayyads, they at first changed the coins very little. Islamic gold became one of the great currencies of the medieval world.',
    ],
    reflection: 'Your exercise asked what money should say. Who would have read these coins, and who would only have weighed them?',
  },

  city: {
    name: 'Damascus',
    stories: [
      {place: 'The caliph’s city', title: 'Where the taxes went', body: 'Damascus was the Umayyad capital. Under ʿAbd al-Malik, what the provinces collected beyond their own needs was sent on to Damascus, and a regular postal service linked the capital to the provincial centres.'},
      {place: 'The mint', title: 'Fourteen mints, one design', body: 'In AH 79 (698 CE), the new silver dirham was struck at fourteen mints. Each dirham names where and in which year it was made, so historians can map the empire’s mints from its coins.'},
      {place: 'The road north', title: 'Far from Damascus', body: 'In later centuries, huge numbers of silver dirhams reached eastern and northern Europe. Many came to Scandinavia through the fur trade, still carrying their Arabic inscriptions.'},
    ],
    exploreNote: 'Placeholder artwork from the Cairo episode. These are story locations, not a picture or map of Damascus.',
  },

  sources: [
    {name: 'Encyclopaedia Britannica: Coin, Islamic coins', url: 'https://www.britannica.com/money/coin/Coins-of-Asia'},
    {name: 'Encyclopaedia Britannica: Umayyad dynasty', url: 'https://www.britannica.com/topic/Umayyad-dynasty-Islamic-history'},
    {name: 'Wikipedia: Gold dinar', url: 'https://en.wikipedia.org/wiki/Gold_dinar'},
    {name: 'Wikipedia: ʿAbd al-Malik ibn Marwān', url: 'https://en.wikipedia.org/wiki/Abd_al-Malik_ibn_Marwan'},
  ],
  evidenceNote: 'Draft case. The coin designs, weights and inscriptions are sourced. Sources disagree on whether the gold or the silver was reformed first, so the case does not say. Your role and consequences are imagined. The artwork is a placeholder from the Cairo episode. A numismatist’s review remains future work.',
};
