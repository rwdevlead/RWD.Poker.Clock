// This file shows a preview of the upcoming blind level or break.

import React from 'react';
import { TournamentConfig, TournamentState } from '../../domain/models/tournament';

interface NextLevelPreviewProps {
  config: TournamentConfig;
  state: TournamentState;
}

export function NextLevelPreview({ config, state }: NextLevelPreviewProps): React.JSX.Element | null {
  const nextLevel = config.levels[state.currentLevelIndex + 1];

  if (!nextLevel) {
    return (
      <div className="text-center text-xs text-slate-400 py-1 font-medium">
        Final Round of Tournament
      </div>
    );
  }

  if (nextLevel.isBreak) {
    return (
      <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-cyan-300 py-1 bg-cyan-950/30 rounded-lg border border-cyan-800/40 px-3">
        <span className="font-semibold uppercase tracking-wider">Next:</span>
        <span className="font-bold">{nextLevel.title || `Break (${nextLevel.durationMinutes} min)`}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-400 py-1">
      <span className="uppercase tracking-wider font-semibold">Next:</span>
      <span className="text-slate-200 font-medium">
        Level {nextLevel.roundNumber} —{' '}
        <span className="font-bold text-white">
          {nextLevel.smallBlind.toLocaleString()} / {nextLevel.bigBlind.toLocaleString()}
        </span>
        {nextLevel.ante > 0 && (
          <span className="text-amber-400 font-medium ml-1">
            (Ante {nextLevel.ante.toLocaleString()})
          </span>
        )}
      </span>
      <span className="text-slate-400 text-xs font-medium">({nextLevel.durationMinutes}m)</span>
    </div>
  );
}
