import { scaleLinear, scaleLog } from '@visx/scale';
import { AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import { scaleCluster } from './scaleCluster';

export const createYScale = (props: {
  data: Record<string, number>[];
  valueKey: string;
  seriesKey: string;
  leftAxisKeys?: string[];
  leftAxisScaleType?: AxisScaleType;
  rightAxisKeys?: string[];
  rightAxisScaleType?: AxisScaleType;
  yMax: number;
  numTicks?: number;
  calcTotal?: boolean;
  calcPercentage?: boolean;
  keyGroups?: string[][];
}) => {
  const {
    data,
    valueKey,
    seriesKey,
    keyGroups,
    leftAxisKeys,
    leftAxisScaleType,
    rightAxisKeys,
    rightAxisScaleType,
    yMax,
    numTicks = 6,
    calcTotal
  } = props;

  const isLeftAxis = leftAxisKeys?.includes(valueKey);
  const isRightAxis = rightAxisKeys?.includes(valueKey);

  const groupedKeys: string[] = isLeftAxis
    ? leftAxisKeys || []
    : isRightAxis
      ? rightAxisKeys || []
      : keyGroups?.find((group) => group.includes(valueKey)) || [valueKey];

  const values = (data || [])
    .map((d) => groupedKeys.map((key) => d[key] || 0))
    .flat(1)
    .sort((a, b) => a - b);

  const scaleType = isLeftAxis
    ? leftAxisScaleType
    : isRightAxis
      ? rightAxisScaleType
      : AxisScaleType.LINEAR;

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
    ? seriesValues.reduce((allTotals, item) => {
        return [...allTotals, item?.reduce((total, k) => total + Math.max(k, 4), 0)];
      }, [] as number[])
    : values;

  let scale;

  if (scaleType === 'clustered') {
    scale = scaleCluster({
      numTicks,
      domain: [0, ...values],
      range: [yMax, 0]
    });
  } else if (scaleType === 'log') {
    scale = scaleLog<number>({
      nice: true,
      round: true,
      domain: values.every((val) => !val) ? [0, 0.01] : [Math.min(...values), Math.max(...totals)],
      range: [yMax, 0]
    });
  } else {
    scale = scaleLinear<number>({
      nice: true,
      round: true,
      domain: [0, values.every((val) => !val) ? 0.001 : Math.max(...totals, 0.001)],
      range: [yMax, 0]
    });
  }

  return scale;
};
