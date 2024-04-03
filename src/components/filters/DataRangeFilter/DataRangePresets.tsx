import React from 'react';
import { Button } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/DataRangeFilter/consts';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const DataRangePresets: React.FC<{
  value: TIME_RANGE_TYPE;
  onChange: (v: TIME_RANGE_TYPE) => void;
}> = (props) => {
  const { value, onChange } = props;

  return (
    <div className='group flex flex-col gap-2 pl-3 ml-3 justify-center border-l border-l-gray-200'>
      {[
        TIME_RANGE_TYPE.LAST_7_DAYS,
        TIME_RANGE_TYPE.LAST_14_DAYS,
        TIME_RANGE_TYPE.LAST_30_DAYS,
        TIME_RANGE_TYPE.LAST_90_DAYS,
        TIME_RANGE_TYPE.PREVIOUS_WEEK,
        TIME_RANGE_TYPE.PREVIOUS_MONTH
      ].map((timeRangeType) => (
        <Button
          key={timeRangeType}
          size={'xs'}
          color='tertiary'
          isActive={timeRangeType === value}
          isStatic={timeRangeType === value}
          onClick={() => onChange(timeRangeType)}
        >
          {TIME_RANGE_LABELS[timeRangeType]}
        </Button>
      ))}
    </div>
  );
};
