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

  const series = keys.map<SeriesPointWithKey>((k) => {
    const values: Data[] = seriesKey ? data.filter((d) => d[seriesKey] === k) : data;

    const res: Datum[] = values.reduce<Datum[]>((acc, d, index) => {
      return [...(acc as SeriesPointWithKey), { ...d, x: d[xKey], y: d[yKey], key: k, index }];
    }, []);

    res.sort((a, b) => Number(a.x) - Number(b.x));
    res.key = k;

    return res as SeriesPointWithKey;
  });

  const ancestors = {
    x: (d: Datum) => d.x,
    y: (d: Datum) => d.y
  };

  const scales = {
    x: (d: Datum) => xScale(ancestors.x(d)) ?? 0,
    y: (d: Datum) => yScale(ancestors.y(d)) ?? 0
  };

  return {
    series,
    ancestors,
    scales
  };
};
