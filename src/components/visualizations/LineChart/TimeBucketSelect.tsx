import React, { useEffect, useState, useTransition } from 'react';
import { Key } from 'react-aria-components';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { DropdownMenuProps, Select } from '#/packages/ui';

export const timeBucketOptions = [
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

export const TimeBucketSelect: React.FC<
  {
    value?: TimeBucket | null;
    onChange: (value: TimeBucket | null) => void;
  } & DropdownMenuProps
> = (props) => {
  const { value, onChange, ...rest } = props;
  const [_, startTransition] = useTransition();

  const [timeBucket, setTimeBucket] = useState(value || TimeBucket.DAILY);

  useEffect(() => {
    if (timeBucket !== value) {
      setTimeBucket(value || TimeBucket.DAILY);
    }
  }, [value]);

  const handleChange = (timeBucket: Key | Key[]) => {
    setTimeBucket(timeBucket as TimeBucket);
    startTransition(() => onChange(timeBucket as TimeBucket));
  };

  return (
    <Select
      color={'white'}
      weight='outline'
      value={timeBucket}
      options={timeBucketOptions}
      onChange={handleChange}
      {...rest}
    />
  );
};
