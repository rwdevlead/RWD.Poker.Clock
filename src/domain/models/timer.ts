// This file defines the events and results produced by each clock tick.

import { TournamentState } from './tournament';

// Signals produced when the clock updates each second.
export interface TimerTickResult {
  // The newly computed tournament state.
  state: TournamentState;

  // True if this tick crossed into a brand new level or break.
  levelChanged: boolean;

  // True if this tick crossed the one-minute warning mark.
  warningTriggered: boolean;

  // True if the entire tournament schedule reached the very end.
  tournamentCompleted: boolean;
}

// Format raw seconds into a friendly MM:SS string for the display.
export function formatTimeDisplay(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  const paddedMinutes = String(minutes).padStart(2, '0');
  const paddedSeconds = String(seconds).padStart(2, '0');
  return `${paddedMinutes}:${paddedSeconds}`;
}

// Format total elapsed seconds into a readable string like "1h 24m".
export function formatTotalElapsed(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}
