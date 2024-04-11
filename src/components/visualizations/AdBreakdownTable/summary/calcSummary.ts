import { Breakdown } from '#/src/types/Breakdown';
import { FieldGoalDirection, ModelField } from '#/src/types/ModelField';
import { kMeans } from './kMeans';

export type Summary = Record<
  ModelField['propertyName'],
  ModelField & {
    shouldBeMore: boolean;
    sum: number;
    avg: number;
    top: any[];
  }
>;

export const calcSummary = (
  breakdown: Breakdown,
  dataFields: ModelField[] = [],
  queryResult: any[] = [],
  totalSpend: number
): Summary => {
  return dataFields?.reduce((acc, field) => {
    if (field.fieldType === 'DIMENSION') {
      return acc;
    }

    const items = (queryResult || []).filter((item) => Boolean(item[field.propertyName]));

    const sum = items.reduce((acc, item) => acc + item[field.propertyName], 0);

    const avg = items.length ? sum / items.length : 0;

    const wtdAvg =
      field.propertyName === 'spend' || !totalSpend
        ? avg
        : // When calculating the average of the KPI, we first weigh each group based on how much they have spent.
          // By using weighted averages, we get a final result that is more reflective of the performance of the set as a whole,
          // and eliminate potential outliers caused by data that is high due to limited data size
          // (for example, an ad that has very high ROAS due to low ad spend).
          items.reduce((acc, item) => {
            const weighted = item[field.propertyName] * (item['spend'] / totalSpend);

            return acc + weighted;
          }, 0);

    const avgForDiff = avg;
    const shouldBeMore = field.goalDirection === FieldGoalDirection.HIGHER;

    const sorted = items
      .filter((item) =>
        shouldBeMore ? item[field.propertyName] > avgForDiff : item[field.propertyName] < avgForDiff
      )
      .map((item) => ({
        [breakdown]: item[breakdown],
        diff: Math.abs(item[field.propertyName] - avgForDiff)
      }))
      .sort((a, b) => (a.diff > b.diff ? -1 : 1));

    const clusters = sorted.length
      ? kMeans(
          sorted.map((item) => [item.diff]),
          Math.min(4, sorted.length)
        )
      : [];

    const top = sorted.map((item, i) => ({ ...item, cluster: clusters[i] || 0 }));

    return {
      ...acc,
      [field.propertyName]: {
        sum,
        avg: avg,
        weightedAvg: wtdAvg,
        top
      }
    };
  }, {});
};
