// This file displays the giant countdown timer and play/pause status.

import React from 'react';
import { TournamentState } from '../../domain/models/tournament';
import { formatTimeDisplay } from '../../domain/models/timer';

interface ClockDisplayProps {
  state: TournamentState;
  onTogglePlayPause: () => void;
}

export function ClockDisplay({ state, onTogglePlayPause }: ClockDisplayProps): React.JSX.Element {
  const isRunning = state.status === 'running';
  const isPaused = state.status === 'paused';
  const isCompleted = state.status === 'completed';
  const isWarning = isRunning && state.remainingSeconds <= 60 && state.remainingSeconds > 0;

  // Determine timer color styling based on current state.
  let colorClasses = 'text-emerald-400 drop-shadow-[0_0_25px_rgba(16,185,129,0.25)]';
  if (isPaused) {
    colorClasses = 'text-amber-400 drop-shadow-[0_0_25px_rgba(245,158,11,0.25)]';
  } else if (isWarning) {
    colorClasses = 'text-yellow-300 animate-pulse drop-shadow-[0_0_30px_rgba(253,224,71,0.4)]';
  } else if (isCompleted) {
    colorClasses = 'text-rose-500';
  }

  const timeText = isCompleted ? '00:00' : formatTimeDisplay(state.remainingSeconds);

  return (
    <div
      onClick={onTogglePlayPause}
      className="flex flex-col items-center justify-center cursor-pointer select-none group my-auto py-2"
      title="Click anywhere on the clock to play or pause"
    >
      {/* Giant high-visibility countdown numbers */}
      <div
        className={`font-mono font-black tracking-tight transition-colors duration-200 text-7xl sm:text-8xl md:text-9xl lg:text-[11rem] xl:text-[13rem] leading-none ${colorClasses}`}
      >
        {timeText}
      </div>

      {/* Status indicator badge */}
      <div className="mt-2">
        {isPaused && (
          <span className="rounded-full bg-amber-500/20 px-4 py-1 text-xs sm:text-sm font-bold tracking-wider text-amber-300 uppercase border border-amber-500/40">
            PAUSED
          </span>
        )}
        {isRunning && !isWarning && (
          <span className="rounded-full bg-emerald-500/20 px-4 py-1 text-xs sm:text-sm font-bold tracking-wider text-emerald-300 uppercase border border-emerald-500/40 opacity-80 group-hover:opacity-100">
            RUNNING
          </span>
        )}
        {isWarning && (
          <span className="rounded-full bg-yellow-500/30 px-4 py-1 text-xs sm:text-sm font-extrabold tracking-wider text-yellow-300 uppercase border border-yellow-500/50">
            FINAL MINUTE
          </span>
        )}
        {isCompleted && (
          <span className="rounded-full bg-rose-500/30 px-4 py-1 text-xs sm:text-sm font-extrabold tracking-wider text-rose-300 uppercase border border-rose-500/50">
            TOURNAMENT FINISHED
          </span>
        )}
      </div>
    </div>
  );
}
