import {cairo969} from './cairo969';
import type {Episode, UpcomingEpisode} from './types';

export type {Episode, Source, UpcomingEpisode} from './types';

/** All playable episodes, in journey order. The first is selected for new players. */
export const episodes: Episode[] = [cairo969];

/**
 * Episodes shown on the Journey tab as "coming soon", after the playable ones.
 * Move an entry into `episodes` once its content file is written.
 */
export const upcoming: UpcomingEpisode[] = [
  {
    id: 'episode-2',
    cardTitle: 'A new city · In research',
    cardBody: 'The next journey will be built around a documented historical dilemma.',
  },
];
