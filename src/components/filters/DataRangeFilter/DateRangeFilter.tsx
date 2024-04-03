'use client';
import { CalendarIcon } from '@heroicons/react/24/outline';
import React, { useRef } from 'react';
import { DateRange, useDateRangePicker } from 'react-aria';
import { useDateRangePickerState } from 'react-stately';
import { Dropdown, DropdownProps, RangeCalendar, classNames } from '#/packages/ui';
import { DataRangePresets } from '#/src/components/filters/DataRangeFilter/DataRangePresets';
import { DateRangeLabel } from '#/src/components/filters/DataRangeFilter/DateRangeLabel';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

type DateRangeFilterProps = Pick<
  DropdownProps,
  'size' | 'isStatic' | 'disabled' | 'buttonProps'
> & {
  value: { period: DateRange | null; timeRangeType?: TIME_RANGE_TYPE };
  className?: string;
  onChange: (period: any, timeRangeType?: TIME_RANGE_TYPE) => void;
};

export default function DateRangeFilter(props: DateRangeFilterProps) {
  const ref = useRef(null);

  const state = useDateRangePickerState({ ...props, value: props.value?.period });
  const { startFieldProps, endFieldProps, calendarProps } = useDateRangePicker(
    { ...props, value: props.value?.period },
    state,
    ref
  );

  return (
    <Dropdown
      withChevron
      size={props.size}
      color={'tertiary'}
      open={state.isOpen}
      disabled={props.disabled}
      isStatic={props.isStatic}
      buttonProps={props.buttonProps}
      icon={CalendarIcon}
      iconProps={{
        className: classNames('w-4 h-4 group-focus-within:text-violet-700', 'text-gray-400')
      }}
      label={
        <DateRangeLabel
          start={startFieldProps}
          end={endFieldProps}
          timeRangeType={props.value?.timeRangeType}
        />
      }
      onOpenChange={(isOpen) => (isOpen ? state.open() : state.close())}
    >
      <div className='flex p-2'>
        <RangeCalendar {...calendarProps} value={props.value?.period} />
        <DataRangePresets
          value={props.value?.timeRangeType}
          onChange={(v: TIME_RANGE_TYPE) => {
            state.close();
            props.onChange(null, v);
          }}
        />
      </div>
    </Dropdown>
  );
}
