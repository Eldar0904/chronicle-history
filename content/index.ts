import {baghdad762} from './baghdad762';
import {cairo969} from './cairo969';
import {coinage696} from './coinage696';
import {damascus706} from './damascus706';
import {jerusalem691} from './jerusalem691';
import {records700} from './records700';
import type {Era, Episode, Palette, Power, World} from './types';

export type {Episode, Era, Palette, Power, Region, Source, World} from './types';

/**
 * Everything players can choose on the Journey tab:
 * world → era → power → case.
 *
 * To add a case: write an episode file, give it a `year` and a `region`, and
 * add it to its power's `episodes`. The app lists it under the era its year
 * falls in. To add a power, add an entry with its dates and regions: it shows
 * as "coming soon" in every era it overlaps until it has a case there. To add
 * a world, give it eras, regions and powers of its own.
 *
 * Each power's `years` label follows Encyclopaedia Britannica (checked
 * December 2026); where Britannica gives only centuries, the label does too,
 * and `start`/`end` are approximate years used only to place the power in
 * eras. Era boundaries are a way to browse, not a historical claim.
 * Palette colours are inspired by each period's art: a design choice, not a historical claim.
 */

/** Look for a coming-soon power that has no palette of its own yet. */
const SOON: Palette = {tile: '#e7dfcf', ink: '#3d3a33', accent: '#a8916a', strong: '#3d3a33', onStrong: '#fbf8f2', pattern: 'star'};

const islamic: World = {
  id: 'islamic',
  name: 'The Islamic world',
  blurb: 'Caliphates, sultanates and empires from the 7th century to the 20th, from al-Andalus to South Asia.',
  palette: SOON,
  eras: [
    {id: 'first-caliphates', name: 'The first caliphates', start: 610, end: 750, blurb: 'From the first Muslim community to an empire ruled from Damascus.'},
    {id: 'abbasid-age', name: 'The Abbasid age and its rivals', start: 750, end: 1050, blurb: 'Baghdad becomes a great capital, while rival caliphs rule in Córdoba and Cairo.'},
    {id: 'turks-crusaders', name: 'Turks, Crusaders and Berber empires', start: 1050, end: 1250, blurb: 'Turkish dynasties take power in the east, Crusader states appear in the Levant and Berber empires rule the west.'},
    {id: 'after-mongols', name: 'After the Mongols', start: 1250, end: 1500, blurb: 'The Mongols take Baghdad in 1258. New powers rise from Cairo to Delhi and across West Africa.'},
    {id: 'gunpowder', name: 'The gunpowder empires', start: 1500, end: 1800, blurb: 'Three great empires, Ottoman, Safavid and Mughal, rule much of the Muslim world.'},
    {id: 'reform', name: 'Reform and the end of empire', start: 1800, end: 1924, blurb: 'Reform, European expansion and the last years of the Ottoman Empire.'},
  ],
  regions: [
    {id: 'arabia-levant', name: 'Arabia and the Levant'},
    {id: 'iraq-iran', name: 'Iraq and Iran'},
    {id: 'egypt-maghreb', name: 'Egypt and North Africa'},
    {id: 'andalus', name: 'al-Andalus'},
    {id: 'anatolia-balkans', name: 'Anatolia and the Balkans'},
    {id: 'central-asia', name: 'Central Asia'},
    {id: 'south-asia', name: 'South Asia'},
    {id: 'west-africa', name: 'West Africa'},
  ],
  powers: [
    {id: 'rashidun', name: 'Rashidun Caliphate', start: 632, end: 661, years: '632–661', regions: ['arabia-levant', 'iraq-iran', 'egypt-maghreb'], blurb: '', episodes: []},
    {
      id: 'umayyad',
      name: 'Umayyad Caliphate',
      start: 661, end: 750, years: '661–750',
      regions: ['arabia-levant', 'iraq-iran', 'egypt-maghreb', 'andalus', 'central-asia'],
      blurb: 'The first great Muslim dynasty, ruling from Damascus. Under ʿAbd al-Malik and his son al-Walīd, the state took on a new Arabic and Islamic face.',
      palette: {tile: '#1d5c4a', ink: '#f6ecd2', accent: '#d9b45a', strong: '#1d5c4a', onStrong: '#f6ecd2', pattern: 'star'},
      episodes: [jerusalem691, coinage696, records700, damascus706],
    },
    {
      id: 'abbasid',
      name: 'Abbasid Caliphate',
      start: 750, end: 1258, years: '750–1258',
      regions: ['iraq-iran', 'arabia-levant', 'egypt-maghreb', 'central-asia'],
      blurb: 'The Abbasids overthrew the Umayyads in 750 and moved the centre of power to Iraq, where al-Manṣūr founded Baghdad.',
      palette: {tile: '#262422', ink: '#efe2bf', accent: '#c9a45c', strong: '#262422', onStrong: '#efe2bf', pattern: 'diamond'},
      episodes: [baghdad762],
    },
    {id: 'cordoba', name: 'Umayyads of Córdoba', start: 756, end: 1031, years: '756–1031', regions: ['andalus'], blurb: '', episodes: []},
    {id: 'samanid', name: 'Samanid dynasty', start: 819, end: 999, years: '819–999', regions: ['central-asia', 'iraq-iran'], blurb: '', episodes: []},
    {
      id: 'fatimid',
      name: 'Fatimid Caliphate',
      start: 909, end: 1171, years: '909–1171',
      regions: ['egypt-maghreb', 'arabia-levant'],
      blurb: 'A Shiʿi caliphate that rose in North Africa, took Egypt and founded Cairo in 969.',
      palette: {tile: '#eef3ec', ink: '#174a3c', accent: '#2f7a62', strong: '#174a3c', onStrong: '#eef3ec', pattern: 'ring'},
      episodes: [cairo969],
    },
    {id: 'buyid', name: 'Buyid dynasty', start: 945, end: 1055, years: '945–1055', regions: ['iraq-iran'], blurb: '', episodes: []},
    {id: 'seljuk', name: 'Seljuk Empire', start: 1037, end: 1194, years: '11th–12th century', regions: ['iraq-iran', 'central-asia', 'arabia-levant'], blurb: '', palette: {tile: '#1f6f74', ink: '#f4ead6', accent: '#8fd3cf', strong: '#1f6f74', onStrong: '#f4ead6', pattern: 'star'}, episodes: []},
    {id: 'almoravid', name: 'Almoravid dynasty', start: 1054, end: 1147, years: '1054–1147', regions: ['egypt-maghreb', 'andalus'], blurb: '', episodes: []},
    {id: 'almohad', name: 'Almohad Caliphate', start: 1130, end: 1269, years: '1130–1269', regions: ['egypt-maghreb', 'andalus'], blurb: '', episodes: []},
    {id: 'ghurid', name: 'Ghurid dynasty', start: 1148, end: 1215, years: 'mid-12th–early 13th century', regions: ['central-asia', 'south-asia'], blurb: '', episodes: []},
    {id: 'ayyubid', name: 'Ayyubid Sultanate', start: 1171, end: 1260, years: 'late 12th–early 13th century', regions: ['egypt-maghreb', 'arabia-levant'], blurb: '', palette: {tile: '#c99a45', ink: '#2b1d0e', accent: '#7a5520', strong: '#7a5520', onStrong: '#fbf3e4', pattern: 'diamond'}, episodes: []},
    {id: 'delhi', name: 'Delhi Sultanate', start: 1206, end: 1526, years: '13th–16th century', regions: ['south-asia'], blurb: '', episodes: []},
    {id: 'nasrid', name: 'Nasrid Granada', start: 1238, end: 1492, years: '1238–1492', regions: ['andalus'], blurb: '', episodes: []},
    {id: 'mali', name: 'Mali Empire', start: 1235, end: 1600, years: 'c. 1235–16th century', regions: ['west-africa'], blurb: '', episodes: []},
    {id: 'mamluk', name: 'Mamluk Sultanate', start: 1250, end: 1517, years: '1250–1517', regions: ['egypt-maghreb', 'arabia-levant'], blurb: '', palette: {tile: '#3a3f4a', ink: '#f1e7d2', accent: '#d0b07a', strong: '#3a3f4a', onStrong: '#f1e7d2', pattern: 'ring'}, episodes: []},
    {id: 'ilkhanate', name: 'Ilkhanate', start: 1256, end: 1335, years: '1256–1335', regions: ['iraq-iran', 'anatolia-balkans'], blurb: '', episodes: []},
    {id: 'ottoman', name: 'Ottoman Empire', start: 1300, end: 1922, years: 'c. 1300–1922', regions: ['anatolia-balkans', 'arabia-levant', 'egypt-maghreb', 'iraq-iran'], blurb: '', palette: {tile: '#1f4f8f', ink: '#f5efe3', accent: '#e0665a', strong: '#1f4f8f', onStrong: '#f5efe3', pattern: 'star'}, episodes: []},
    {id: 'timurid', name: 'Timurid Empire', start: 1370, end: 1507, years: '15th–16th century', regions: ['central-asia', 'iraq-iran'], blurb: '', episodes: []},
    {id: 'songhay', name: 'Songhay Empire', start: 1464, end: 1591, years: '15th–16th century', regions: ['west-africa'], blurb: '', episodes: []},
    {id: 'safavid', name: 'Safavid Empire', start: 1501, end: 1736, years: '1501–1736', regions: ['iraq-iran'], blurb: '', episodes: []},
    {id: 'mughal', name: 'Mughal Empire', start: 1526, end: 1857, years: '1526–1857', regions: ['south-asia'], blurb: '', episodes: []},
    {id: 'qajar', name: 'Qajar Iran', start: 1794, end: 1925, years: '1794–1925', regions: ['iraq-iran'], blurb: '', episodes: []},
    {id: 'muhammad-ali', name: 'Egypt under Muhammad Ali’s dynasty', start: 1805, end: 1953, years: '1805–1953', regions: ['egypt-maghreb'], blurb: '', episodes: []},
  ],
};

/** A world that is listed but has no eras or powers yet. */
const soonWorld = (id: string, name: string): World => ({id, name, blurb: '', palette: SOON, eras: [], regions: [], powers: []});

/** The worlds on the Journey tab. Only worlds with at least one case can be opened. */
export const worlds: World[] = [
  islamic,
  soonWorld('byzantium', 'Byzantium'),
  soonWorld('china', 'Imperial China'),
  soonWorld('europe', 'Medieval Europe'),
  soonWorld('africa', 'African kingdoms'),
  soonWorld('americas', 'The Americas'),
];

/** Every playable case. The first is selected for new players. */
export const episodes: Episode[] = worlds.flatMap(w => w.powers.flatMap(m => m.episodes));

/** A power is listed in an era it overlaps by at least this many years (or for its whole span, if shorter). */
const MIN_OVERLAP = 20;

export const isOpen = (w: World) => w.powers.some(m => m.episodes.length > 0);

/** The powers listed in an era, in order of their start year. */
export const powersIn = (w: World, e: Era): Power[] =>
  w.powers.filter(m => Math.min(m.end, e.end) - Math.max(m.start, e.start) >= Math.min(MIN_OVERLAP, m.end - m.start));

/** The era a year falls in; years past the last era fall in the last one. */
export const eraOf = (w: World, year: number): Era =>
  w.eras.find(e => year >= e.start && year < e.end) ?? w.eras[w.eras.length - 1];

/** A power's cases in one era. */
export const casesIn = (w: World, m: Power, e: Era): Episode[] => m.episodes.filter(x => eraOf(w, x.year) === e);

export const paletteOf = (w: World, m: Power): Palette => m.palette ?? w.palette;

/** Where a case sits: its world, power and era. */
export function placeOf(ep: Episode): {world: World; power: Power; era: Era} {
  for (const world of worlds) for (const power of world.powers) if (power.episodes.includes(ep)) return {world, power, era: eraOf(world, ep.year)};
  throw new Error(`Case ${ep.id} is not in any power`);
}

/** Catches content mistakes while developing: a case outside its power's dates or era, or an unknown region. */
if (__DEV__) {
  for (const w of worlds) {
    const regions = new Set(w.regions.map(r => r.id));
    for (const m of w.powers) {
      for (const r of m.regions) if (!regions.has(r)) console.warn(`${m.id}: unknown region ${r}`);
      for (const x of m.episodes) {
        if (!regions.has(x.region)) console.warn(`${x.id}: unknown region ${x.region}`);
        if (x.year < m.start || x.year > m.end) console.warn(`${x.id}: year ${x.year} is outside ${m.name} (${m.years})`);
        if (!powersIn(w, eraOf(w, x.year)).includes(m)) console.warn(`${x.id}: ${m.name} is not listed in the era of ${x.year}`);
      }
    }
  }
}

/** Players who saved before the episode picker existed were playing this one. */
export const legacyEpisode: Episode = cairo969;

/**
 * The landing page's signup section (eldar0904.github.io). Shown at the end of every debrief.
 * The query only names where the visit came from (the app and the episode),
 * never anything about the player.
 */
export const waitlistUrl = (episodeId: string) =>
  `https://eldar0904.github.io/?utm_source=chronicle-app&utm_medium=debrief&utm_campaign=${encodeURIComponent(episodeId)}#early-access`;
