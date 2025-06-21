import { scaleSeries } from '#/src/components/visualizations/Chart/scale/scaleSeries';
import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import {
  Data,
  Datum,
  SeriesConfig,
  SeriesPointWithKey
} from '#/src/components/visualizations/LineChart/types';
import { buildSummary } from '#/src/components/visualizations/LineChart/utils';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export const buildAreaStackedSeries = (props: {
  data: any[];
  relative: boolean;
  keys: string[];
  xKey: string;
  yKeys: string[];
  seriesKeys: string[];
  xScale(key: any): number;
  yScale: Record<string, AnyYScale>;
}): SeriesConfig => {
  const { keys, data, xKey, xScale, yKeys, yScale, seriesKeys, relative } = props;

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

  const series =
    yKeys?.flatMap<SeriesPointWithKey>((yKey) => {
      const getters = {
        x: (d: Data) => d?.[xKey] as number,
        y: (d: Data) => d?.[yKey] as number,
        series: (d: Data) => buildDataAxisKey(d, seriesKeys)
      };

      const seriesData: any[] = Object.values(
        data
          .sort((a, b) => Number(getters.x(a)) - Number(getters.x(b)))
          .reduce((acc, datum) => {
            return {
              ...acc,
              [getters.x(datum)]: {
                ...acc[getters.x(datum)],
                x: getters.x(datum),
                [xKey]: getters.x(datum),
                [getters.series(datum)]: {
                  [xKey]: getters.x(datum),
                  [yKey]: getters.y(datum),
                  ...seriesKeys.reduce((acc, key) => ({ ...acc, [key]: datum[key] }), {}),
                  x: getters.x(datum),
                  y: getters.y(datum),
                  series: getters.series(datum),
                  previousPeriod: datum.previousPeriod,
                  prev: datum.previousPeriod
                    ? {
                        x: getters.x(datum.previousPeriod),
                        y: getters.y(datum.previousPeriod),
                        series: getters.series(datum.previousPeriod)
                      }
                    : null,
                  countAdId: datum.countAdId,
                  thumbnailUrl: datum.thumbnailUrl
                }
              }
            };
          }, {})
      );

      const frameTotals = data.reduce<Record<string, number>>(
        (acc, datum) => ({
          ...acc,
          [getters.x(datum)]: (acc[getters.x(datum)] || 0) + getters.y(datum)
        }),
        {}
      );

      const groupTotals = data.reduce(
        (acc, datum) => ({
          ...acc,
          [buildDataAxisKey(datum, seriesKeys)]:
            (acc[buildDataAxisKey(datum, seriesKeys)] || 0) + getters.y(datum)
        }),
        {}
      );

      let prev: Datum[] | null = null;
      const stackedSeries = [...keys].reverse().map<SeriesPointWithKey>((key, _keyIndex) => {
        const res: SeriesPointWithKey = seriesData.reduce((acc, stack, stackIndex) => {
          const x = stack.x;
          const start = prev?.[stackIndex]?.y1 || yScale[x].range()[0];
          const prevStack = seriesData[stackIndex - 1];

          if (!stack[key]) {
            return [...acc];
          }

          const d = keys.reduce((acc, okey) => ({ ...acc, [okey]: stack[okey]?.y || 0 }), {});
          const multiplier =
            relative && frameTotals[x] ? yScale[x].domain()[1] / frameTotals[x] : 1;
          const scaledValues = scaleSeries(d, keys, yScale[x], multiplier);

          const y0 = parseValue(start);
          const y1 = parseValue(start) - (scaledValues[key].size || 0);

          const summary = buildSummary({
            datum: stack[key] as Datum,
            frameTotal: frameTotals[stack.x] as number,
            groupTotal: groupTotals[stack[key].series] as number,
            prevY: prevStack && (prevStack[key].y as number),
            getters
          });

          const seriesKey = keys?.length > 1 ? key : yKey;

          const datum: Datum = {
            key: seriesKey,
            yKey,
            index: stackIndex,
            x,
            y0,
            y1,
            summary,
            ...stack[key]
          };

          return [...acc, datum];
        }, []);

        res.key = keys?.length > 1 ? key : yKey;
        prev = res;

        return res;
      });

      return stackedSeries;
    }) || [];

  return {
    series,
    ancestors,
    scales
  };
};

const parseValue = (value: number) => Math.max(0.0000000000001, value);
