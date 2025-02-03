import { scaleSeries } from '#/src/components/visualizations/Chart/scale/scaleSeries';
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
              previousPeriod: datum.previousPeriod,
              prev: datum.previousPeriod
                ? {
                    x: datum.previousPeriod[xKey],
                    y: datum.previousPeriod[yKey]
                  }
                : null,
              countAdId: datum.countAdId,
              thumbnailUrl: datum.thumbnailUrl
            }
          }
        };
      }, {})
  );

  console.log({ series });

  const frameTotals = data.reduce<Record<string, number>>(
    (acc, s) => ({
      ...acc,
      [s[xKey]]: (acc[s[xKey]] || 0) + s[yKey]
    }),
    {}
  );

  const groupTotals = data.reduce(
    (acc, s) => ({
      ...acc,
      [s[seriesKey]]: (acc[s[seriesKey]] || 0) + s[yKey]
    }),
    {}
  );

  let prev: Datum[] | null = null;
  const stackedSeries = [...keys].reverse().map<SeriesPointWithKey>((key, keyIndex) => {
    const res: SeriesPointWithKey = series.reduce((acc, stack, index) => {
      const x = stack[xKey];
      const start = prev?.[index]?.y1 || yScale[x].range()[0];
      const prevStack = series[index - 1];

      if (!stack[key]) {
        return [...acc];
      }

      const d = keys.reduce((acc, okey) => ({ ...acc, [okey]: stack[okey]?.[yKey] || 0 }), {});
      const multiplier = relative && frameTotals[x] ? yScale[x].domain()[1] / frameTotals[x] : 1;
      const scaledValues = scaleSeries(d, keys, yScale[x], multiplier);

      const y0 = parseValue(start);
      const y1 = parseValue(start) - (scaledValues[key].size || 0);

      const summary = buildSummary({
        datum: stack[key] as Datum,
        frameTotal: frameTotals[stack[xKey]] as number,
        groupTotal: groupTotals[stack[key][seriesKey]] as number,
        prevY: prevStack && (prevStack[key][yKey] as number),
        yKey: yKey as string
      });

      const datum: Datum = {
        key,
        index,
        x,
        y0,
        y1,
        summary,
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
    y: (d: Datum) => ancestors.y(d) ?? 0,
    y0: (d: Datum) => ancestors.y0(d) ?? 0,
    y1: (d: Datum) => ancestors.y1(d) ?? 0
  };

  return {
    series: stackedSeries,
    ancestors,
    scales
  };
};

const parseValue = (value: number) => Math.max(0.0000000000001, value);
