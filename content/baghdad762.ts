import type {Episode} from './types';

/**
 * The founding of Baghdad, 762 CE. DRAFT — needs specialist review.
 *
 * The dilemma is built on documented motives (Britannica, al-Manṣūr):
 * unrest in Kufa and Basra, a growing bureaucracy that needed housing,
 * a statement that the Abbasids had come to stay, and al-Manṣūr's
 * reported consideration of taking building material from the ruins of
 * Ctesiphon. The adviser role, budget units and outcomes are fictional.
 *
 * Deliberately left out until a readable source confirms them: canal
 * names, a construction end date, workforce numbers, and the story that
 * the markets were moved out of the Round City for security.
 *
 * Artwork: placeholder. This reuses the Cairo scene; it does not depict
 * Baghdad. Replace `art` when Baghdad artwork exists.
 */
export const baghdad762: Episode = {
  id: 'baghdad-762',
  badge: 'BAGHDAD · 762',
  chapter: 'THE ROUND CITY',
  chapterLabel: 'THE ROUND CITY · CHAPTER TWO',
  cardTitle: 'The Round City · 762 CE',
  cardBody: 'A new capital, documented motives and a city that outgrew its walls. Draft episode.',
  art: require('../assets/cairo.png'),
  hero: {
    title: 'A new dynasty.\nA new capital.\nYour counsel.',
    body: 'Help shape a city meant to show that a dynasty had come to stay.',
  },

  sceneTitles: [
    'A dynasty needs a home.',
    'Every capital answers a problem.',
    'Walls or room to grow?',
    'What will you recommend?',
    'A plan leaves a shape.',
    'Before you turn the page…',
    'Your historical debrief.',
  ],

  intro: {
    heading: 'Counsel for a caliph.',
    body: 'Imagine serving as a junior adviser to the Abbasid caliph al-Manṣūr as he plans a new capital on the Tigris. Weigh the reasons, divide a limited budget and make a recommendation.',
    note: 'Your role, dialogue, budgets and consequences are fictional teaching devices. The caliph’s motives are drawn from sources. The artwork is a placeholder and does not show Baghdad. No timer.',
    cta: 'Enter the story',
  },

  perspectives: {
    heading: 'Hear the reasons.',
    body: 'Historians describe several motives behind the new capital. Consider what each one asks of the plan.',
    items: [
      {title: 'The commander', body: 'The established towns of Iraq, Basra and especially Kufa, have been restless. A new seat of power, away from them, may be easier to hold.'},
      {title: 'The official', body: 'The caliph’s administration is growing quickly. Its officials, records and households need a place to work and live.'},
      {title: 'The historical setting', body: 'The chosen site held a small village called Baghdad, close to the ruins of Ctesiphon, the old Sasanian capital. The area was not empty.'},
    ],
    note: 'Commander and official are imagined voices. The motives they describe are documented.',
    cta: 'Consider your priorities',
  },

  budget: {
    heading: 'Divide 100 budget units.',
    body: 'How much will you commit to walls and the palace complex, leaving the rest for markets and homes?',
    total: 100,
    start: 50,
    min: 20,
    max: 80,
    step: 10,
    primaryLabel: 'walls and palace',
    primaryShort: 'walls and palace',
    secondaryLabel: 'markets and homes',
    secondaryTitle: 'Markets & homes',
    highAt: 60,
    lowAt: 40,
    highNote: 'A strong, compact seat of government, with little room for people to settle.',
    lowNote: 'Space for trade and settlement, with lighter defences.',
    balancedNote: 'An even split keeps security and growth both in view.',
    disclaimer: 'These units are illustrative, not historical financial records.',
    cta: 'Commit this allocation',
  },

  recommendation: {
    heading: 'Give your counsel.',
    body: 'Choose the principle that will guide your advice.',
    options: [
      {label: 'Build a walled seat of government', outcome: 'Your plan makes the caliph’s authority visible and easy to defend. Your challenge is where merchants and newcomers will live once the walls are full.'},
      {label: 'Leave room for markets and homes', outcome: 'Your plan expects the city to grow beyond the court. Your challenge is to persuade a caliph wary of unrest that open quarters can be safe.'},
      {label: 'Reuse the ruins of Ctesiphon', outcome: 'Your plan saves material and links the new capital to an older empire. Your challenge is what it means to build a new dynasty’s city from a fallen one.'},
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
      {text: 'Al-Manṣūr founded a walled, round city in 762, with his palace and the great mosque at its centre.', correct: true},
      {text: 'Baghdad was built on an empty site with no earlier settlement.'},
      {text: 'The original Round City still stands in Baghdad today.'},
    ],
    rightFeedback: 'Exactly. Work began in 762 on Madīnat al-Salām, the “City of Peace”: a round, walled city with the palace and mosque at its heart.',
    wrongFeedback: 'A village called Baghdad already stood on the site, and none of the original Round City survives. Try again.',
  },

  debrief: {
    heading: 'A city that outgrew its walls.',
    paragraphs: [
      'In 762 al-Manṣūr, the second Abbasid caliph, began building his capital. Its official name was Madīnat al-Salām, the “City of Peace”. Within circular walls stood the caliph’s palace and the great mosque, with roads running out towards the empire.',
      'Historians link the decision to unrest in Kufa and Basra, to a growing administration that needed housing, and to a statement that the Abbasids had come to stay. Al-Manṣūr is reported to have considered taking building material from the ruins of Ctesiphon.',
      'The Round City was more a government complex than a home for everyone. Merchants soon built markets and houses outside its southern gate, forming the district of al-Karkh, and new quarters grew across the Tigris. None of the original structures survive.',
    ],
    reflection: 'Your exercise asked how to balance security and growth. What evidence would show which mattered more to the people who lived there?',
  },

  city: {
    name: 'Baghdad',
    stories: [
      {place: 'The village by the river', title: 'Before the City of Peace', body: 'A small village called Baghdad stood on the site before 762, near the ruins of the Sasanian capital Ctesiphon. Most of the people living around it probably spoke Aramaic. Its name may come from Old Persian words meaning “god-given”, though that origin is uncertain.'},
      {place: 'Outside the southern gate', title: 'The merchants’ quarter', body: 'The Round City had little room to spare. Merchants built markets and houses around its southern gate, and the district of al-Karkh grew up there, outside the walls.'},
      {place: 'The centre of the circle', title: 'Palace and mosque', body: 'At the heart of the Round City stood the caliph’s palace and the first great mosque. Written accounts describe a palace with a vaulted hall and a domed chamber behind it. Nothing of either survives, so we rely on those texts.'},
    ],
    exploreNote: 'Placeholder artwork from the Cairo episode. These are story locations, not a picture or map of Baghdad.',
  },

  sources: [
    {name: 'Encyclopaedia Britannica: History of Baghdad', url: 'https://www.britannica.com/place/Baghdad/History'},
    {name: 'Encyclopaedia Britannica: al-Manṣūr', url: 'https://www.britannica.com/biography/al-Mansur-Abbasid-caliph'},
    {name: 'Encyclopaedia Iranica: Baghdad before the Mongol invasion', url: 'https://www.iranicaonline.org/articles/baghdad/baghdad-iranian-connection-i-pr-mongol/'},
  ],
  evidenceNote: 'Draft episode. Dates and broad context are sourced. Your role and consequences are imagined. The artwork is a placeholder from the Cairo episode and does not depict Baghdad. Arabic primary sources, such as the early chronicles, and specialist review remain future work.',
};
