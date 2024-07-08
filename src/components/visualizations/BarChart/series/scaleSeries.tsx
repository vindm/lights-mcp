import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

const emptyScaledValue = 3;
const minScaledValue = 4;

export const scaleSeries = (
  datum: AdBreakdownResult['result'][number],
  keys: string[],
  scale: ScaleLinear<any, number> | ScaleLogarithmic<any, number>,
  multiplier = 1
) => {
  let lastTotalValue = 0;
  let lastScaledTotalValue = scale(lastTotalValue);

  const scaledValues = keys.reduce<
    Record<string, { size: number; diff: number; position: number }>
  >((acc, key, index) => {
    const value = datum[key] || 0;

    const totalValue = lastTotalValue + value * multiplier;
    const scaledTotalValue = scale(totalValue);
    const scaledValue = lastScaledTotalValue - scaledTotalValue;
    const size =
      (value <= 0 ? emptyScaledValue : Math.max(scaledValue, minScaledValue)) +
      (index === 0 ? 0 : 1);
    const position = lastScaledTotalValue;

    lastTotalValue = totalValue;
    lastScaledTotalValue -= size;

    return {
      ...acc,
      [key]: {
        position,
        size,
        diff: size - scaledValue
      }
    };
  }, {});

  const diff = keys.reduce<number>((acc, key, i) => acc + (scaledValues[key].diff || 0), 0);
  const total = keys.reduce<number>((acc, key, i) => acc + (scaledValues[key].size || 0), 0);

  const finalScaledValues = keys.reduce<
    Record<string, { size: number; diff: number; position: number }>
  >((acc, key, i, keys) => {
    const prev = acc[keys[i - 1]];
    const finalDiff = scaledValues[key].diff > 0 ? 0 : diff * (scaledValues[key].size / total);

    const size = scaledValues[key].size - finalDiff;
    const position = (prev?.position || 0) + (prev?.size || 0);

    return {
      ...acc,
      [key]: {
        ...scaledValues[key],
        size,
        position
      }
    };
  }, {});

  return finalScaledValues;
};
