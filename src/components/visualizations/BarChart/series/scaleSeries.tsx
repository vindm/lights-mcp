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
    Record<string, { size: number; diff: number; isNeedAdjustment: boolean }>
  >((acc, key, index) => {
    const value = (datum[key] || 0) * multiplier;

    const totalValue = Math.min(lastTotalValue + value, scale.domain()[1]);
    const scaledTotalValue = scale(totalValue);

    const scaledValue = lastScaledTotalValue - scaledTotalValue;
    const size = value <= 0 ? emptyScaledValue : Math.max(scaledValue, minScaledValue);
    const finalSize = size + (index === 0 ? 0 : 1);

    console.log('scaleSeries1', {
      key,
      value,
      size,
      totalValue,
      scaledTotalValue
      // scaledValue,
      // diff: size - scaledValue,
      // totalValue,
      // lastTotalValue,
      // scaledTotalValue,
      // lastScaledTotalValue
    });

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

  console.log('lastTotalValue', lastTotalValue);
  console.log('totalScale', scale.domain()[1]);

  console.log(
    'totalSize',
    keys.reduce<number>((acc, key, i) => acc + (scaledValues[key].size || 0), 0)
  );

  console.log(
    'ogTotalSize',
    keys.reduce<number>((acc, key, i) => acc + (scaledValues[key].ogSize || 0), 0)
  );

  const diff = keys.reduce<number>((acc, key, i) => acc + (scaledValues[key].diff || 0), 0);

  console.log('totalDiff', diff);
  const total = keys.reduce<number>(
    (acc, key, i) => acc + (scaledValues[key].isNeedAdjustment ? scaledValues[key].size || 0 : 0),
    0
  );

  let lastPosition = scale(0);
  const finalScaledValues = keys.reduce<
    Record<string, { size: number; diff: number; position?: number }>
  >((acc, key, i, keys) => {
    const finalDiff = scaledValues[key].isNeedAdjustment
      ? diff * (scaledValues[key].size / total)
      : 0;

    const size = scaledValues[key].size - finalDiff;
    // const position = lastPosition;

    lastPosition -= size;

    console.log({
      key,
      size,
      // position,
      finalDiff,
      item: scaledValues[key],
      value: datum[key]
    });

    return {
      ...acc,
      [key]: {
        ...scaledValues[key],
        size
        // position
      }
    };
  }, {});

  return finalScaledValues;
};
