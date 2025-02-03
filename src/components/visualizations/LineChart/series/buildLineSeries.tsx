import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import {
  Data,
  Datum,
  SeriesConfig,
  SeriesPointWithKey
} from '#/src/components/visualizations/LineChart/types';
import { buildSummary } from '#/src/components/visualizations/LineChart/utils';

export const buildLineSeries = (props: {
  data: Data[];
  keys: string[];
  xKey: string;
  yKey: string;
  seriesKey: string;
  xScale(key: any): number;
  yScale: Record<string, AnyYScale>;
}): SeriesConfig<number> => {
  const { keys, data, xKey, xScale, yKey, yScale, seriesKey } = props;

  const ancestors = {
    x: (d: Datum) => d.x as number,
    y: (d: Datum) => d.y as number
  };

  const scales = {
    x: (d: Datum) => xScale(ancestors.x(d)) ?? 0,
    y: (d: Datum) => yScale[ancestors.x(d) || '']?.(ancestors.y(d) || 0) ?? 0
  };

  const frameTotals = data.reduce((acc, d) => {
    return { ...acc, [d[xKey]]: (acc[d[xKey]] || 0) + d[yKey] };
  }, {});

  const groupTotals = data.reduce((acc, d) => {
    return { ...acc, [d[seriesKey]]: (acc[d[seriesKey]] || 0) + d[yKey] };
  }, {});

  const series = keys.map<SeriesPointWithKey>((key) => {
    const values: Data[] = seriesKey ? data.filter((d) => d[seriesKey] === key) : data;
    const sortedValues = values.sort((a, b) => Number(a[xKey]) - Number(b[xKey]));

    const res: Datum[] = sortedValues.map<Datum>((d, index) => {
      return {
        ...d,
        key,
        index,
        x: d[xKey],
        y: d[yKey],
        prev: d.previousPeriod
          ? {
              x: d.previousPeriod[xKey],
              y: d.previousPeriod[yKey]
            }
          : null,
        summary: buildSummary({
          datum: d as Datum,
          previousPeriod: d.previousPeriod?.[yKey],
          frameTotal: frameTotals[d[xKey]],
          groupTotal: groupTotals[d[seriesKey]],
          prevY: values[index - 1]?.[yKey],
          yKey
        })
      };
    });

    res.key = key;

    return res as SeriesPointWithKey;
  });

  return {
    series,
    ancestors,
    scales
  };
};
