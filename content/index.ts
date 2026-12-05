import {baghdad762} from './baghdad762';
import {cairo969} from './cairo969';
import type {Episode, UpcomingEpisode} from './types';

export type {Episode, Source, UpcomingEpisode} from './types';

/** All playable episodes, in journey order. The first is selected for new players. */
export const episodes: Episode[] = [cairo969, baghdad762];

/**
 * Episodes shown on the Journey tab as "coming soon", after the playable ones.
 * Move an entry into `episodes` once its content file is written.
 */
export const upcoming: UpcomingEpisode[] = [];

/**
 * The landing page's signup section. Shown at the end of every debrief.
 * The query only names where the visit came from (the app and the episode),
 * never anything about the player.
 */
export const waitlistUrl = (episodeId: string) =>
  `https://chronicle-step-into-history.kj9qxdz9s7.chatgpt.site/?utm_source=chronicle-app&utm_medium=debrief&utm_campaign=${encodeURIComponent(episodeId)}#early-access`;
