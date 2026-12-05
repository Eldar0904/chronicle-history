import {baghdad762} from './baghdad762';
import {cairo969} from './cairo969';
import {coinage696} from './coinage696';
import {damascus706} from './damascus706';
import {jerusalem691} from './jerusalem691';
import {records700} from './records700';
import type {Empire, Episode} from './types';

export type {Empire, Episode, Palette, Source} from './types';

/**
 * The periods on the Journey tab, in historical order. Each period's
 * episodes are its cases, numbered within the period only. A period with
 * no episodes shows as "coming soon": add an episode file to open it.
 * Palette colours are inspired by each period's art: a design choice, not a historical claim.
 */
export const empires: Empire[] = [
  {
    id: 'umayyad',
    name: 'Umayyad Caliphate',
    years: '661–750',
    blurb: 'The first great Muslim dynasty, ruling from Damascus. Under ʿAbd al-Malik and his son al-Walīd, the state took on a new Arabic and Islamic face.',
    palette: {tile: '#1d5c4a', ink: '#f6ecd2', accent: '#d9b45a', strong: '#1d5c4a', onStrong: '#f6ecd2', pattern: 'star'},
    episodes: [jerusalem691, coinage696, records700, damascus706],
  },
  {
    id: 'abbasid',
    name: 'Abbasid Caliphate',
    years: '750–1258',
    blurb: 'The Abbasids overthrew the Umayyads in 750 and moved the centre of power to Iraq, where al-Manṣūr founded Baghdad.',
    palette: {tile: '#262422', ink: '#efe2bf', accent: '#c9a45c', strong: '#262422', onStrong: '#efe2bf', pattern: 'diamond'},
    episodes: [baghdad762],
  },
  {
    id: 'fatimid',
    name: 'Fatimid Caliphate',
    years: '909–1171',
    blurb: 'A Shiʿi caliphate that rose in North Africa, took Egypt and founded Cairo in 969.',
    palette: {tile: '#eef3ec', ink: '#174a3c', accent: '#2f7a62', strong: '#174a3c', onStrong: '#eef3ec', pattern: 'ring'},
    episodes: [cairo969],
  },
  {id: 'seljuk', name: 'Seljuk Empire', years: '1037–1194', blurb: '', palette: {tile: '#1f6f74', ink: '#f4ead6', accent: '#8fd3cf', strong: '#1f6f74', onStrong: '#f4ead6', pattern: 'star'}, episodes: []},
  {id: 'ayyubid', name: 'Ayyubid Sultanate', years: '1171–1260', blurb: '', palette: {tile: '#c99a45', ink: '#2b1d0e', accent: '#7a5520', strong: '#7a5520', onStrong: '#fbf3e4', pattern: 'diamond'}, episodes: []},
  {id: 'mamluk', name: 'Mamluk Sultanate', years: '1250–1517', blurb: '', palette: {tile: '#3a3f4a', ink: '#f1e7d2', accent: '#d0b07a', strong: '#3a3f4a', onStrong: '#f1e7d2', pattern: 'ring'}, episodes: []},
  {id: 'ottoman', name: 'Ottoman Empire', years: 'c. 1300–1922', blurb: '', palette: {tile: '#1f4f8f', ink: '#f5efe3', accent: '#e0665a', strong: '#1f4f8f', onStrong: '#f5efe3', pattern: 'star'}, episodes: []},
];

/** Every playable case. The first is selected for new players. */
export const episodes: Episode[] = empires.flatMap(m => m.episodes);

/** Players who saved before the episode picker existed were playing this one. */
export const legacyEpisode: Episode = cairo969;

/**
 * The landing page's signup section (eldar0904.github.io). Shown at the end of every debrief.
 * The query only names where the visit came from (the app and the episode),
 * never anything about the player.
 */
export const waitlistUrl = (episodeId: string) =>
  `https://eldar0904.github.io/?utm_source=chronicle-app&utm_medium=debrief&utm_campaign=${encodeURIComponent(episodeId)}#early-access`;
