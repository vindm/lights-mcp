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
  seriesKey: string | null;
  xScale(key: any): number;
  yScale(key: any): number;
}): SeriesConfig<number> => {
  const { keys, data, xKey, xScale, yKey, yScale, seriesKey } = props;

  const ancestors = {
    x: (d: Datum) => d.x,
    y: (d: Datum) => d.y
  };

  const scales = {
    x: (d: Datum) => xScale(ancestors.x(d)) ?? 0,
    y: (d: Datum) => yScale[ancestors.x(d)](ancestors.y(d)) ?? 0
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
        summary: buildSummary({
          datum: d,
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
