import React from 'react';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Button, classNames } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/date-range/consts';

const DataRangePreset: React.FC<{
  timeRangeType: TIME_RANGE_TYPE;
  onChange: (v: TIME_RANGE_TYPE) => void;
  isActive: boolean;
}> = ({ timeRangeType, onChange, isActive }) => (
  <Button
    key={timeRangeType}
    size={'xs'}
    color={'neutral'}
    weight={'ghost'}
    className={classNames('text-left font-normal hover:bg-neutral-50', isActive && 'font-bold')}
    noBorder
    isStatic={isActive}
    onClick={() => onChange(timeRangeType)}
  >
    {TIME_RANGE_LABELS[timeRangeType]}
  </Button>
);

export const DataRangePresets: React.FC<{
  value?: TIME_RANGE_TYPE;
  onChange: (v: TIME_RANGE_TYPE) => void;
}> = ({ value, onChange }) => {
  return (
    <div
      className={
        'flex flex-col gap-4 pr-4 top-0 max-h-full h-full left-4 w-32 mr-4 py-3 pb-3 border-r border-r-gray-200 absolute overflow-y-scroll'
      }
    >
      <div className='group flex flex-col gap-1 justify-center'>
        {[TIME_RANGE_TYPE.CUSTOM, TIME_RANGE_TYPE.CUSTOM_LAST, TIME_RANGE_TYPE.CUSTOM_SINCE].map(
          (timeRangeType) => (
            <DataRangePreset
              key={timeRangeType}
              timeRangeType={timeRangeType}
              onChange={onChange}
              isActive={timeRangeType === value}
            />
          )
        )}
        <div className='w-full h-px my-1 bg-gray-200' />{' '}
        {[
          TIME_RANGE_TYPE.THIS_WEEK,
          TIME_RANGE_TYPE.THIS_MONTH,
          TIME_RANGE_TYPE.PREVIOUS_WEEK,
          TIME_RANGE_TYPE.PREVIOUS_MONTH,
          TIME_RANGE_TYPE.LAST_7_DAYS,
          TIME_RANGE_TYPE.LAST_14_DAYS,
          TIME_RANGE_TYPE.LAST_30_DAYS,
          TIME_RANGE_TYPE.LAST_90_DAYS
        ].map((timeRangeType) => (
          <DataRangePreset
            key={timeRangeType}
            timeRangeType={timeRangeType}
            onChange={onChange}
            isActive={timeRangeType === value}
          />
        ))}
      </div>
    </div>
  );
};
