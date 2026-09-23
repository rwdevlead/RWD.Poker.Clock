import { describe, it, expect } from 'vitest';
import {
  createInitialTournamentState,
  startTimer,
  pauseTimer,
  resumeTimer,
  tickTimer,
  adjustRemainingSeconds,
  advanceToNextLevel,
  rewindToPreviousLevel,
} from '../../src/domain/engine/timer-engine';
import { HOME_GAME_PRESET } from '../../src/domain/presets/default-presets';
import { TournamentConfig } from '../../src/domain/models/tournament';

// Mock tournament with 3 quick levels for test predictability.
const TEST_CONFIG: TournamentConfig = {
  id: 'test-tourney',
  name: 'Test Tournament',
  defaultDurationMinutes: 1,
  anteType: 'bigBlindAnte',
  chips: [],
  levels: [
    { id: 'l1', roundNumber: 1, isBreak: false, durationMinutes: 1, smallBlind: 1, bigBlind: 2, ante: 0 },
    { id: 'l2', roundNumber: 2, isBreak: false, durationMinutes: 2, smallBlind: 2, bigBlind: 4, ante: 0 },
    { id: 'l3', isBreak: true, durationMinutes: 1, smallBlind: 0, bigBlind: 0, ante: 0, title: 'Break' },
  ],
};

describe('Timer Engine', () => {
  it('creates initial tournament state properly', () => {
    const state = createInitialTournamentState(TEST_CONFIG);
    expect(state.status).toBe('idle');
    expect(state.currentLevelIndex).toBe(0);
    expect(state.remainingSeconds).toBe(60); // 1 minute = 60s
    expect(state.totalElapsedSeconds).toBe(0);
    expect(state.targetEndTimeMs).toBeNull();
  });

  it('starts the timer and sets the target end time based on wall-clock milliseconds', () => {
    const startMs = 1000000;
    const initial = createInitialTournamentState(TEST_CONFIG);
    const running = startTimer(initial, startMs);

    expect(running.status).toBe('running');
    expect(running.targetEndTimeMs).toBe(startMs + 60 * 1000);
    expect(running.lastTickMs).toBe(startMs);
  });

  it('pauses the timer and freezes remaining time accurately without drift', () => {
    const startMs = 1000000;
    const initial = createInitialTournamentState(TEST_CONFIG);
    const running = startTimer(initial, startMs);

    // Simulate 20 seconds of wall clock elapsed
    const pauseMs = startMs + 20 * 1000;
    const paused = pauseTimer(running, pauseMs);

    expect(paused.status).toBe('paused');
    expect(paused.remainingSeconds).toBe(40);
    expect(paused.targetEndTimeMs).toBeNull();
  });

  it('resumes a paused timer with fresh target end time', () => {
    const startMs = 1000000;
    const initial = createInitialTournamentState(TEST_CONFIG);
    const running = startTimer(initial, startMs);
    const paused = pauseTimer(running, startMs + 20 * 1000);

    // Resume 5 minutes later (user took a break)
    const resumeMs = startMs + 300 * 1000;
    const resumed = resumeTimer(paused, resumeMs);

    expect(resumed.status).toBe('running');
    expect(resumed.remainingSeconds).toBe(40);
    expect(resumed.targetEndTimeMs).toBe(resumeMs + 40 * 1000);
  });

  it('ticks normally and triggers 60s warning when crossed', () => {
    const startMs = 1000000;
    // Start with 65 seconds
    const customConfig: TournamentConfig = {
      ...TEST_CONFIG,
      levels: [{ id: 'l1', isBreak: false, durationMinutes: 1.1, smallBlind: 1, bigBlind: 2, ante: 0 }],
    };
    const initial = createInitialTournamentState(customConfig);
    const running = startTimer(initial, startMs);

    // Tick at 10 seconds later (from 66s down to 56s)
    const tickResult = tickTimer(running, customConfig, startMs + 10 * 1000);

    expect(tickResult.warningTriggered).toBe(true);
    expect(tickResult.levelChanged).toBe(false);
    expect(tickResult.state.remainingSeconds).toBe(56);
  });

  it('automatically advances to the next level when time expires', () => {
    const startMs = 1000000;
    const initial = createInitialTournamentState(TEST_CONFIG);
    const running = startTimer(initial, startMs);

    // Advance time past the 60s level duration
    const expiredMs = startMs + 61 * 1000;
    const tickResult = tickTimer(running, TEST_CONFIG, expiredMs);

    expect(tickResult.levelChanged).toBe(true);
    expect(tickResult.state.currentLevelIndex).toBe(1);
    expect(tickResult.state.remainingSeconds).toBe(120); // Level 2 is 2 minutes (120s)
    expect(tickResult.state.status).toBe('running');
  });

  it('completes the tournament when the last level expires', () => {
    const startMs = 1000000;
    const singleLevelConfig: TournamentConfig = {
      ...TEST_CONFIG,
      levels: [{ id: 'l1', isBreak: false, durationMinutes: 1, smallBlind: 1, bigBlind: 2, ante: 0 }],
    };
    const initial = createInitialTournamentState(singleLevelConfig);
    const running = startTimer(initial, startMs);

    const expiredMs = startMs + 65 * 1000;
    const tickResult = tickTimer(running, singleLevelConfig, expiredMs);

    expect(tickResult.tournamentCompleted).toBe(true);
    expect(tickResult.state.status).toBe('completed');
    expect(tickResult.state.remainingSeconds).toBe(0);
  });

  it('allows manual adjustment of remaining seconds', () => {
    const startMs = 1000000;
    const initial = createInitialTournamentState(TEST_CONFIG);
    const running = startTimer(initial, startMs);

    // Add 60 seconds
    const adjustedPlus = adjustRemainingSeconds(running, 60, startMs);
    expect(adjustedPlus.remainingSeconds).toBe(120);
    expect(adjustedPlus.targetEndTimeMs).toBe(startMs + 120 * 1000);

    // Subtract 30 seconds
    const adjustedMinus = adjustRemainingSeconds(adjustedPlus, -30, startMs);
    expect(adjustedMinus.remainingSeconds).toBe(90);
  });

  it('skips to next and rewinds to previous levels correctly', () => {
    const startMs = 1000000;
    const initial = createInitialTournamentState(TEST_CONFIG);
    const running = startTimer(initial, startMs);

    // Skip to next level (Level 2)
    const nextLevelState = advanceToNextLevel(running, TEST_CONFIG, startMs);
    expect(nextLevelState.currentLevelIndex).toBe(1);
    expect(nextLevelState.remainingSeconds).toBe(120);

    // Rewind back to Level 1 (since 0 seconds spent in Level 2)
    const prevLevelState = rewindToPreviousLevel(nextLevelState, TEST_CONFIG, startMs);
    expect(prevLevelState.currentLevelIndex).toBe(0);
    expect(prevLevelState.remainingSeconds).toBe(60);
  });

  it('initializes the user home game preset with proper micro chip values', () => {
    const homeState = createInitialTournamentState(HOME_GAME_PRESET);
    expect(homeState.remainingSeconds).toBe(15 * 60);
    expect(HOME_GAME_PRESET.chips).toHaveLength(6);
    expect(HOME_GAME_PRESET.chips[0].value).toBe(1);
    expect(HOME_GAME_PRESET.chips[1].value).toBe(5);
    expect(HOME_GAME_PRESET.chips[2].value).toBe(10);
    expect(HOME_GAME_PRESET.chips[3].value).toBe(25);
    expect(HOME_GAME_PRESET.chips[4].value).toBe(100);
    expect(HOME_GAME_PRESET.chips[5].value).toBe(500);
  });
});
