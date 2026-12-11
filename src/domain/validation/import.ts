// This file validates and imports tournament configuration files.

import { ChipDenomination } from '../models/chip';
import { TournamentLevel } from '../models/level';
import { TournamentConfig } from '../models/tournament';

// The result of an import attempt.
export type ImportResult =
  | { success: true; config: TournamentConfig }
  | { success: false; error: string };

// Check if a string is a valid CSS hex color code like "#FFFFFF" or "#F00".
function isValidHexColor(color: unknown): color is string {
  if (typeof color !== 'string') {
    return false;
  }
  return /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(color.trim());
}

// Validate individual tournament chip items.
function validateChips(chips: unknown): { valid: boolean; error?: string; cleanChips?: ChipDenomination[] } {
  if (!Array.isArray(chips)) {
    return { valid: false, error: 'Tournament chips must be a list.' };
  }

  const cleanChips: ChipDenomination[] = [];
  for (let i = 0; i < chips.length; i++) {
    const chip = chips[i] as Partial<ChipDenomination>;
    if (!chip || typeof chip !== 'object') {
      return { valid: false, error: `Chip #${i + 1} is not a valid object.` };
    }

    if (typeof chip.value !== 'number' || isNaN(chip.value) || chip.value <= 0) {
      return { valid: false, error: `Chip #${i + 1} must have a positive number value.` };
    }

    if (!isValidHexColor(chip.colorHex)) {
      return { valid: false, error: `Chip #${i + 1} has an invalid hex color code.` };
    }

    cleanChips.push({
      id: typeof chip.id === 'string' && chip.id ? chip.id : `chip-${Date.now()}-${i}`,
      label: typeof chip.label === 'string' ? chip.label.trim() : undefined,
      value: chip.value,
      colorHex: chip.colorHex.trim(),
      accentColorHex: isValidHexColor(chip.accentColorHex) ? chip.accentColorHex?.trim() : undefined,
      isActive: Boolean(chip.isActive !== false),
    });
  }

  return { valid: true, cleanChips };
}

// Validate individual tournament level entries.
function validateLevels(levels: unknown): { valid: boolean; error?: string; cleanLevels?: TournamentLevel[] } {
  if (!Array.isArray(levels) || levels.length === 0) {
    return { valid: false, error: 'Tournament must contain at least one level or round.' };
  }

  const cleanLevels: TournamentLevel[] = [];
  let roundCounter = 1;

  for (let i = 0; i < levels.length; i++) {
    const lvl = levels[i] as Partial<TournamentLevel>;
    if (!lvl || typeof lvl !== 'object') {
      return { valid: false, error: `Level #${i + 1} is not a valid object.` };
    }

    if (typeof lvl.durationMinutes !== 'number' || isNaN(lvl.durationMinutes) || lvl.durationMinutes <= 0) {
      return { valid: false, error: `Level #${i + 1} duration must be greater than zero.` };
    }

    const isBreak = Boolean(lvl.isBreak);
    const smallBlind = typeof lvl.smallBlind === 'number' && !isNaN(lvl.smallBlind) ? Math.max(0, lvl.smallBlind) : 0;
    const bigBlind = typeof lvl.bigBlind === 'number' && !isNaN(lvl.bigBlind) ? Math.max(0, lvl.bigBlind) : 0;
    const ante = typeof lvl.ante === 'number' && !isNaN(lvl.ante) ? Math.max(0, lvl.ante) : 0;

    cleanLevels.push({
      id: typeof lvl.id === 'string' && lvl.id ? lvl.id : `lvl-${Date.now()}-${i}`,
      roundNumber: isBreak ? undefined : roundCounter++,
      isBreak,
      durationMinutes: lvl.durationMinutes,
      smallBlind,
      bigBlind,
      ante,
      title: typeof lvl.title === 'string' ? lvl.title.trim() : undefined,
    });
  }

  return { valid: true, cleanLevels };
}

// Parse and validate tournament configuration JSON text.
export function parseAndValidateTournamentJson(rawJson: string): ImportResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { success: false, error: 'Invalid file format: Not valid JSON.' };
  }

  if (!parsed || typeof parsed !== 'object') {
    return { success: false, error: 'Invalid configuration: File is empty or not an object.' };
  }

  // Handle both { tournament: { ... } } wrapped export files and raw TournamentConfig files.
  const rawObj = (parsed as { tournament?: unknown }).tournament ?? parsed;
  if (!rawObj || typeof rawObj !== 'object') {
    return { success: false, error: 'Could not find tournament configuration in file.' };
  }

  const tourneyObj = rawObj as Partial<TournamentConfig>;

  // Validate tournament name.
  const name = typeof tourneyObj.name === 'string' && tourneyObj.name.trim() ? tourneyObj.name.trim() : 'Imported Tournament';

  // Validate chips.
  const chipResult = validateChips(tourneyObj.chips ?? []);
  if (!chipResult.valid || !chipResult.cleanChips) {
    return { success: false, error: chipResult.error ?? 'Invalid chip configuration.' };
  }

  // Validate levels.
  const levelResult = validateLevels(tourneyObj.levels ?? []);
  if (!levelResult.valid || !levelResult.cleanLevels) {
    return { success: false, error: levelResult.error ?? 'Invalid level schedule.' };
  }

  const defaultDuration =
    typeof tourneyObj.defaultDurationMinutes === 'number' && tourneyObj.defaultDurationMinutes > 0
      ? tourneyObj.defaultDurationMinutes
      : levelResult.cleanLevels[0].durationMinutes;

  const anteType =
    tourneyObj.anteType === 'standardAnte' || tourneyObj.anteType === 'none' ? tourneyObj.anteType : 'bigBlindAnte';

  const validConfig: TournamentConfig = {
    id: typeof tourneyObj.id === 'string' && tourneyObj.id ? tourneyObj.id : `imported-${Date.now()}`,
    name,
    defaultDurationMinutes: defaultDuration,
    anteType,
    chips: chipResult.cleanChips,
    levels: levelResult.cleanLevels,
  };

  return { success: true, config: validConfig };
}
