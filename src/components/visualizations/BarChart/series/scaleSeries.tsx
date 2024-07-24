import { ScaleLinear, ScaleLogarithmic } from 'd3-scale';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';

const emptyScaledValue = 3;
const minScaledValue = 4;

export const scaleSeries = (
  datum: AdBreakdownResult['result'][number],
  keys: string[],
  scale: AnyYScale,
  multiplier = 1
) => {
  let lastTotalValue = 0;
  let lastScaledTotalValue = scale(lastTotalValue);

  const scaledValues = keys.reduce<
    Record<string, { size: number; diff: number; isNeedAdjustment: boolean }>
  >((acc, key, index) => {
    const value = (datum[key] || 0) * multiplier;

    const totalValue = Math.min(lastTotalValue + value, scale.domain()[1]);
    const scaledTotalValue = scale(totalValue);

    const scaledValue = lastScaledTotalValue - scaledTotalValue;
    const size = value <= 0 ? emptyScaledValue : Math.max(scaledValue, minScaledValue);
    const finalSize = size + (index === 0 ? 0 : 1);

    lastTotalValue = totalValue;
    lastScaledTotalValue = scaledTotalValue;

    return {
      ...acc,
      [key]: {
        ogSize: scaledValue,
        size: finalSize,
        diff: finalSize - scaledValue,
        isNeedAdjustment: size === scaledValue && size > 1
      }
    };
  }, {});

  const diff = keys.reduce<number>((acc, key, i) => acc + (scaledValues[key].diff || 0), 0);

  const total = keys.reduce<number>(
    (acc, key, i) => acc + (scaledValues[key].isNeedAdjustment ? scaledValues[key].size || 0 : 0),
    0
  );

  const finalScaledValues = keys.reduce<
    Record<string, { size: number; diff: number; position?: number }>
  >((acc, key, i, keys) => {
    const finalDiff = scaledValues[key].isNeedAdjustment
      ? diff * (scaledValues[key].size / total)
      : 0;

    const size = Math.max(scaledValues[key].size - finalDiff, minScaledValue);

    return {
      ...acc,
      [key]: {
        ...scaledValues[key],
        size
      }
    };
  }, {});

  return finalScaledValues;
};
