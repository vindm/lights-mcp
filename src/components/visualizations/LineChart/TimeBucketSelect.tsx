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
  selectedColumn?: AdBreakdownSpecsColumn;
}> = (props) => {
  const { model, selectedColumn } = props;

  const [timeBucket, setTimeBucket] = useState(selectedColumn?.timeBucket || TimeBucket.DAILY);

  useEffect(() => {
    setTimeBucket(selectedColumn?.timeBucket || TimeBucket.DAILY);
  }, [selectedColumn?.timeBucket]);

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

        selectedColumn &&
          model.setAxisColumns(
            [
              {
                ...selectedColumn,
                timeBucket: timeBucket as TimeBucket
              }
            ],
            AxisAssignment.Y
          );
      }}
    />
  );
};
