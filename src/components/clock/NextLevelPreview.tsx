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
      <div className="flex items-center justify-center gap-2 sm:gap-4 py-2.5 sm:py-3 px-5 sm:px-6 rounded-2xl bg-cyan-950/40 border border-cyan-800/50 text-cyan-300 text-lg sm:text-xl md:text-2xl font-bold shadow-sm">
        <span className="font-extrabold uppercase tracking-wider text-sm sm:text-base md:text-lg text-cyan-400">Next:</span>
        <span>{nextLevel.title || `Break (${nextLevel.durationMinutes} min)`}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 py-2.5 sm:py-3 px-5 sm:px-6 rounded-2xl bg-slate-900/80 border border-slate-800/90 shadow-sm">
      <span className="uppercase tracking-wider font-extrabold text-slate-400 text-sm sm:text-base md:text-lg">Next:</span>
      <span className="text-slate-200 font-bold text-base sm:text-lg md:text-xl flex items-baseline gap-2">
        <span>Level {nextLevel.roundNumber} —</span>
        <span className="font-black text-white text-xl sm:text-2xl md:text-3xl">
          {nextLevel.smallBlind.toLocaleString()} / {nextLevel.bigBlind.toLocaleString()}
        </span>
        {nextLevel.ante > 0 && (
          <span className="text-amber-400 font-extrabold ml-1 text-base sm:text-xl md:text-2xl">
            (Ante {nextLevel.ante.toLocaleString()})
          </span>
        )}
      </span>
      <span className="text-slate-400 text-xs sm:text-sm md:text-base font-semibold">({nextLevel.durationMinutes}m)</span>
    </div>
  );
}
