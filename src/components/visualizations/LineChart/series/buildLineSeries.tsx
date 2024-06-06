import {
  Data,
  Datum,
  SeriesConfig,
  SeriesPointWithKey
} from '#/src/components/visualizations/LineChart/types';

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
    y: (d: Datum) => yScale(ancestors.y(d)) ?? 0
  };

  const series = keys.map<SeriesPointWithKey>((key) => {
    const values: Data[] = seriesKey ? data.filter((d) => d[seriesKey] === key) : data;
    const sortedValues = values.sort((a, b) => Number(a[xKey]) - Number(b[xKey]));
    const total = sortedValues.reduce((acc, d) => acc + d[yKey], 0);
    const res: Datum[] = sortedValues.map<Datum>((d, index) => {
      const prev = values[index - 1];
      const prevY = prev && prev[yKey];

      return {
        ...d,
        key,
        index,
        x: d[xKey],
        y: d[yKey],
        summary: {
          dayChange: prevY ? (d[yKey] - prevY) / prevY : 0,
          fromAdTotal: d[yKey] / total
        }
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
