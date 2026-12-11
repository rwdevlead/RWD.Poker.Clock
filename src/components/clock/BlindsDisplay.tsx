// This file displays current small blind, big blind, ante, or break status.

import React from 'react';
import { TournamentConfig, TournamentState } from '../../domain/models/tournament';
import { Coffee } from 'lucide-react';

interface BlindsDisplayProps {
  config: TournamentConfig;
  state: TournamentState;
}

export function BlindsDisplay({ config, state }: BlindsDisplayProps): React.JSX.Element {
  const currentLevel = config.levels[state.currentLevelIndex];
  const nextLevel = config.levels[state.currentLevelIndex + 1];

  if (!currentLevel) {
    return (
      <div className="text-center py-4 text-slate-500">
        No levels defined in tournament.
      </div>
    );
  }

  // Render Break View when the active period is a break.
  if (currentLevel.isBreak) {
    return (
      <div className="flex flex-col items-center justify-center py-2 text-center select-none">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-lg sm:text-2xl uppercase tracking-widest">
          <Coffee className="h-6 w-6" />
          <span>{currentLevel.title || 'TOURNAMENT BREAK'}</span>
        </div>
        {nextLevel && (
          <div className="mt-2 text-slate-300 text-sm sm:text-base font-medium">
            Resumes at Level {nextLevel.roundNumber}:{' '}
            <span className="font-bold text-white">
              {nextLevel.smallBlind.toLocaleString()} / {nextLevel.bigBlind.toLocaleString()}
            </span>
            {nextLevel.ante > 0 && (
              <span className="text-amber-400 ml-2 font-semibold">
                (Ante {nextLevel.ante.toLocaleString()})
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // Normal active blind round.
  return (
    <div className="flex flex-col items-center justify-center py-1 select-none">
      {/* Blinds Title & Values */}
      <div className="text-sm sm:text-base md:text-lg lg:text-xl font-extrabold uppercase tracking-widest text-slate-300 mb-0.5 sm:mb-1">
        Current Blinds
      </div>
      <div className="flex items-baseline justify-center gap-2 sm:gap-4 font-black tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white">
        <span>{currentLevel.smallBlind.toLocaleString()}</span>
        <span className="text-slate-500 font-light">/</span>
        <span>{currentLevel.bigBlind.toLocaleString()}</span>
      </div>

      {/* Ante Display (Big Blind Ante format) */}
      {currentLevel.ante > 0 && (
        <div className="mt-1 flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-0.5 border border-amber-500/30">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-300">
            Ante: {currentLevel.ante.toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
}
