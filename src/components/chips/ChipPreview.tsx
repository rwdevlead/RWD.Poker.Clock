// This file displays a realistic poker chip token with colors and denomination.

import React from 'react';
import { ChipDenomination, formatChipValue } from '../../domain/models/chip';

interface ChipPreviewProps {
  chip: ChipDenomination;
  size?: 'sm' | 'md' | 'lg';
}

// Calculate whether white or black text has better contrast against a hex color.
function getContrastTextColor(hexColor: string): string {
  const cleanHex = hexColor.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2) || '0', 16);
  const g = parseInt(cleanHex.substring(2, 4) || '0', 16);
  const b = parseInt(cleanHex.substring(4, 6) || '0', 16);

  // Perceived brightness formula.
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 140 ? '#000000' : '#ffffff';
}

export function ChipPreview({ chip, size = 'md' }: ChipPreviewProps): React.JSX.Element {
  const textColor = getContrastTextColor(chip.colorHex);
  const formattedValue = formatChipValue(chip.value);

  // Sizing variants.
  const sizeClasses = {
    sm: 'w-10 h-10 text-xs border-2',
    md: 'w-14 h-14 text-sm border-[3px]',
    lg: 'w-18 h-18 sm:w-22 sm:h-22 text-base sm:text-xl border-4',
  }[size];

  const stripeColor = chip.accentColorHex || (textColor === '#ffffff' ? '#ffffff' : '#1e293b');

  return (
    <div className="flex flex-col items-center gap-1 sm:gap-1.5">
      <div
        className={`relative flex items-center justify-center rounded-full font-black shadow-lg transition-transform hover:scale-105 select-none ${sizeClasses}`}
        style={{
          backgroundColor: chip.colorHex,
          borderColor: stripeColor,
          color: textColor,
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.3)',
        }}
        title={`${chip.label || 'Chip'}: ${chip.value.toLocaleString()}`}
      >
        {/* Inner dashed ring resembling a casino poker chip */}
        <div
          className="absolute inset-1 sm:inset-1.5 rounded-full border border-dashed opacity-70 pointer-events-none"
          style={{ borderColor: textColor }}
        />
        <span className="relative z-10 font-mono tracking-tight font-black">{formattedValue}</span>
      </div>

      {chip.label && size !== 'sm' && (
        <span className="text-xs sm:text-sm text-slate-300 font-semibold truncate max-w-20 text-center">
          {chip.label}
        </span>
      )}
    </div>
  );
}
