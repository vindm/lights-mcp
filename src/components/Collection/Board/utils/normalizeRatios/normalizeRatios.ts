/**
 * Normalizes an array of cell ratios to meet the layout requirements:
 * - Each cell must be at least size {minSize}.
 * - The sum of all cell ratios must equal {total}.
 * - The adjusted ratios should preserve the original proportions as much as possible.
 */
export function normalizeRatios(ratios: number[], opts?: { base: number; min: number }): number[] {
  const { base: total = 12, min: minSize = 3 } = opts || {};

  // Enforce minimum size
  let adjustedRatios = ratios.map((ratio) => Math.max(ratio || 0, minSize));

  // Calculate the sum of ratios
  let sumRatios = adjustedRatios.reduce((sum, ratio) => sum + ratio, 0);

  // If sum equals TOTAL_COLUMNS, return adjusted ratios
  if (sumRatios === total) {
    return adjustedRatios;
  }

  // Adjust ratios proportionally
  const scale = total / sumRatios;
  adjustedRatios = adjustedRatios.map((ratio) => ratio * scale);

  // Enforce minimum size again and round to integers
  adjustedRatios = adjustedRatios.map((ratio) => Math.max(minSize, Math.round(ratio)));

  // Correct any rounding errors to ensure total sum equals TOTAL_COLUMNS
  sumRatios = adjustedRatios.reduce((sum, ratio) => sum + ratio, 0);
  let sumDifference = sumRatios - total;

  if (isNaN(sumDifference)) {
    return adjustedRatios;
  }

  while (sumDifference !== 0) {
    for (let i = 0; i < adjustedRatios.length && sumDifference !== 0; i++) {
      if (sumDifference > 0 && adjustedRatios[i] > minSize) {
        adjustedRatios[i] -= 1;
        sumDifference--;
      } else if (sumDifference < 0) {
        adjustedRatios[i] += 1;
        sumDifference++;
      }
    }
  }

  return adjustedRatios;
}
