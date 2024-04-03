import scaleCluster from 'd3-scale-cluster';
import { Summary } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
import { FieldGoalDirection, ModelField } from '#/src/types/ModelField';
import { kMeans } from './kMeans';

export type TableSummaryTop = Record<string, any> & {
  diff: number;
  cluster: number;
};
export type TableSummary = Record<
  ModelField['propertyName'],
  ModelField & {
    sum: number;
    avg: number;
    top: TableSummaryTop[];
  }
>;

export const calcSummary = (
  breakdown: Breakdown,
  queryResult: AdBreakdownResult['result'],
  summary: Summary
): TableSummary => {
  return Object.entries(summary || {}).reduce((acc, [propertyName, summary]) => {
    const items = (queryResult || []).filter((item) => Boolean(item[propertyName]));
    const shouldBeMore = summary.goalDirection === FieldGoalDirection.HIGHER;

    const sorted = items
      .filter((item) =>
        shouldBeMore ? item[propertyName] > summary.avg : item[propertyName] < summary.avg
      )
      .map((item) => ({
        [breakdown]: item[breakdown],
        diff: Math.abs(item[propertyName] - summary.avg)
      }))
      .sort((a, b) => (a.diff > b.diff ? -1 : 1));

    const clusters = sorted.length
      ? kMeans(
          sorted.map((item) => [item.diff]),
          Math.min(4, sorted.length)
        )
      : [];

    // const baseScale = sorted.length
    //   ? scaleCluster()
    //       .domain(sorted.map((item) => item.diff))
    //       .range([0, 1, 2, 3])
    //   : null;
    // const scale = (val) => (baseScale ? baseScale(val) + (4 - Math.min(top?.length, 4)) : 0);

    const top = sorted.map((item, i) => ({
      ...item,
      cluster: clusters[i] || 0
      // cluster2: scale(item.diff)
    }));

    return {
      ...acc,
      [propertyName]: {
        ...summary,
        top
      }
    };
  }, {});
};
