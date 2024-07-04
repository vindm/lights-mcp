import { scaleLinear, scaleLog } from '@visx/scale';
import { AxisConfig, AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';

export const createYScale = (props: {
  data: Record<string, number>[];
  valueKey: string;
  xKey: string;
  seriesKey: string;
  yMin?: number;
  yMax: number;
  axisConfigs?: AxisConfig[AxisAssignment.Y];
  numTicks?: number;
  calcTotal?: boolean;
  calcPercentage?: boolean;
}) => {
  const { data, valueKey, xKey, seriesKey, axisConfigs, yMin = 0, yMax, calcTotal } = props;

  const group = Object.values(axisConfigs || {})
    .filter(Boolean)
    .find((axisConfig) => axisConfig?.keys?.includes(valueKey));
  const groupedKeys: string[] = group?.keys || [valueKey];
  const scaleType = group?.scale || AxisScaleType.LINEAR;

  const values = (data || [])
    .map((d) => groupedKeys.map((key) => d[key] || 0))
    .flat(1)
    .sort((a, b) => a - b);

  const seriesValues: number[][] = seriesKey
    ? Object.values(
        data.reduce(
          (acc, datum) => ({
            ...acc,
            [datum[seriesKey]]: [
              ...(acc[datum[seriesKey]] || []),
              ...groupedKeys.map((key) => datum[key] || 0)
            ]
          }),
          {} as Record<any, number[]>
        )
      )
    : [values];

  const totals = calcTotal
    ? seriesValues.reduce<number[]>((allTotals, item) => {
        return [...allTotals, item?.reduce((total, k) => total + k, 0)];
      }, [])
    : values;

  let scale;

  if (scaleType === 'log') {
    const minTotal = Math.max(Math.min(...values), 0.000000001);
    const maxTotal = Math.max(...totals);

    const maxTotalDigits =
      maxTotal >= 1
        ? String(Math.ceil(maxTotal)).length
        : String(maxTotal).match(/^0.0+/)?.[0]?.slice(2).length || 0;

    const minTotalDigits =
      minTotal >= 1
        ? String(Math.floor(minTotal)).length
        : String(minTotal).match(/^0.0+/)?.[0]?.slice(2).length || 0;

    const finalMaxTotal =
      maxTotal > 1 ? Math.pow(10, maxTotalDigits) : 1 / Math.pow(10, maxTotalDigits);

    const finalMinTotal =
      minTotal >= 1 ? Math.pow(10, minTotalDigits - 1) : 1 / Math.pow(10, minTotalDigits + 1);

    scale = scaleLog<number>({
      nice: true,
      clamp: true,
      round: true,
      domain: [finalMinTotal, finalMaxTotal],
      range: [yMax, yMin]
    });

    console.log(
      'log',
      data[0][xKey],
      data,
      values,
      { minTotal, maxTotal },
      { maxTotalDigits, minTotalDigits },
      {
        finalMinTotal,
        finalMaxTotal
      }
    );

    let ticks: number[] = [];

    for (let i = finalMinTotal; i <= finalMaxTotal; i *= 10) {
      ticks.push(i);
    }

    const numTicks = 10;

    if (ticks.length === 2) {
      const step = (yMax - yMin) / (numTicks - 1);
      const newTicks: number[] = [];
      for (let cur = 0; cur < numTicks; cur++) {
        const val = yMin + step * cur;
        const scaled = scale.invert(val);

        newTicks.push(Number(scaled >= 1 ? scaled : scaled.toFixed(minTotalDigits + 5)));
      }
      ticks = newTicks;
    }

    scale.ticks = () => ticks;
  } else if (scaleType === 'percentage') {
    const pScale = scaleLinear<number>({
      nice: true,
      round: true,
      clamp: true,
      domain: [0, 100],
      range: [yMax, yMin]
    });
    // scale =
  } else {
    scale = scaleLinear<number>({
      nice: true,
      round: true,
      clamp: true,
      domain: [0, Math.max(...totals, 0.01)],
      range: [yMax, yMin]
    });
  }

  return scale;
};
