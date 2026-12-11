// This file contains default tournament templates for quick setup.

import { TournamentConfig } from '../models/tournament';
import { HOME_GAME_CHIP_PRESET, STANDARD_TOURNAMENT_CHIP_PRESET } from './default-chips';

// Home game tournament structure configured for micro-stakes chips (1, 5, 10, 25, 100, 500).
export const HOME_GAME_PRESET: TournamentConfig = {
  id: 'preset-home-game',
  name: 'Home Game Standard',
  defaultDurationMinutes: 15,
  anteType: 'bigBlindAnte',
  chips: HOME_GAME_CHIP_PRESET.map((chip) => ({ ...chip })),
  levels: [
    { id: 'hg-1', roundNumber: 1, isBreak: false, durationMinutes: 15, smallBlind: 1, bigBlind: 2, ante: 0 },
    { id: 'hg-2', roundNumber: 2, isBreak: false, durationMinutes: 15, smallBlind: 2, bigBlind: 4, ante: 0 },
    { id: 'hg-3', roundNumber: 3, isBreak: false, durationMinutes: 15, smallBlind: 3, bigBlind: 6, ante: 0 },
    { id: 'hg-4', roundNumber: 4, isBreak: false, durationMinutes: 15, smallBlind: 5, bigBlind: 10, ante: 0 },
    { id: 'hg-5', roundNumber: 5, isBreak: false, durationMinutes: 15, smallBlind: 10, bigBlind: 20, ante: 20 },
    { id: 'hg-b1', isBreak: true, durationMinutes: 10, smallBlind: 0, bigBlind: 0, ante: 0, title: 'Break (10 min)' },
    { id: 'hg-6', roundNumber: 6, isBreak: false, durationMinutes: 15, smallBlind: 15, bigBlind: 30, ante: 30 },
    { id: 'hg-7', roundNumber: 7, isBreak: false, durationMinutes: 15, smallBlind: 25, bigBlind: 50, ante: 50 },
    { id: 'hg-8', roundNumber: 8, isBreak: false, durationMinutes: 15, smallBlind: 50, bigBlind: 100, ante: 100 },
    { id: 'hg-9', roundNumber: 9, isBreak: false, durationMinutes: 15, smallBlind: 75, bigBlind: 150, ante: 150 },
    { id: 'hg-b2', isBreak: true, durationMinutes: 10, smallBlind: 0, bigBlind: 0, ante: 0, title: 'Break (10 min)' },
    { id: 'hg-10', roundNumber: 10, isBreak: false, durationMinutes: 15, smallBlind: 100, bigBlind: 200, ante: 200 },
    { id: 'hg-11', roundNumber: 11, isBreak: false, durationMinutes: 15, smallBlind: 150, bigBlind: 300, ante: 300 },
    { id: 'hg-12', roundNumber: 12, isBreak: false, durationMinutes: 15, smallBlind: 250, bigBlind: 500, ante: 500 },
  ],
};

// Standard casino and club tournament structure starting at 25 / 50 blinds.
export const CASINO_STANDARD_PRESET: TournamentConfig = {
  id: 'preset-casino-standard',
  name: 'Club Regular (20 min)',
  defaultDurationMinutes: 20,
  anteType: 'bigBlindAnte',
  chips: STANDARD_TOURNAMENT_CHIP_PRESET.map((chip) => ({ ...chip })),
  levels: [
    { id: 'cs-1', roundNumber: 1, isBreak: false, durationMinutes: 20, smallBlind: 25, bigBlind: 50, ante: 0 },
    { id: 'cs-2', roundNumber: 2, isBreak: false, durationMinutes: 20, smallBlind: 50, bigBlind: 100, ante: 0 },
    { id: 'cs-3', roundNumber: 3, isBreak: false, durationMinutes: 20, smallBlind: 75, bigBlind: 150, ante: 150 },
    { id: 'cs-4', roundNumber: 4, isBreak: false, durationMinutes: 20, smallBlind: 100, bigBlind: 200, ante: 200 },
    { id: 'cs-b1', isBreak: true, durationMinutes: 15, smallBlind: 0, bigBlind: 0, ante: 0, title: 'Break & Chip Race' },
    { id: 'cs-5', roundNumber: 5, isBreak: false, durationMinutes: 20, smallBlind: 150, bigBlind: 300, ante: 300 },
    { id: 'cs-6', roundNumber: 6, isBreak: false, durationMinutes: 20, smallBlind: 200, bigBlind: 400, ante: 400 },
    { id: 'cs-7', roundNumber: 7, isBreak: false, durationMinutes: 20, smallBlind: 300, bigBlind: 600, ante: 600 },
    { id: 'cs-8', roundNumber: 8, isBreak: false, durationMinutes: 20, smallBlind: 400, bigBlind: 800, ante: 800 },
    { id: 'cs-b2', isBreak: true, durationMinutes: 10, smallBlind: 0, bigBlind: 0, ante: 0, title: 'Break (10 min)' },
    { id: 'cs-9', roundNumber: 9, isBreak: false, durationMinutes: 20, smallBlind: 500, bigBlind: 1000, ante: 1000 },
    { id: 'cs-10', roundNumber: 10, isBreak: false, durationMinutes: 20, smallBlind: 700, bigBlind: 1400, ante: 1400 },
    { id: 'cs-11', roundNumber: 11, isBreak: false, durationMinutes: 20, smallBlind: 1000, bigBlind: 2000, ante: 2000 },
  ],
};

// Fast-paced turbo tournament structure with 10 minute rounds.
export const TURBO_PRESET: TournamentConfig = {
  id: 'preset-turbo',
  name: 'Turbo (10 min)',
  defaultDurationMinutes: 10,
  anteType: 'bigBlindAnte',
  chips: STANDARD_TOURNAMENT_CHIP_PRESET.map((chip) => ({ ...chip })),
  levels: [
    { id: 'tb-1', roundNumber: 1, isBreak: false, durationMinutes: 10, smallBlind: 25, bigBlind: 50, ante: 0 },
    { id: 'tb-2', roundNumber: 2, isBreak: false, durationMinutes: 10, smallBlind: 50, bigBlind: 100, ante: 0 },
    { id: 'tb-3', roundNumber: 3, isBreak: false, durationMinutes: 10, smallBlind: 100, bigBlind: 200, ante: 200 },
    { id: 'tb-4', roundNumber: 4, isBreak: false, durationMinutes: 10, smallBlind: 150, bigBlind: 300, ante: 300 },
    { id: 'tb-b1', isBreak: true, durationMinutes: 5, smallBlind: 0, bigBlind: 0, ante: 0, title: 'Quick Break (5 min)' },
    { id: 'tb-5', roundNumber: 5, isBreak: false, durationMinutes: 10, smallBlind: 200, bigBlind: 400, ante: 400 },
    { id: 'tb-6', roundNumber: 6, isBreak: false, durationMinutes: 10, smallBlind: 300, bigBlind: 600, ante: 600 },
    { id: 'tb-7', roundNumber: 7, isBreak: false, durationMinutes: 10, smallBlind: 500, bigBlind: 1000, ante: 1000 },
  ],
};

// All available built-in tournament templates.
export const ALL_DEFAULT_PRESETS: TournamentConfig[] = [
  HOME_GAME_PRESET,
  CASINO_STANDARD_PRESET,
  TURBO_PRESET,
];

// Returns a fresh clone of a preset tournament structure.
export function cloneTournamentConfig(config: TournamentConfig): TournamentConfig {
  return {
    ...config,
    id: `tourney-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    chips: config.chips.map((chip) => ({ ...chip })),
    levels: config.levels.map((level) => ({ ...level })),
  };
}
