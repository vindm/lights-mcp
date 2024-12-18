import { AnyYScale } from '#/src/components/visualizations/Chart/types';
/**
 * Checks if a given number is an exact power of the specified base.
 *
 * @param tick - The number to check.
 * @param base - The logarithmic base.
 * @returns `true` if `tick` is an exact power of `base`, else `false`.
 */
function isExactPower(tick: number, base: number): boolean {
  const logTick = Math.log(tick) / Math.log(base);
  return Math.abs(logTick - Math.round(logTick)) < 1e-10;
}

/**
 * Selects ticks that are evenly spaced from the provided list to fit within maxTicks.
 * Ensures that the first and last ticks are always included and prioritizes exact powers of the base.
 *
 * @param ticks - The list of available tick values.
 * @param exactPowers - The list of exact powers of the base within the ticks.
 * @param maxTicks - The desired maximum number of ticks.
 * @returns A subset of ticks that are evenly spaced.
 */
function selectTicks(ticks: number[], exactPowers: number[], maxTicks: number): number[] {
  const desiredMinTicks = Math.max(1, maxTicks - 1);
  const desiredMaxTicks = maxTicks + 1;

  // If exact powers fit within the desired range, return them
  if (exactPowers.length >= desiredMinTicks && exactPowers.length <= desiredMaxTicks) {
    return exactPowers;
  }

  // If exact powers are fewer than desiredMinTicks, include additional ticks
  if (exactPowers.length < desiredMinTicks) {
    // Prioritize min and max ticks
    const min = ticks[0];
    const max = ticks[ticks.length - 1];
    const additionalTicks = ticks.filter(
      (tick) => !exactPowers.includes(tick) && tick !== min && tick !== max
    );
    const boundaryTicks = [min, max].filter((tick) => !exactPowers.includes(tick));

    const combinedAdditionalTicks = [...boundaryTicks, ...additionalTicks];

    const numNeeded = desiredMaxTicks - exactPowers.length;
    return [...exactPowers, ...combinedAdditionalTicks.slice(0, numNeeded)].sort((a, b) => a - b);
  }

  // If exact powers exceed desiredMaxTicks, prioritize first and last ticks
  if (exactPowers.length > desiredMaxTicks) {
    if (maxTicks === 2) {
      return [ticks[0], ticks[ticks.length - 1]];
    }

    const step = Math.floor(exactPowers.length / maxTicks);
    const selectedTicks = exactPowers.filter((_, index) => index % step === 0);

    // Ensure first and last ticks are included
    if (!selectedTicks.includes(ticks[0])) selectedTicks.unshift(ticks[0]);
    if (!selectedTicks.includes(ticks[ticks.length - 1]))
      selectedTicks.push(ticks[ticks.length - 1]);

    // Limit to maxTicks
    return selectedTicks.slice(0, maxTicks);
  }

  // Default case: return all ticks
  return ticks;
}

/**
 * Generates logarithmically spaced tick values based on the provided scale and maximum number of ticks.
 * Ensures visually consistent and symmetrically distributed ticks with minimal gaps.
 *
 * @param scale - The logarithmic scale from @visx/scale.
 * @param maxTicks - The desired maximum number of ticks to generate.
 * @returns An array of tick values.
 */
export function generateLogTickValues(scale: AnyYScale, maxTicks: number): number[] {
  // Early exit for non-positive maxTicks
  if (maxTicks <= 0) {
    return [];
  }

  const domain = scale?.domain();

  // Validate the domain
  if (!Array.isArray(domain) || domain.length !== 2) {
    return [];
  }

  let [min, max] = domain;

  // Log scales cannot handle non-positive domains
  if (min <= 0 || max <= 0) {
    return [];
  }

  const reversed = min > max;

  // Ensure min is less than max for processing
  if (reversed) {
    [min, max] = [max, min];
  }

  // Handle the case where only one tick is requested
  if (maxTicks === 1) {
    return [reversed ? max : min];
  }

  const base = scale.base();

  // Calculate logarithmic bounds
  const logMin = Math.log(min) / Math.log(base);
  const logMax = Math.log(max) / Math.log(base);

  const exponentMin = Math.floor(logMin);
  const exponentMax = Math.ceil(logMax);

  // Define multipliers exclusively as [1, 3, 10]
  const multipliers = [1, 3, 10];

  // Generate ticks based on multipliers
  let ticks: number[] = [];
  for (let exp = exponentMin; exp <= exponentMax; exp++) {
    for (const m of multipliers) {
      const tick = m * Math.pow(base, exp);
      if (tick >= min && tick <= max) {
        ticks.push(tick);
      }
    }
  }

  // Remove duplicates and sort the ticks
  ticks = Array.from(new Set(ticks)).sort((a, b) => a - b);

  // Identify exact powers of the base
  const exactPowers = ticks.filter((tick) => isExactPower(tick, base));

  // Select ticks prioritizing exact powers
  const selectedTicks = selectTicks(ticks, exactPowers, maxTicks);

  // If the original scale was reversed, reverse the ticks
  return reversed ? selectedTicks.reverse() : selectedTicks;
}
