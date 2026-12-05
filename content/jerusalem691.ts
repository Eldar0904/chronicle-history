import type {Episode} from './types';

/**
 * The Dome of the Rock, Jerusalem, completed 691–692 CE. DRAFT — needs specialist review.
 *
 * Built on Britannica's account: ʿAbd al-Malik built it after the second
 * civil war; the inscription gives AH 72 (691–692); its design draws on
 * Byzantine martyria and may have been meant to rival Jerusalem's churches;
 * its inscriptions stress the unity of God and reject the Trinity and the
 * divinity of Jesus; its original purpose is uncertain; the story that it was
 * meant to replace the Kaaba comes from later, anti-Umayyad writers.
 * The al-Maʾmūn name swap comes from Wikipedia. The adviser role, budget
 * units and outcomes are fictional.
 *
 * Artwork: placeholder. This reuses the Cairo scene; it does not depict
 * Jerusalem. Replace `art` when Jerusalem artwork exists.
 */
export const jerusalem691: Episode = {
  id: 'jerusalem-691',
  badge: 'JERUSALEM · 691',
  chapter: 'THE DOME OF THE ROCK',
  cardTitle: 'The Dome of the Rock · 691 CE',
  cardBody: 'A caliph builds in a city of churches. What should the building say, and to whom? Draft case.',
  art: require('../assets/cairo.png'),
  hero: {
    title: 'A city of churches.\nA new monument.\nYour counsel.',
    body: 'Help decide what the first great Islamic building in Jerusalem should say.',
  },

  sceneTitles: [
    'After the civil war.',
    'Every stone says something.',
    'Splendour or substance?',
    'What will you recommend?',
    'A building leaves a message.',
    'Before you turn the page…',
    'Your historical debrief.',
  ],

  intro: {
    heading: 'Counsel for a caliph.',
    body: 'Imagine serving as a junior adviser to the Umayyad caliph ʿAbd al-Malik. After years of civil war, he plans a monument on the great raised platform in Jerusalem, a city already filled with splendid churches. Weigh the reasons, divide a limited budget and make a recommendation.',
    note: 'Your role, dialogue, budgets and consequences are fictional teaching devices. The setting and the building are drawn from sources. The artwork is a placeholder and does not show Jerusalem. No timer.',
    cta: 'Enter the story',
  },

  perspectives: {
    heading: 'Hear the reasons.',
    body: 'Contemporary writers said little about why the building went up. Historians weigh several possibilities.',
    items: [
      {title: 'The builder', body: 'The finest buildings in Jerusalem are Christian, above all the domed Church of the Holy Sepulchre. The craftsmen of this region work in the Byzantine tradition of mosaic and marble.'},
      {title: 'The scholar', body: 'A building can carry words. Inscriptions could set out what Muslims believe about God, and how that differs from the beliefs of the city’s Christians.'},
      {title: 'The historical setting', body: 'During the civil war, a rival caliph, ʿAbd Allāh ibn al-Zubayr, held Mecca. ʿAbd al-Malik’s forces killed him in 692, around the time the building was finished.'},
    ],
    note: 'Builder and scholar are imagined voices. The setting they describe is documented.',
    cta: 'Consider your priorities',
  },

  budget: {
    heading: 'Divide 100 budget units.',
    body: 'How much will you commit to mosaics and inscriptions, leaving the rest for the structure and its scale?',
    total: 100,
    start: 50,
    min: 20,
    max: 80,
    step: 10,
    primaryLabel: 'mosaics and inscriptions',
    primaryShort: 'decoration',
    secondaryLabel: 'structure and scale',
    secondaryTitle: 'Structure & scale',
    highAt: 60,
    lowAt: 40,
    highNote: 'A dazzling interior with a clear message, on a more modest frame.',
    lowNote: 'An imposing building that stands out on the skyline, with plainer walls.',
    balancedNote: 'An even split keeps the message and the monument both in view.',
    disclaimer: 'These units are illustrative, not historical financial records.',
    cta: 'Commit this allocation',
  },

  recommendation: {
    heading: 'Give your counsel.',
    body: 'Choose the principle that will guide your advice.',
    options: [
      {label: 'Rival the city’s great churches', outcome: 'Your building matches Jerusalem’s Christian monuments in size and splendour. Your challenge is to make it clearly Islamic when its builders learned their craft on churches.'},
      {label: 'Let the inscriptions carry the message', outcome: 'Your building speaks in words, not pictures. Your challenge is that many people in the city cannot read Arabic yet.'},
      {label: 'Build a large mosque for prayer instead', outcome: 'Your plan meets an everyday need for the city’s Muslims. Your challenge is that a prayer hall says less to a city of churches about who now rules it.'},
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
      {text: 'Its mosaics show plants, jewels and crowns but no people or animals, and an inscription dates it to AH 72 (691–692).', correct: true},
      {text: 'It was designed as a mosque for large Friday congregations.'},
      {text: 'The coloured tiles on its outside walls are original 7th-century work.'},
    ],
    rightFeedback: 'Exactly. The mosaics avoid human and animal forms, and the inscription’s date of AH 72 is usually taken as the year the building was completed.',
    wrongFeedback: 'Its walkway around the rock does not suit congregational prayer, and the outside tiles date from a 16th-century Ottoman restoration. Try again.',
  },

  debrief: {
    heading: 'A message in mosaic and script.',
    paragraphs: [
      'ʿAbd al-Malik, the fifth Umayyad caliph, built the Dome of the Rock after winning the second civil war. An inscription gives the date AH 72 (691–692 CE), generally read as its completion. It is the oldest Islamic monument still standing.',
      'An octagon with a gilded dome rises over an exposed rock. Its form recalls Byzantine shrines built to mark holy sites, and its splendour may have been meant to rival Jerusalem’s churches, especially the Holy Sepulchre. Its mosaics leave out people and animals, and its Arabic inscriptions stress the unity of God and reject the Christian doctrines of the Trinity and the divinity of Jesus.',
      'Why it was built is still uncertain. After the Abbasids came to power, some writers claimed it was meant to replace the Kaaba while Ibn al-Zubayr held Mecca. Modern scholars doubt this, pointing to those writers’ anti-Umayyad bias and to evidence that pilgrims kept going to Mecca. Its link with the Prophet’s ascent to heaven became a main theme only centuries later.',
    ],
    reflection: 'Your exercise asked what a building should say. With so few words from the time, how can we tell what its builders meant?',
  },

  city: {
    name: 'Jerusalem',
    stories: [
      {place: 'The raised platform', title: 'One plaza, many names', body: 'Jews know the platform as the Temple Mount, where the Temple stood until the Romans destroyed it in 70 CE. Muslims call it al-Ḥaram al-Sharīf, “the Noble Sanctuary”. Al-Aqṣā Mosque stands at its southern end.'},
      {place: 'The Church of the Holy Sepulchre', title: 'A Christian city', body: 'After the emperor Constantine became a Christian, the Church of the Holy Sepulchre was built over the place Christians hold to be Jesus’ tomb. When the caliph ʿUmar took Jerusalem in 638, it was full of churches, monasteries and hostels for pilgrims.'},
      {place: 'The inscription band', title: 'A name changed, a date kept', body: 'About 130 years later, the Abbasid caliph al-Maʾmūn had ʿAbd al-Malik’s name in the founding inscription replaced with his own. The date of AH 72 was left as it was, which shows who really built it.'},
    ],
    exploreNote: 'Placeholder artwork from the Cairo episode. These are story locations, not a picture or map of Jerusalem.',
  },

  sources: [
    {name: 'Encyclopaedia Britannica: Dome of the Rock', url: 'https://www.britannica.com/topic/Dome-of-the-Rock'},
    {name: 'Encyclopaedia Britannica: Umayyad dynasty', url: 'https://www.britannica.com/topic/Umayyad-dynasty-Islamic-history'},
    {name: 'Wikipedia: Dome of the Rock', url: 'https://en.wikipedia.org/wiki/Dome_of_the_Rock'},
  ],
  evidenceNote: 'Draft case. Dates and broad context are sourced. Your role and consequences are imagined. The artwork is a placeholder from the Cairo episode and does not depict Jerusalem. Specialist review and reading of the inscriptions themselves remain future work.',
};
