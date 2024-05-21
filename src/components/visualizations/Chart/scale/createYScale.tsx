import { scaleLinear, scaleLog } from '@visx/scale';
import { AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import { scaleCluster } from './scaleCluster';

export const createYScale = (props: {
  data: Record<string, number>[];
  valueKey: string;
  leftAxisKeys?: string[];
  leftAxisScaleType?: AxisScaleType;
  rightAxisKeys?: string[];
  rightAxisScaleType?: AxisScaleType;
  yMax: number;
  numTicks?: number;
  calcTotal?: boolean;
}) => {
  const {
    data,
    valueKey,
    keyGroups,
    leftAxisKeys,
    leftAxisScaleType,
    rightAxisKeys,
    rightAxisScaleType,
    yMax,
    numTicks,
    calcTotal
  } = props;

  const isLeftAxis = leftAxisKeys?.includes(valueKey);
  const isRightAxis = rightAxisKeys?.includes(valueKey);

  const groupedKeys = isLeftAxis
    ? leftAxisKeys
    : isRightAxis
      ? rightAxisKeys
      : keyGroups?.find((group) => group.includes(valueKey)) || [valueKey];

  const values = (data || [])
    .map((d) => groupedKeys?.map((key) => d[key] || 0))
    .flat(1)
    .sort((a, b) => a - b);

  const scaleType = isLeftAxis
    ? leftAxisScaleType
    : isRightAxis
      ? rightAxisScaleType
      : AxisScaleType.LINEAR;

  let scale;
  //
  // console.log('createYScale', {
  //   data,
  //   valueKey,
  //   leftAxisKeys,
  //   leftAxisScaleType,
  //   rightAxisKeys,
  //   rightAxisScaleType,
  //   yMax,
  //   numTicks
  // });

  const totals = calcTotal
    ? data.reduce((allTotals, item) => {
        return [...allTotals, groupedKeys?.reduce((total, k) => total + Number(item[k]), 0)];
      }, [] as number[])
    : values;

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
