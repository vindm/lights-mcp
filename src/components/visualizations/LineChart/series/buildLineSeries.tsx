import { AnyYScale } from '#/src/components/visualizations/Chart/types';
import {
  Data,
  Datum,
  SeriesConfig,
  SeriesPointWithKey
} from '#/src/components/visualizations/LineChart/types';
import { buildSummary } from '#/src/components/visualizations/LineChart/utils';
import { buildDataAxisKey } from '#/src/components/visualizations/utils';

export const buildLineSeries = (props: {
  data: Data[];
  keys: string[];
  xKey: string;
  yKeys: string[];
  seriesKeys: string[];
  xScale(key: any): number;
  yScale: Record<string, AnyYScale>;
}): SeriesConfig<number> => {
  const { keys, data, xKey, xScale, yKeys, yScale, seriesKeys } = props;

  const ancestors = {
    x: (d: Datum) => d.x as number,
    y: (d: Datum) => d.y as number
  };

  const scales = {
    x: (d: Datum) => xScale(ancestors.x(d)) ?? 0,
    y: (d: Datum) => {
      const scale = d.yKey && yScale[d.yKey] ? yScale[d.yKey] : Object.values(yScale)[0];
      return scale?.(ancestors.y(d) || 0) ?? 0;
    }
  };

  const series = yKeys?.flatMap<SeriesPointWithKey>((yKey) => {
    const getters = {
      x: (d: Data) => d?.[xKey] as number,
      y: (d: Data) => d?.[yKey] as number,
      series: (d: Data) => buildDataAxisKey(d, seriesKeys as any)
    };
    const frameTotals = data.reduce((acc, d) => {
      return { ...acc, [getters.x(d)]: (acc[getters.x(d)] || 0) + getters.y(d) };
    }, {});

    const groupTotals = data.reduce((acc, d) => {
      return { ...acc, [getters.series(d)]: (acc[getters.series(d)] || 0) + getters.y(d) };
    }, {});

    const newKeys = keys.length ? keys : [yKey];

    return newKeys.map<SeriesPointWithKey>((key) => {
      const values: Data[] = seriesKeys?.length
        ? data.filter((d) => getters.series(d) === key)
        : data;

      const sortedValues = values.sort((a, b) => Number(getters.x(a)) - Number(getters.x(b)));

      const res: Datum[] = sortedValues.map<Datum>((d, index) => {
        const x = getters.x(d);
        const y = getters.y(d);

        const summary = buildSummary({
          datum: d as Datum,
          frameTotal: frameTotals[x],
          groupTotal: groupTotals[getters.series(d)],
          prevY: getters.y(sortedValues[index - 1]),
          getters
        });

        const prev = d.previousPeriod
          ? {
              x: getters.x(d.previousPeriod),
              y: getters.y(d.previousPeriod)
            }
          : null;

        const seriesKey = keys?.length > 1 ? key : yKey;

        return {
          ...d,
          key: seriesKey,
          yKey,
          index,
          x,
          y,
          prev,
          summary
        };
      });

      const resWithKey = res as SeriesPointWithKey;
      resWithKey.key = keys?.length > 1 ? key : yKey;

      return resWithKey;
    });
  });

  return {
    series,
    ancestors,
    scales
  };
};
