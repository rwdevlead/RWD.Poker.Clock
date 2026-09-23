// This file handles all clock calculations and state changes.
// It uses wall-clock time so the timer never drifts when the device sleeps or tabs change.

import { levelDurationToSeconds } from '../models/level';
import { TimerTickResult } from '../models/timer';
import { TournamentConfig, TournamentState } from '../models/tournament';

// Create the starting clock state for a fresh tournament.
export function createInitialTournamentState(config: TournamentConfig): TournamentState {
  const firstLevel = config.levels[0];
  const initialSeconds = firstLevel ? levelDurationToSeconds(firstLevel.durationMinutes) : 0;

  return {
    status: 'idle',
    currentLevelIndex: 0,
    remainingSeconds: initialSeconds,
    totalElapsedSeconds: 0,
    targetEndTimeMs: null,
    lastTickMs: null,
  };
}

// Start the tournament clock from an idle state.
export function startTimer(state: TournamentState, nowMs: number): TournamentState {
  if (state.status === 'running') {
    return state;
  }

  // Calculate the future moment when this round will end.
  const targetEndTimeMs = nowMs + state.remainingSeconds * 1000;

  return {
    ...state,
    status: 'running',
    targetEndTimeMs,
    lastTickMs: nowMs,
  };
}

// Pause the running tournament clock and freeze remaining time.
export function pauseTimer(state: TournamentState, nowMs: number): TournamentState {
  if (state.status !== 'running') {
    return state;
  }

  // Compute exact remaining seconds based on the target finish time.
  const targetMs = state.targetEndTimeMs ?? nowMs + state.remainingSeconds * 1000;
  const rawRemainingMs = targetMs - nowMs;
  const remainingSeconds = Math.max(0, Math.ceil(rawRemainingMs / 1000));

  // Add the elapsed delta since the last tick to the total elapsed time.
  const elapsedDelta = state.lastTickMs ? Math.max(0, Math.floor((nowMs - state.lastTickMs) / 1000)) : 0;

  return {
    ...state,
    status: 'paused',
    remainingSeconds,
    totalElapsedSeconds: state.totalElapsedSeconds + elapsedDelta,
    targetEndTimeMs: null,
    lastTickMs: null,
  };
}

// Resume a paused tournament clock.
export function resumeTimer(state: TournamentState, nowMs: number): TournamentState {
  if (state.status !== 'paused' && state.status !== 'idle') {
    return state;
  }

  // Set the new target finish time from right now.
  const targetEndTimeMs = nowMs + state.remainingSeconds * 1000;

  return {
    ...state,
    status: 'running',
    targetEndTimeMs,
    lastTickMs: nowMs,
  };
}

// Process a clock tick and handle level transitions.
export function tickTimer(
  state: TournamentState,
  config: TournamentConfig,
  nowMs: number
): TimerTickResult {
  // If the clock is not actively running, return unchanged.
  if (state.status !== 'running') {
    return {
      state,
      levelChanged: false,
      warningTriggered: false,
      tournamentCompleted: false,
    };
  }

  const targetMs = state.targetEndTimeMs ?? nowMs + state.remainingSeconds * 1000;
  const remainingMs = targetMs - nowMs;
  const currentSeconds = Math.max(0, Math.ceil(remainingMs / 1000));

  // Check if we just crossed the one-minute warning mark.
  const warningTriggered = state.remainingSeconds > 60 && currentSeconds <= 60 && currentSeconds > 0;

  // Track elapsed time since last tick.
  const tickDeltaSeconds = state.lastTickMs ? Math.max(0, Math.floor((nowMs - state.lastTickMs) / 1000)) : 1;
  const newTotalElapsed = state.totalElapsedSeconds + tickDeltaSeconds;

  // Check if the current level has expired.
  if (remainingMs <= 0) {
    const nextIndex = state.currentLevelIndex + 1;

    // Advance to the next level if one exists.
    if (nextIndex < config.levels.length) {
      const nextLevel = config.levels[nextIndex];
      const nextDurationSeconds = levelDurationToSeconds(nextLevel.durationMinutes);

      const nextState: TournamentState = {
        status: 'running',
        currentLevelIndex: nextIndex,
        remainingSeconds: nextDurationSeconds,
        totalElapsedSeconds: newTotalElapsed,
        targetEndTimeMs: nowMs + nextDurationSeconds * 1000,
        lastTickMs: nowMs,
      };

      return {
        state: nextState,
        levelChanged: true,
        warningTriggered: false,
        tournamentCompleted: false,
      };
    }

    // All levels are finished; complete the tournament.
    const completedState: TournamentState = {
      ...state,
      status: 'completed',
      remainingSeconds: 0,
      totalElapsedSeconds: newTotalElapsed,
      targetEndTimeMs: null,
      lastTickMs: null,
    };

    return {
      state: completedState,
      levelChanged: false,
      warningTriggered: false,
      tournamentCompleted: true,
    };
  }

  // Normal tick inside the same level.
  const updatedState: TournamentState = {
    ...state,
    remainingSeconds: currentSeconds,
    totalElapsedSeconds: newTotalElapsed,
    lastTickMs: nowMs,
  };

  return {
    state: updatedState,
    levelChanged: false,
    warningTriggered,
    tournamentCompleted: false,
  };
}

// Adjust remaining time up or down by a set number of seconds (e.g. +60 or -60).
export function adjustRemainingSeconds(
  state: TournamentState,
  deltaSeconds: number,
  nowMs: number
): TournamentState {
  const newRemaining = Math.max(0, state.remainingSeconds + deltaSeconds);

  if (state.status === 'running') {
    return {
      ...state,
      remainingSeconds: newRemaining,
      targetEndTimeMs: nowMs + newRemaining * 1000,
      lastTickMs: nowMs,
    };
  }

  return {
    ...state,
    remainingSeconds: newRemaining,
  };
}

// Jump forward to the next level immediately.
export function advanceToNextLevel(
  state: TournamentState,
  config: TournamentConfig,
  nowMs: number
): TournamentState {
  const nextIndex = state.currentLevelIndex + 1;

  if (nextIndex >= config.levels.length) {
    return {
      ...state,
      status: 'completed',
      remainingSeconds: 0,
      targetEndTimeMs: null,
      lastTickMs: null,
    };
  }

  const nextLevel = config.levels[nextIndex];
  const nextSeconds = levelDurationToSeconds(nextLevel.durationMinutes);

  return {
    ...state,
    currentLevelIndex: nextIndex,
    remainingSeconds: nextSeconds,
    targetEndTimeMs: state.status === 'running' ? nowMs + nextSeconds * 1000 : null,
    lastTickMs: state.status === 'running' ? nowMs : null,
  };
}

// Jump back to the previous level or restart the current level.
export function rewindToPreviousLevel(
  state: TournamentState,
  config: TournamentConfig,
  nowMs: number
): TournamentState {
  const currentLevel = config.levels[state.currentLevelIndex];
  const fullLevelSeconds = currentLevel ? levelDurationToSeconds(currentLevel.durationMinutes) : 0;

  // If more than 10 seconds into the current round, restart this round.
  const secondsSpentInRound = fullLevelSeconds - state.remainingSeconds;
  if (secondsSpentInRound > 10 || state.currentLevelIndex === 0) {
    return {
      ...state,
      remainingSeconds: fullLevelSeconds,
      targetEndTimeMs: state.status === 'running' ? nowMs + fullLevelSeconds * 1000 : null,
      lastTickMs: state.status === 'running' ? nowMs : null,
    };
  }

  // Otherwise jump back to the previous level.
  const previousIndex = Math.max(0, state.currentLevelIndex - 1);
  const prevLevel = config.levels[previousIndex];
  const prevSeconds = prevLevel ? levelDurationToSeconds(prevLevel.durationMinutes) : 0;

  return {
    ...state,
    currentLevelIndex: previousIndex,
    remainingSeconds: prevSeconds,
    targetEndTimeMs: state.status === 'running' ? nowMs + prevSeconds * 1000 : null,
    lastTickMs: state.status === 'running' ? nowMs : null,
  };
}
