import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { CustomDimension } from '#/packages/custom-dimension/types/CustomDimension';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { FieldGoalDirection, ModelField } from '#/packages/model-field/types/ModelField';
import { getBreakdownsPropertyNames } from '#/packages/model-field/utils/getBreakdownsPropertyNames';
import { Summary } from '#/src/components/visualizations/AdBreakdownTable/summary/useSummaryQuery';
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
  breakdowns: (Breakdown | CustomDimension)[],
  queryResult: AdBreakdownResult['result'],
  summary: Summary
): TableSummary => {
  return Object.entries(summary || {}).reduce((acc, [propertyName, summary]) => {
    const items = (queryResult || []).filter((item) => Boolean(item[propertyName]));
    const shouldBeMore = summary.goalDirection === FieldGoalDirection.HIGHER;
    const breakdownNames = getBreakdownsPropertyNames(breakdowns);

    const sorted = items
      .filter((item) =>
        shouldBeMore ? item[propertyName] > summary.avg : item[propertyName] < summary.avg
      )
      .map((item) =>
        breakdownNames.reduce((acc, breakdown) => ({ ...acc, [breakdown]: item[breakdown] }), {
          diff: Math.abs(item[propertyName] - summary.avg)
        })
      )
      .sort((a, b) => (a.diff > b.diff ? -1 : 1));

    const clusters = sorted.length
      ? kMeans(
          sorted.map((item) => [item.diff]),
          Math.min(4, sorted.length)
        )
      : [];

    const top = sorted.map((item, i) => ({
      ...item,
      cluster: clusters[i] || 0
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
