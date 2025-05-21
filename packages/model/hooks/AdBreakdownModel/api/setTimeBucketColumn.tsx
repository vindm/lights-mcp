import { AdBreakdownSpecs, TimeBucket } from '#/packages/model/types/AdBreakdownModel';

export const setTimeBucketColumn = (modelData: AdBreakdownSpecs, timeBucket: TimeBucket | null) => {
  return {
    ...modelData,
    visualization: {
      ...modelData.visualization,
      columns: modelData.visualization?.columns.map((c) =>
        c.propertyName === 'dateStart'
          ? {
              ...c,
              timeBucket
            }
          : c
      )
    }
  } as AdBreakdownSpecs;
};
