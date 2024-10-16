import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Button, Tooltip } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/DataRangeFilter/consts';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const DataRangePresets: React.FC<{
  value: TIME_RANGE_TYPE;
  onChange: (v: TIME_RANGE_TYPE) => void;
}> = (props) => {
  const { value, onChange } = props;

  return (
    <div className={'flex flex-col gap-4 pl-4 ml-4 py-1.5 border-l border-l-gray-200'}>
      <div data-tooltip-id={'presets-tooltip'} className={'flex items-center gap-x-2'}>
        <h3 className={'text-[10px] leading-6 text-gray-700 uppercase tracking-widest'}>
          Dynamic date range
        </h3>
        <QuestionMarkCircleIcon className={'w-4 h-4 text-gray-500'} />
      </div>
      <Tooltip
        id={'presets-tooltip'}
        positionStrategy={'fixed'}
        content={
          'These dynamic presets automatically adjust to display relevant data for the selected time period, eliminating manual date range adjustments'
        }
      />
      <div className='group flex flex-col gap-2 justify-center'>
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
            color='neutral'
            noBorder={timeRangeType === value}
            className={timeRangeType === value ? 'bg-gray-200 text-black' : 'bg-gray-50'}
            isActive={timeRangeType === value}
            isStatic={timeRangeType === value}
            onClick={() => onChange(timeRangeType)}
          >
            {TIME_RANGE_LABELS[timeRangeType]}
          </Button>
        ))}
      </div>
    </div>
  );
};
