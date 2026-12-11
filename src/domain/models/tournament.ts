// This file defines the full tournament structure and its live runtime state.

import { ChipDenomination } from './chip';
import { TournamentLevel } from './level';

// The type of ante rule used in the tournament.
export type AnteType = 'bigBlindAnte' | 'standardAnte' | 'none';

// The configuration settings that describe a tournament before it starts.
export interface TournamentConfig {
  // Unique identifier for the tournament configuration.
  id: string;

  // Name displayed on the screen, like "Friday Home Game".
  name: string;

  // Default duration in minutes applied when adding new levels.
  defaultDurationMinutes: number;

  // Rule style for antes.
  anteType: AnteType;

  // The collection of chips available in this tournament.
  chips: ChipDenomination[];

  // The ordered schedule of blind levels and breaks.
  levels: TournamentLevel[];
}

// Current status of the live tournament timer.
export type TournamentStatus = 'idle' | 'running' | 'paused' | 'completed';

// The live runtime state of an active tournament game.
export interface TournamentState {
  // Which state the timer is currently in.
  status: TournamentStatus;

  // Zero-based index of the currently active level in the levels array.
  currentLevelIndex: number;

  // Seconds remaining in the current active level.
  remainingSeconds: number;

  // Total seconds elapsed across all levels since the tournament first started.
  totalElapsedSeconds: number;

  // The exact wall-clock timestamp in milliseconds when the current round will finish.
  // This is null whenever the clock is paused or not running.
  targetEndTimeMs: number | null;

  // Wall-clock timestamp in milliseconds when the last tick was processed.
  lastTickMs: number | null;
}
