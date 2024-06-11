import { scaleLinear, scaleLog } from '@visx/scale';
import { AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import { scaleCluster } from './scaleCluster';

export const createYScale = (props: {
  data: Record<string, number>[];
  valueKey: string;
  seriesKey: string;
  yMin: number;
  yMax: number;
  leftAxisKeys?: string[];
  leftAxisScaleType?: AxisScaleType;
  rightAxisKeys?: string[];
  rightAxisScaleType?: AxisScaleType;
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
    yMin = 0,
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
        return [...allTotals, item?.reduce((total, k) => total + k, 0)];
      }, [] as number[])
    : values;

  let scale;

  // if (false && scaleType === 'clustered') {
  //   scale = scaleCluster({
  //     numTicks,
  //     domain: [0, ...values],
  //     range: [yMax, 0]
  //   });
  // } else
  if (scaleType === 'log') {
    scale = scaleLog<number>({
      nice: true,
      round: true,
      domain: [Math.min(...values), Math.max(...totals)],
      range: [yMax, yMin]
    });
  } else {
    scale = scaleLinear<number>({
      nice: true,
      round: true,
      domain: [0, Math.max(...totals, 0.00001)],
      range: [yMax, yMin]
    });
  }

  return scale;
};
