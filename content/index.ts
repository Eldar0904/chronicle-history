import {cairo969} from './cairo969';
import type {Episode} from './types';

export type {Episode} from './types';

/** All playable episodes, in journey order. */
export const episodes: Episode[] = [cairo969];

/** The episode the app currently plays. */
export const currentEpisode = episodes[0];
