// This file renders the chip values legend on the main poker clock screen.

import React from 'react';
import { ChipDenomination } from '../../domain/models/chip';
import { ChipPreview } from '../chips/ChipPreview';

interface ChipLegendProps {
  chips: ChipDenomination[];
  onConfigureClick?: () => void;
}

export function ChipLegend({ chips, onConfigureClick }: ChipLegendProps): React.JSX.Element {
  const activeChips = chips.filter((c) => c.isActive);

  if (activeChips.length === 0) {
    return (
      <div className="flex items-center justify-center p-2 text-slate-500 text-xs">
        <button
          onClick={onConfigureClick}
          className="hover:text-slate-300 underline underline-offset-4"
        >
          No chips configured. Click to configure chips.
        </button>
      </div>
    );
  }

  return (
    <div
      onClick={onConfigureClick}
      className="flex items-center justify-center gap-3 sm:gap-6 py-2 sm:py-3 px-4 sm:px-6 rounded-2xl bg-slate-900/70 border border-slate-800/80 cursor-pointer hover:bg-slate-900/95 transition-all shadow-sm"
      title="Click to customize chips"
    >
      <span className="text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider text-slate-300 hidden sm:inline">
        Chips:
      </span>
      <div className="flex items-center gap-3 sm:gap-6 overflow-x-auto py-1">
        {activeChips.map((chip) => (
          <ChipPreview key={chip.id} chip={chip} size="lg" />
        ))}
      </div>
    </div>
  );
}
