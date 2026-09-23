// This file sets up the Dexie IndexedDB client database for local persistence.

import Dexie, { type EntityTable } from 'dexie';
import { TournamentConfig, TournamentState } from '../domain/models/tournament';

// Stored record for a saved tournament preset.
export interface SavedPresetRecord {
  id: string;
  name: string;
  updatedAt: string;
  config: TournamentConfig;
}

// Stored record for an active tournament session.
export interface ActiveSessionRecord {
  id: string; // Always 'active-session'
  config: TournamentConfig;
  state: TournamentState;
  updatedAt: string;
}

// PokerClockDatabase manages offline browser storage.
class PokerClockDatabase extends Dexie {
  presets!: EntityTable<SavedPresetRecord, 'id'>;
  activeSession!: EntityTable<ActiveSessionRecord, 'id'>;

  constructor() {
    super('RwdPokerClockDB');
    this.version(1).stores({
      presets: 'id, name, updatedAt',
      activeSession: 'id, updatedAt',
    });
  }
}

// Singleton database instance.
export const db = new PokerClockDatabase();
