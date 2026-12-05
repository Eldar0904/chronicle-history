import type {Episode} from './types';

/**
 * Arabic for government records, c. 700 CE. DRAFT — needs specialist review.
 *
 * Built on Britannica (ʿAbd al-Malik; Umayyad dynasty): the early Umayyads
 * kept the Byzantine and Persian bureaucracies; officials had been mostly
 * non-Muslim; ʿAbd al-Malik made Arabic the language of administration,
 * which let Arab Muslims control government more easily; Arabs replaced
 * Persian and Greek officials in the financial administration.
 * Al-Ḥajjāj's switch of Iraq's registers from Persian to Arabic, Fustat and
 * Qurra ibn Sharīk's letters come from Wikipedia.
 *
 * Deliberately left out until a readable source confirms them: exact years
 * for each province, the names of the secretaries said to have carried out
 * the switch, and the languages of the Aphrodito letters. The adviser role,
 * budget units and outcomes are fictional.
 *
 * Artwork: placeholder. This reuses the Cairo scene; it does not depict
 * Damascus or Fustat. Replace `art` when artwork exists.
 */
export const records700: Episode = {
  id: 'damascus-records-700',
  badge: 'DAMASCUS · c. 700',
  chapter: 'THE LANGUAGE OF RULE',
  cardTitle: 'The language of the records · c. 700 CE',
  cardBody: 'The empire’s accounts are kept in Greek and Persian. Should government speak Arabic, and what happens to the clerks? Draft case.',
  art: require('../assets/cairo.png'),
  hero: {
    title: 'Old registers.\nA new language.\nYour counsel.',
    body: 'Help decide which language an empire should keep its records in.',
  },

  sceneTitles: [
    'Who can read the accounts?',
    'Every register has a keeper.',
    'New clerks or old hands?',
    'What will you recommend?',
    'A language takes root.',
    'Before you turn the page…',
    'Your historical debrief.',
  ],

  intro: {
    heading: 'Counsel for a caliph.',
    body: 'Imagine serving as a junior adviser in ʿAbd al-Malik’s government in Damascus. The empire’s tax registers are kept as earlier empires kept them: in Greek in Syria and Egypt, in Persian in Iraq and the east. Weigh the reasons, divide a limited budget and make a recommendation.',
    note: 'Your role, dialogue, budgets and consequences are fictional teaching devices. The reform itself is drawn from sources. The artwork is a placeholder and does not show Damascus. No timer.',
    cta: 'Enter the story',
  },

  perspectives: {
    heading: 'Hear the reasons.',
    body: 'Records decide who pays and who is paid. Consider what each voice asks of a change.',
    items: [
      {title: 'The clerk', body: 'I keep the registers as my father did, in Greek. Most of us who run the offices are not Muslims. We know the accounts, and a sudden change could bring mistakes.'},
      {title: 'The governor', body: 'In Iraq, the governor al-Ḥajjāj has had the tax registers changed from Persian to Arabic. A ruler who can read his own accounts can check them.'},
      {title: 'The historical setting', body: 'Arabic is the language of the ruling Arab Muslims and of the Qurʾān. The caliph is also replacing the old coins with new Arabic ones.'},
    ],
    note: 'Clerk and governor are imagined voices. The situation they describe is documented.',
    cta: 'Consider your priorities',
  },

  budget: {
    heading: 'Divide 100 budget units.',
    body: 'How much will you commit to training clerks in Arabic, leaving the rest to keep experienced officials in their posts?',
    total: 100,
    start: 50,
    min: 20,
    max: 80,
    step: 10,
    primaryLabel: 'training clerks in Arabic',
    primaryShort: 'training',
    secondaryLabel: 'experienced officials',
    secondaryTitle: 'Experienced officials',
    highAt: 60,
    lowAt: 40,
    highNote: 'A fast change of language, at the risk of losing people who know the accounts.',
    lowNote: 'Steady accounts, with a slower change of language.',
    balancedNote: 'An even split keeps the reform and the records both in view.',
    disclaimer: 'These units are illustrative, not historical financial records.',
    cta: 'Commit this allocation',
  },

  recommendation: {
    heading: 'Give your counsel.',
    body: 'Choose the principle that will guide your advice.',
    options: [
      {label: 'Switch to Arabic and replace the old staff', outcome: 'Your plan puts government firmly in the hands of Arabic speakers. Your challenge is finding enough trained clerks before the next tax year.'},
      {label: 'Switch to Arabic and keep clerks who learn it', outcome: 'Your plan changes the language without losing experience. Your challenge is that the same families may keep running the offices as before.'},
      {label: 'Keep the old languages and add Arabic copies', outcome: 'Your plan avoids disruption. Your challenge is that two sets of records cost more, and the rulers still depend on others to read the originals.'},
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
      {text: 'Under ʿAbd al-Malik, Arabic replaced Greek and Persian as the language of government administration.', correct: true},
      {text: 'Arabic was already the only language of government when the Umayyads came to power.'},
      {text: 'The change made Arabic the everyday language of the whole empire within a few years.'},
    ],
    rightFeedback: 'Exactly. ʿAbd al-Malik made Arabic the language of administration across the empire, replacing the Greek and Persian of the earlier bureaucracies.',
    wrongFeedback: 'The early Umayyads kept the Greek and Persian bureaucracies they inherited, and Arabic spread into everyday life much more slowly. Try again.',
  },

  debrief: {
    heading: 'Government learns Arabic.',
    paragraphs: [
      'The first Umayyad caliphs kept the Byzantine and Persian bureaucracies they took over, with their languages and largely non-Muslim officials.',
      'ʿAbd al-Malik made Arabic the language of administration across the empire. In Iraq, his governor al-Ḥajjāj had the tax registers changed from Persian to Arabic. Britannica notes that the change made it easier for Arab Muslims to control the government, and that Arabs replaced Persian and Greek officials in the finance offices. The same years brought a new Arabic coinage.',
      'The word for a government register, dīwān, is itself Persian in origin. Arabic became the language of the state long before it became the everyday language of most people in the provinces, a process that continued well into the Abbasid period.',
    ],
    reflection: 'Your exercise asked who should keep the records. What does it change when the people in power can read the accounts themselves?',
  },

  city: {
    name: 'Fustat',
    stories: [
      {place: 'The garrison town', title: 'A city from a camp', body: 'Fustat, Egypt’s first Muslim capital, began in 641 as a camp for ʿAmr ibn al-ʿĀṣ’s army after the conquest. The first mosque in Egypt, the Mosque of ʿAmr, was built there in 642. At first almost everyone living there was a soldier or a soldier’s family.'},
      {place: 'The streets', title: 'Writing one language, speaking another', body: 'Arabic became the language of written business in Fustat, but people in the city were still speaking Coptic in the 8th century.'},
      {place: 'The governor’s office', title: 'Letters that survived', body: 'Qurra ibn Sharīk governed Egypt from 709 to 715. His letters to the official in charge of the town of Aphrodito survive on papyrus, part of the richest collection of administrative papyri from this period.'},
    ],
    exploreNote: 'Placeholder artwork from the Cairo episode. These are story locations, not a picture or map of Fustat.',
  },

  sources: [
    {name: 'Encyclopaedia Britannica: ʿAbd al-Malik', url: 'https://www.britannica.com/biography/Abd-al-Malik-Umayyad-caliph'},
    {name: 'Encyclopaedia Britannica: Umayyad dynasty', url: 'https://www.britannica.com/topic/Umayyad-dynasty-Islamic-history'},
    {name: 'Wikipedia: al-Ḥajjāj ibn Yūsuf', url: 'https://en.wikipedia.org/wiki/Al-Hajjaj_ibn_Yusuf'},
    {name: 'Wikipedia: Fustat', url: 'https://en.wikipedia.org/wiki/Fustat'},
    {name: 'Wikipedia: Qurra ibn Sharīk', url: 'https://en.wikipedia.org/wiki/Qurra_ibn_Sharik_al-Absi'},
  ],
  evidenceNote: 'Draft case. The reform and its broad effects are sourced. Exact years for each province, and the names of the secretaries said to have carried it out, were left out because the readable sources disagree or do not give them. Your role and consequences are imagined. The artwork is a placeholder from the Cairo episode. Papyrological sources and specialist review remain future work.',
};
