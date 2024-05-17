import React, { useEffect, useState } from 'react';
import { Select } from '#/packages/ui';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment,
  TimeBucket
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const TimeBucketSelect: React.FC<{
  model: AdBreakdownModel;
  seriesColumn?: AdBreakdownSpecsColumn;
}> = (props) => {
  const { model, seriesColumn } = props;

  const [timeBucket, setTimeBucket] = useState(seriesColumn?.timeBucket || TimeBucket.DAILY);

  useEffect(() => {
    setTimeBucket(seriesColumn?.timeBucket || TimeBucket.DAILY);
  }, [seriesColumn?.timeBucket]);

  return (
    <Select
      value={timeBucket}
      options={[
        {
          label: 'Daily',
          value: TimeBucket.DAILY
        },
        {
          label: 'Weekly',
          value: TimeBucket.WEEKLY
        },
        {
          label: 'Monthly',
          value: TimeBucket.MONTHLY
        }
      ]}
      onChange={(timeBucket) => {
        setTimeBucket(timeBucket as TimeBucket);

        seriesColumn &&
          model.setVisualizationColumns(
            [
              {
                ...seriesColumn,
                timeBucket: timeBucket as TimeBucket
              }
            ],
            AxisAssignment.X
          );
      }}
    />
  );
};
