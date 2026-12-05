import type {Episode} from './types';

/**
 * The founding of Cairo, 969 CE.
 * Adviser roles, budgets and consequences are fictional teaching devices;
 * dates and broad context come from the sources listed below.
 */
export const cairo969: Episode = {
  id: 'cairo-969',
  badge: 'CAIRO · 969',
  chapter: 'THE FOUNDING',
  chapterLabel: 'THE FOUNDING · CHAPTER ONE',
  cardTitle: 'The founding · 969 CE',
  cardBody: 'Two decisions, different perspectives and a historical reveal.',
  art: require('../assets/cairo.png'),
  hero: {
    title: 'A city.\nA beginning.\nYour decision.',
    body: 'Step into a changing world—and the choices that shaped it.',
  },

  sceneTitles: [
    'Every beginning is a choice.',
    'A city is more than its walls.',
    'You cannot fund everything.',
    'What will you recommend?',
    'A choice leaves a trace.',
    'Before you turn the page…',
    'Your historical debrief.',
  ],

  intro: {
    heading: 'A seat at the table.',
    body: 'Imagine serving as a junior adviser during the founding of Cairo. Listen, divide a limited budget and make a recommendation.',
    note: 'Your role, dialogue, budgets and consequences are fictional teaching devices. Historical context is sourced. No timer.',
    cta: 'Enter the story',
  },

  perspectives: {
    heading: 'Hear the perspectives.',
    body: 'Before advising, consider what each priority means.',
    items: [
      {title: 'The builder', body: 'Visible progress helps coordinate labour. Spreading resources too thinly can delay the new city.'},
      {title: 'The merchant', body: 'Goods and people still need to move. Existing settlements need attention alongside the new capital.'},
      {title: 'The historical setting', body: 'Cairo was founded north of Fustat in 969. The established town is part of the story, not an empty backdrop.'},
    ],
    note: 'Builder and merchant are imagined perspectives.',
    cta: 'Consider your priorities',
  },

  budget: {
    heading: 'Divide 100 budget units.',
    body: 'How much will you commit to city works, leaving the rest for supplies and connections?',
    total: 100,
    start: 50,
    min: 20,
    max: 80,
    step: 10,
    primaryLabel: 'city works',
    primaryShort: 'works',
    secondaryLabel: 'supplies and connections',
    secondaryTitle: 'Supplies & connections',
    highAt: 60,
    lowAt: 40,
    highNote: 'Faster visible progress, with a smaller reserve.',
    lowNote: 'A stronger reserve, with slower city works.',
    balancedNote: 'An even split keeps both priorities moving.',
    disclaimer: 'These units are illustrative, not historical financial records.',
    cta: 'Commit this allocation',
  },

  recommendation: {
    heading: 'Give your counsel.',
    body: 'Choose the principle that will guide your advice.',
    options: [
      {label: 'Emphasise the new capital', outcome: 'Visible construction gives your advice a clear purpose. Your challenge is to show how people outside the court will benefit.'},
      {label: 'Protect practical connections', outcome: 'Connections with Fustat remain central to your plan. Your challenge is to persuade those seeking a grand statement of authority.'},
      {label: 'Consult before announcing', outcome: 'More perspectives inform your advice. Your challenge is to turn consultation into a timely decision.'},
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
      {text: 'Cairo was founded north of an existing Fustat.', correct: true},
      {text: 'The region was empty before Cairo was founded.'},
      {text: 'The court arrived in the same year as the founding.'},
    ],
    rightFeedback: 'Exactly. Cairo was founded in 969; the court moved in 973.',
    wrongFeedback: 'Fustat already existed. Cairo’s founding and the court’s arrival were separate events. Try again.',
  },

  debrief: {
    heading: 'A new seat of power.',
    paragraphs: [
      'The Fatimids conquered Egypt and founded Cairo north of Fustat in 969. Al-Muʿizz moved his power base there in 973.',
      'The new city centred on palaces and ceremonial spaces, while Fustat remained a commercial centre. Your exercise examined this relationship, without claiming your exact options were recorded.',
    ],
    reflection: 'What evidence would you need to judge whether your advice helped people?',
  },

  city: {
    name: 'Cairo',
    stories: [
      {place: 'The road to Fustat', title: 'Two cities. One future.', body: 'Cairo was founded in 969 north of the established settlement of Fustat. A new seat of power emerged beside an existing urban world.'},
      {place: 'A craft courtyard', title: 'The potter’s world', body: 'Surviving Fatimid ceramics reveal skilled craftsmanship and patronage. This workshop is an imagined setting inspired by material culture, rather than a documented location in 969.'},
      {place: 'The new capital', title: 'A city for a court', body: 'The Fatimids founded Cairo in 969. In 973, al-Muʿizz moved his power base there. The founding of a city and the arrival of its court were separate moments.'},
    ],
    exploreNote: 'Illustrative panorama. These are story locations, not a geographic reconstruction.',
  },

  sources: [
    {name: 'Egypt’s Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg/en/historical-periods/fatimids-dynasty/'},
    {name: 'Ashmolean Museum', url: 'https://islamicceramics.ashmolean.org/Fatimids/history.htm'},
    {name: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/the-art-of-the-fatimid-period-909-1171'},
  ],
  evidenceNote: 'Dates and broad context are sourced. Your role and consequences are imagined. The artwork has not been checked as an archaeological reconstruction. Arabic primary-source research and specialist review remain future work.',
};
