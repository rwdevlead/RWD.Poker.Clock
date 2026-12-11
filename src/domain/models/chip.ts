// This file defines poker chip colors and values.

// Describes a single poker chip denomination used in the game.
export interface ChipDenomination {
  // Unique identifier for the chip.
  id: string;

  // Optional human label such as "White" or "High Roller".
  label?: string;

  // The numeric value of the chip, such as 1, 5, 25, or 100.
  value: number;

  // The primary background color of the chip in hex format, like "#EF4444".
  colorHex: string;

  // Optional secondary stripe or edge accent color in hex format.
  accentColorHex?: string;

  // Whether this chip is currently in play and visible in the legend.
  isActive: boolean;
}

// Format a chip number into a short, friendly label for display.
// For example, 1000 becomes "1K", and 25 stays "25".
export function formatChipValue(value: number): string {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
  }
  if (value >= 1_000) {
    const thousands = value / 1_000;
    return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}K`;
  }
  return value.toLocaleString();
}
