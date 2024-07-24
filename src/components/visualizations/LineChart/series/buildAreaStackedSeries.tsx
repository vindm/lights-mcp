import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import {
  Datum,
  SeriesConfig,
  SeriesPointWithKey
} from '#/src/components/visualizations/LineChart/types';
import { buildSummary } from '#/src/components/visualizations/LineChart/utils';

export const buildAreaStackedSeries = (props: {
  data: any[];
  relative: boolean;
  keys: string[];
  xKey: string;
  yKey: string;
  seriesKey: string;
  xScale(key: any): number;
  yScale: Record<string, AnyYScale>;
}): SeriesConfig => {
  const { keys, data, xKey, xScale, yKey, yScale, seriesKey, relative } = props;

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
              [seriesKey]: datum[seriesKey],
              [xKey]: datum[xKey],
              [yKey]: datum[yKey],
              countAdId: datum.countAdId,
              thumbnailUrl: datum.thumbnailUrl
            }
          }
        };
      }, {})
  );

  const yTotalByX = data.reduce<Record<string, number>>(
    (acc, s) => ({
      ...acc,
      [s[xKey]]: (acc[s[xKey]] || 0) + s[yKey]
    }),
    {}
  );

  const yTotalBySeries = data.reduce(
    (acc, s) => ({
      ...acc,
      [s[seriesKey]]: (acc[s[seriesKey]] || 0) + s[yKey]
    }),
    {}
  );

  let prev: Datum[] | null = null;
  const stackedSeries = [...keys].reverse().map<SeriesPointWithKey>((key) => {
    const res: SeriesPointWithKey = series.reduce((acc, stack, index) => {
      const start = prev?.[index]?.y1 || 0;
      const prevByX = series[index - 1];

      if (!stack[key]) {
        return [...acc];
      }

      const strokeWidth = 1;
      const x = stack[xKey];
      const multiplier = relative ? yScale[x].domain()[1] / yTotalByX[x] : 1;
      const y0 = parseValue(start);
      const y1 = Math.max(
        start + stack?.[key]?.[yKey] * multiplier,
        parseValue(yScale[x]?.invert(yScale[x](parseValue(start)) - strokeWidth * 2))
      );

      const datum: Datum = {
        key,
        index,
        x,
        y0,
        y1,
        summary: buildSummary({
          datum: stack[key] as Datum,
          frameTotal: yTotalByX[stack[xKey]] as number,
          groupTotal: yTotalBySeries[stack[key][seriesKey]] as number,
          prevY: prevByX && (prevByX[key][yKey] as number),
          yKey: yKey as string
        }),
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
    y: (d: Datum) => yScale[ancestors.x(d)](ancestors.y(d)) ?? 0,
    y0: (d: Datum) => yScale[ancestors.x(d)](ancestors.y0(d)) ?? 0,
    y1: (d: Datum) => yScale[ancestors.x(d)](ancestors.y1(d)) ?? 0
  };

  return {
    series: stackedSeries,
    ancestors,
    scales
  };
};

const parseValue = (value: number) => Math.max(0.0000000000001, value);
