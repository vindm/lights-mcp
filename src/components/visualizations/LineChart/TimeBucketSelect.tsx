import React, { useEffect, useState, useTransition } from 'react';
import { Key } from 'react-aria-components';
import { Select } from '#/packages/ui';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment,
  TimeBucket
} from '#/src/types/AdBreakdownModel';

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
  value?: TimeBucket | null;
  onChange: (value: TimeBucket | null) => void;
}> = (props) => {
  const { value, onChange } = props;
  const [_, startTransition] = useTransition();

  const [timeBucket, setTimeBucket] = useState(value || TimeBucket.DAILY);

  useEffect(() => {
    if (timeBucket !== value) {
      setTimeBucket(value || TimeBucket.DAILY);
    }
  }, [value]);

  const handleChange = (timeBucket: Key) => {
    setTimeBucket(timeBucket as TimeBucket);
    startTransition(() => onChange(timeBucket as TimeBucket));
  };

  return (
    <Select
      value={timeBucket}
      options={timeBucketOptions}
      onChange={handleChange}
      buttonProps={{
        className: 'bg-neutral-50'
      }}
    />
  );
};
