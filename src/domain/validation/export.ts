// This file formats and exports tournament configuration files.

import { TournamentConfig } from '../models/tournament';

// The wrapper format used when exporting tournament files to JSON.
export interface TournamentExportFile {
  // Schema version number so future updates remain compatible.
  schemaVersion: number;

  // The timestamp when this file was generated.
  exportedAt: string;

  // The complete tournament configuration.
  tournament: TournamentConfig;
}

// Convert a tournament configuration into a clean JSON string with version metadata.
export function serializeTournamentConfig(config: TournamentConfig): string {
  const exportPayload: TournamentExportFile = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    tournament: config,
  };

  return JSON.stringify(exportPayload, null, 2);
}

// Trigger a browser file download of the tournament configuration.
export function downloadTournamentFile(config: TournamentConfig): void {
  const jsonContent = serializeTournamentConfig(config);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  // Clean filename with tournament name and current date.
  const safeName = config.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const dateStr = new Date().toISOString().slice(0, 10);
  const filename = `${safeName || 'poker-tournament'}-${dateStr}.json`;

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();

  // Cleanup temporary DOM link and object URL.
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
