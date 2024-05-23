import React, { useEffect, useState } from 'react';
import { Select } from '#/packages/ui';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment,
  TimeBucket
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

const timeBucketOptions = [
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
];

export const TimeBucketSelect: React.FC<{
  model: AdBreakdownModel;
  seriesColumn?: AdBreakdownSpecsColumn;
}> = (props) => {
  const { model, seriesColumn } = props;

  const [timeBucket, setTimeBucket] = useState(seriesColumn?.timeBucket || TimeBucket.DAILY);

  const handleChange = (timeBucket: TimeBucket) => {
    setTimeBucket(timeBucket);

    seriesColumn &&
      model.setVisualizationColumns(
        [
          {
            ...seriesColumn,
            timeBucket: timeBucket
          }
        ],
        AxisAssignment.X
      );
  };

  useEffect(() => {
    setTimeBucket(seriesColumn?.timeBucket || TimeBucket.DAILY);
  }, [seriesColumn?.timeBucket]);

  return <Select value={timeBucket} options={timeBucketOptions} onChange={handleChange} />;
};
