// This file defines tournament round levels and breaks.

// Represents a single level in the tournament, which can be active play or a break.
export interface TournamentLevel {
  // Unique identifier for this level entry.
  id: string;

  // The sequential round number shown to players, like Level 1 or Level 2.
  // Breaks do not increment or show a round number.
  roundNumber?: number;

  // True if this period is a scheduled player break.
  isBreak: boolean;

  // How long this level lasts in whole or fractional minutes.
  durationMinutes: number;

  // Small blind bet amount. Set to zero during breaks.
  smallBlind: number;

  // Big blind bet amount. Set to zero during breaks.
  bigBlind: number;

  // Optional ante amount paid by the table or big blind. Zero if none.
  ante: number;

  // Optional custom title, like "Dinner Break" or "Final Table".
  title?: string;
}

// Convert a level's duration in minutes to seconds for the timer.
export function levelDurationToSeconds(durationMinutes: number): number {
  return Math.max(1, Math.round(durationMinutes * 60));
}
