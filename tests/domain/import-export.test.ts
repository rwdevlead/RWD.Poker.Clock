import { describe, it, expect } from 'vitest';
import { serializeTournamentConfig } from '../../src/domain/validation/export';
import { parseAndValidateTournamentJson } from '../../src/domain/validation/import';
import { HOME_GAME_PRESET } from '../../src/domain/presets/default-presets';

describe('Tournament Import & Export', () => {
  it('serializes a tournament config into a valid JSON string with version metadata', () => {
    const jsonString = serializeTournamentConfig(HOME_GAME_PRESET);
    expect(jsonString).toBeTypeOf('string');

    const parsed = JSON.parse(jsonString);
    expect(parsed.schemaVersion).toBe(1);
    expect(parsed.exportedAt).toBeDefined();
    expect(parsed.tournament.name).toBe(HOME_GAME_PRESET.name);
    expect(parsed.tournament.chips).toHaveLength(6);
  });

  it('successfully imports and validates a properly formatted exported JSON file', () => {
    const jsonString = serializeTournamentConfig(HOME_GAME_PRESET);
    const result = parseAndValidateTournamentJson(jsonString);

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.config.name).toBe('Home Game Standard');
      expect(result.config.chips).toHaveLength(6);
      expect(result.config.levels.length).toBeGreaterThan(0);
      expect(result.config.chips[0].value).toBe(1);
    }
  });

  it('rejects malformed non-JSON text gracefully', () => {
    const result = parseAndValidateTournamentJson('THIS IS NOT JSON');
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('Not valid JSON');
    }
  });

  it('rejects tournament with empty levels list', () => {
    const emptyConfig = {
      ...HOME_GAME_PRESET,
      levels: [],
    };
    const jsonString = JSON.stringify({ tournament: emptyConfig });
    const result = parseAndValidateTournamentJson(jsonString);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('must contain at least one level');
    }
  });

  it('rejects invalid chip colors', () => {
    const badChipConfig = {
      ...HOME_GAME_PRESET,
      chips: [{ id: 'bad-1', value: 5, colorHex: 'not-a-color', isActive: true }],
    };
    const jsonString = JSON.stringify({ tournament: badChipConfig });
    const result = parseAndValidateTournamentJson(jsonString);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('invalid hex color');
    }
  });

  it('rejects invalid chip value (zero or negative)', () => {
    const badChipConfig = {
      ...HOME_GAME_PRESET,
      chips: [{ id: 'bad-1', value: -10, colorHex: '#FFFFFF', isActive: true }],
    };
    const jsonString = JSON.stringify({ tournament: badChipConfig });
    const result = parseAndValidateTournamentJson(jsonString);

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error).toContain('positive number value');
    }
  });
});
