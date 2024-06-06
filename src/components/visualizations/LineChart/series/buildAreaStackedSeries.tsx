import {
  Datum,
  SeriesConfig,
  SeriesPointWithKey
} from '#/src/components/visualizations/LineChart/types';
import { FieldRenderFormat } from '#/src/types/ModelField';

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
  const stackedSeries = keys.map<SeriesPointWithKey>((key) => {
    const res: SeriesPointWithKey = series.reduce((acc, stack, index) => {
      const start = prev?.[index]?.y1 || 0;

      try {
        const prevByX = series[index - 1];
        const prevY = prevByX && prevByX[key][yKey];

        const datum: Datum = {
          key,
          index,
          x: stack[xKey],
          y0: start,
          y1: start + Math.max(stack[key][yKey], (2 * yScale.domain()[1]) / yScale.range()[0]),
          summary: {
            fromDayTotal: stack[key][yKey] / yTotalByX[stack[xKey]],
            fromAdTotal: stack[key][yKey] / yTotalBySeries[stack[key][seriesKey]],
            dayChange: prevY ? (stack[key][yKey] - prevY) / prevY : 0
          },
          ...stack[key]
        };

        return [...acc, datum];
      } catch (e) {
        // debugger;
      }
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

enum SummaryField {
  DAY_CHANGE = 'dayChange',
  FROM_DAY_TOTAL = 'fromDayTotal',
  FROM_AD_TOTAL = 'fromAdTotal',
  FROM_AVG = 'fromAverage'
}

const SUMMARY_FIELDS_DECL = {
  [SummaryField.DAY_CHANGE]: {
    renderFormat: FieldRenderFormat.PERCENTAGE
  },
  [SummaryField.FROM_DAY_TOTAL]: {
    renderFormat: FieldRenderFormat.PERCENTAGE
  },
  [SummaryField.FROM_AD_TOTAL]: {
    renderFormat: FieldRenderFormat.PERCENTAGE
  },
  [SummaryField.FROM_AVG]: {
    renderFormat: FieldRenderFormat.PERCENTAGE
  }
};
