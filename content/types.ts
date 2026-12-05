import type {ImageSourcePropType} from 'react-native';

/**
 * Content model for one Chronicle episode and its city.
 *
 * Every episode follows the same seven screens:
 *   0 intro → 1 perspectives → 2 budget → 3 recommendation →
 *   4 imagined outcome → 5 history quiz → 6 debrief
 * The app renders the screens; an episode file supplies only the words,
 * numbers and sources. To add a new episode, copy cairo969.ts and edit it.
 */

export type Source = {name: string; url: string};

export type CityStory = {
  /** Place name shown on the map pin and as the story kicker. */
  place: string;
  /** Short story title. */
  title: string;
  body: string;
};

export type Perspective = {title: string; body: string};

export type Recommendation = {
  label: string;
  /** Imagined consequence shown after the player picks this option. */
  outcome: string;
};

export type QuizOption = {text: string; correct?: boolean};

export type Episode = {
  /** Stable id; also used in the device storage key. */
  id: string;
  /** Header badge, e.g. "CAIRO · 969". */
  badge: string;
  /** Short chapter name used in kickers, e.g. "THE FOUNDING". */
  chapter: string;
  /** Title of the case card on the Journey tab, e.g. "The founding · 969 CE". */
  cardTitle: string;
  cardBody: string;
  /** Scene artwork. Leave out until real artwork of this place exists: the app shows the period's pattern tile instead. */
  art?: ImageSourcePropType;
  hero: {title: string; body: string};

  /** One title per screen (7 entries) shown over the scene artwork. */
  sceneTitles: [string, string, string, string, string, string, string];

  intro: {heading: string; body: string; note: string; cta: string};

  perspectives: {
    heading: string;
    body: string;
    items: Perspective[];
    note: string;
    cta: string;
  };

  budget: {
    heading: string;
    body: string;
    total: number;
    start: number;
    min: number;
    max: number;
    step: number;
    /** What the adjustable amount pays for. */
    primaryLabel: string;
    /** Short form for the debrief summary, e.g. "works". */
    primaryShort: string;
    /** What the remainder pays for. */
    secondaryLabel: string;
    /** Heading form of the remainder, e.g. "Supplies & connections". */
    secondaryTitle: string;
    /** Note when the primary share is at or above highAt. */
    highNote: string;
    /** Note when the primary share is at or below lowAt. */
    lowNote: string;
    balancedNote: string;
    highAt: number;
    lowAt: number;
    disclaimer: string;
    cta: string;
  };

  recommendation: {heading: string; body: string; options: Recommendation[]; cta: string};

  outcome: {note: string; cta: string};

  quiz: {
    heading: string;
    options: QuizOption[];
    rightFeedback: string;
    wrongFeedback: string;
  };

  debrief: {
    heading: string;
    paragraphs: string[];
    reflection: string;
  };

  city: {
    name: string;
    stories: CityStory[];
    exploreNote: string;
  };

  sources: Source[];
  evidenceNote: string;
};

/**
 * A period players can choose on the Journey tab. Its episodes are shown as
 * numbered cases within the period, never as a sequence across periods.
 * A period with no episodes is listed as "coming soon".
 */
export type Empire = {
  id: string;
  name: string;
  /** Shown beside the name, e.g. "661–750". */
  years: string;
  /** One or two sentences shown when the period is open. Empty for "coming soon". */
  blurb: string;
  /** Colours and pattern for the period's tile and for the app while one of its cases is selected. */
  palette: Palette;
  /** Playable cases, in historical order. Empty for "coming soon". */
  episodes: Episode[];
};

/**
 * A period's look. The colours are inspired by the period's art and are a
 * design choice, not a historical claim. All values are 6-digit hex.
 */
export type Palette = {
  /** Tile background. */
  tile: string;
  /** Text on the tile. */
  ink: string;
  /** Pattern lines and kickers on the tile. */
  accent: string;
  /** Buttons, selection and progress on the light page. */
  strong: string;
  /** Text on `strong`. */
  onStrong: string;
  /** Decorative lattice drawn on the tile. */
  pattern: 'star' | 'diamond' | 'ring';
};
