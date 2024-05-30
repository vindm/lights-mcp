import {
  Datum,
  SeriesConfig,
  SeriesPointWithKey
} from '#/src/components/visualizations/LineChart/types';

export const buildAreaStackedSeries = (props: {
  data: any[];
  keys: string[];
  xKey: string;
  yKey: string;
  seriesKey: string | null;
  xScale(key: any): number;
  yScale(key: any): number;
}): SeriesConfig => {
  const { keys, data, xKey, xScale, yKey, yScale, seriesKey } = props;

  const series: any[] = Object.values(
    data
      .sort((a, b) => Number(a[xKey]) - Number(b[xKey]))
      .reduce((acc, datum) => {
        return {
          ...acc,
          [datum[xKey]]: {
            ...acc[datum[xKey]],
            [xKey]: datum[xKey],
            [datum[seriesKey]]: {
              [xKey]: datum[xKey],
              [yKey]: datum[yKey],
              countAdId: datum.countAdId,
              thumbnailUrl: datum.thumbnailUrl
            }
          }
        };
      }, {})
  );

  let prev: Datum[] | null = null;
  const stackedSeries = keys.map<SeriesPointWithKey>((key) => {
    const res: SeriesPointWithKey = series.reduce((acc, stack, i) => {
      const start = prev?.[i]?.y1 || 0;
      console.log(key, stack[key][yKey], Math.max(stack[key][yKey], 20));
      const datum: Datum = {
        key,
        index: i,
        x: stack[xKey],
        y0: start,
        y1: start + stack[key][yKey],
        ...stack[key]
      };

      return [...acc, datum];
    }, []);

    res.key = key;
    prev = res;

    return res;
  });

  const ancestors = {
    x: (d: Datum) => d.x,
    y: (d: Datum) => d.y1,
    y0: (d: Datum) => d.y0,
    y1: (d: Datum) => d.y1
  };

  const scales = {
    x: (d: Datum) => xScale(ancestors.x(d)) ?? 0,
    y: (d: Datum) => yScale(ancestors.y(d)) ?? 0,
    y0: (d: Datum) => yScale(ancestors.y0(d)) ?? 0,
    y1: (d: Datum) => yScale(ancestors.y1(d)) ?? 0
  };

  return {
    series: stackedSeries,
    ancestors,
    scales
  };
};
