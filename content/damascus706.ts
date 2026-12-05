import type {Episode} from './types';

/**
 * The Great Mosque of Damascus, 705/706–715 CE. DRAFT — needs specialist review.
 *
 * Built on Britannica (Great Mosque of Damascus): built 705–715 by al-Walīd I
 * on the site of a Roman temple of Jupiter and a later church of St John the
 * Baptist; the shrine of the head of John the Baptist; plan, mosaics, Timur
 * (1401) and the fire of 1893. From Wikipedia (Umayyad Mosque): Christians
 * kept using the church after the conquest while Muslims prayed in part of
 * the enclosure; the return of other churches as compensation; workers from
 * Islamic and Byzantine lands; the reported cost (from a 10th-century
 * writer), the soldiers' pay levy and the criticism.
 *
 * Deliberately left out: the disputed story that the Byzantine emperor sent
 * craftsmen. The adviser role, budget units and outcomes are fictional.
 *
 * Artwork: placeholder. This reuses the Cairo scene; it does not depict
 * Damascus. Replace `art` when Damascus artwork exists.
 */
export const damascus706: Episode = {
  id: 'damascus-mosque-706',
  badge: 'DAMASCUS · 706',
  chapter: 'THE GREAT MOSQUE',
  cardTitle: 'The Great Mosque · 706 CE',
  cardBody: 'A new caliph wants a mosque worthy of his capital, on a site Christians still use. Draft case.',
  art: require('../assets/cairo.png'),
  hero: {
    title: 'A shared site.\nA caliph’s ambition.\nYour counsel.',
    body: 'Help decide how the capital’s great mosque should be built, and at whose cost.',
  },

  sceneTitles: [
    'A capital without a great mosque.',
    'One enclosure, two faiths.',
    'Glory or goodwill?',
    'What will you recommend?',
    'A building outlives its builders.',
    'Before you turn the page…',
    'Your historical debrief.',
  ],

  intro: {
    heading: 'Counsel for a caliph.',
    body: 'Imagine serving as a junior adviser to al-Walīd I, who became caliph in 705. In the heart of Damascus, an old Roman temple enclosure holds a church of St John the Baptist, and Muslims pray in one part of the same enclosure. Weigh the reasons, divide a limited budget and make a recommendation.',
    note: 'Your role, dialogue, budgets and consequences are fictional teaching devices. The site and the building are drawn from sources. The artwork is a placeholder and does not show Damascus. No timer.',
    cta: 'Enter the story',
  },

  perspectives: {
    heading: 'Hear the reasons.',
    body: 'A great mosque would change the centre of the city. Consider what each voice asks of the plan.',
    items: [
      {title: 'The treasurer', body: 'A building on this scale will cost a fortune and need thousands of workers and craftsmen, from across our lands and beyond. Someone will have to pay, and people will complain.'},
      {title: 'The city’s Christians', body: 'The church is ours and has been for centuries. Muslims and Christians alike honour the shrine said to hold the head of John the Baptist.'},
      {title: 'The historical setting', body: 'Damascus is the capital of an empire that stretches from North Africa to Central Asia. Jerusalem has the Dome of the Rock, but the caliph’s own city has no great mosque.'},
    ],
    note: 'Treasurer and Christian community are imagined voices. The situation they describe is documented.',
    cta: 'Consider your priorities',
  },

  budget: {
    heading: 'Divide 100 budget units.',
    body: 'How much will you commit to mosaics and marble, leaving the rest for compensation and goodwill in the city?',
    total: 100,
    start: 50,
    min: 20,
    max: 80,
    step: 10,
    primaryLabel: 'mosaics and marble',
    primaryShort: 'decoration',
    secondaryLabel: 'compensation and goodwill',
    secondaryTitle: 'Compensation & goodwill',
    highAt: 60,
    lowAt: 40,
    highNote: 'A breathtaking building, with less left to settle the city’s grievances.',
    lowNote: 'A city more at peace with the change, in a plainer building.',
    balancedNote: 'An even split keeps splendour and goodwill both in view.',
    disclaimer: 'These units are illustrative, not historical financial records.',
    cta: 'Commit this allocation',
  },

  recommendation: {
    heading: 'Give your counsel.',
    body: 'Choose the principle that will guide your advice.',
    options: [
      {label: 'Take the whole site and compensate the Christians', outcome: 'Your plan gives the capital a mosque at its very heart. Your challenge is that no compensation fully replaces a community’s ancient church.'},
      {label: 'Keep sharing the enclosure', outcome: 'Your plan keeps the peace between the communities. Your challenge is that the caliph’s grand project has to fit around a church.'},
      {label: 'Build on a new site', outcome: 'Your plan leaves the church untouched. Your challenge is that the new mosque would stand away from the ancient centre of the city.'},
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
      {text: 'The mosque was built between about 705 and 715 on the site of a church of St John the Baptist, which itself stood on a Roman temple of Jupiter.', correct: true},
      {text: 'Its mosaics showed the caliph and his court.'},
      {text: 'It was built on empty land outside the city walls.'},
    ],
    rightFeedback: 'Exactly. Al-Walīd I built the mosque on one of the oldest religious sites in the city, and it is the earliest stone mosque that survives.',
    wrongFeedback: 'Its mosaics show an imagined landscape, not people, and it stands at the heart of the old city. Try again.',
  },

  debrief: {
    heading: 'A fifth wonder for Damascus.',
    paragraphs: [
      'Al-Walīd I built the Great Mosque between about 705 and 715. It is the earliest stone mosque that survives. He is reported to have told the people of Damascus that their climate, water, fruit and baths already set them apart, and that the mosque would be a fifth.',
      'The site had been sacred for a very long time: a Roman temple of Jupiter, then a church of St John the Baptist. After the conquest, Christians kept using the church while Muslims prayed in part of the enclosure. According to later accounts, when al-Walīd took the whole site, he returned other churches in the city to the Christians as compensation. A shrine said to hold the head of John the Baptist remains inside.',
      'A large courtyard is surrounded by arcades. The prayer hall has three long aisles crossed by a transept with a central dome. More than an acre of mosaics showed an imagined landscape, perhaps the paradise of the Qurʾān. A writer two centuries later put the cost at hundreds of thousands of gold dinars, and the expense drew criticism at the time. The plan was widely imitated in later mosques.',
    ],
    reflection: 'Your exercise asked how to build on a shared site. Whose accounts of the takeover survive, and whose might be missing?',
  },

  city: {
    name: 'Damascus',
    stories: [
      {place: 'Straight Street', title: 'The Roman main road', body: 'Straight Street follows the main east–west road of Roman Damascus, a line first laid out even earlier, in the Seleucid period after Alexander the Great.'},
      {place: 'The prayer hall', title: 'A shrine for two faiths', body: 'Inside the mosque is a shrine said to hold the head of John the Baptist, called Yaḥyā in Arabic. It is honoured by Muslims and by some Christians, a tradition that began before the mosque was built.'},
      {place: 'The courtyard', title: 'Paradise on the walls', body: 'The walls were once covered with mosaics of an imagined landscape of trees, rivers and buildings, with no people or animals. Timur’s army damaged the mosque in 1401 and a fire struck it in 1893, so only fragments survive.'},
    ],
    exploreNote: 'Placeholder artwork from the Cairo episode. These are story locations, not a picture or map of Damascus.',
  },

  sources: [
    {name: 'Encyclopaedia Britannica: Great Mosque of Damascus', url: 'https://www.britannica.com/topic/Great-Mosque-of-Damascus'},
    {name: 'Encyclopaedia Britannica: Umayyad dynasty', url: 'https://www.britannica.com/topic/Umayyad-dynasty-Islamic-history'},
    {name: 'Wikipedia: Umayyad Mosque', url: 'https://en.wikipedia.org/wiki/Umayyad_Mosque'},
    {name: 'Wikipedia: Straight Street', url: 'https://en.wikipedia.org/wiki/Straight_Street'},
  ],
  evidenceNote: 'Draft case. Dates, the site’s history and the building are sourced. The compensation and the cost come from accounts written long afterwards. Your role and consequences are imagined. The artwork is a placeholder from the Cairo episode and does not depict Damascus. Specialist review remains future work.',
};
