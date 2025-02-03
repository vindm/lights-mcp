'use client';

import { CalendarIcon } from '@heroicons/react/24/outline';
import React, { useId, useRef } from 'react';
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
  onChange: (period: DateRange | null, timeRangeType?: TIME_RANGE_TYPE) => void;
};

export const DateRangeFilter = React.memo((props: DateRangeFilterProps) => {
  const ref = useRef(null);

  const labelId = useId();
  const state = useDateRangePickerState({ ...props, value: props.value?.period });
  const compareState = useDateRangePickerState({ ...props, value: props.compareValue?.period });

  const { startFieldProps, endFieldProps, calendarProps } = useDateRangePicker(
    { ...props, value: props.value?.period, 'aria-labelledby': labelId },
    state,
    ref
  );
  const compareDateRangePicker = useDateRangePicker(
    { ...props, value: props.compareValue?.period, 'aria-labelledby': labelId },
    compareState,
    ref
  );

  return (
    <Dropdown
      withChevron
      size={props.size}
      color={'white'}
      weight='outline'
      open={state.isOpen}
      disabled={props.disabled}
      isStatic={props.isStatic}
      buttonProps={{ 'data-testid': 'date-picker-dropdown', ...props.buttonProps }}
      icon={CalendarIcon}
      iconProps={{
        className: classNames('w-4 h-4 group-focus-within:text-primary-700', 'text-gray-400')
      }}
      label={
        <DateRangeLabel
          id={labelId}
          start={startFieldProps}
          end={endFieldProps}
          compareStart={compareDateRangePicker.startFieldProps}
          compareEnd={compareDateRangePicker.endFieldProps}
          isActive={state.isOpen}
          timeRangeType={props.value?.timeRangeType}
        />
      }
      onOpenChange={(isOpen) => (isOpen ? state.open() : state.close())}
    >
      {state.isOpen ? (
        <div className='flex p-4'>
          <RangeCalendar {...calendarProps} value={props.value?.period} />
          <DataRangePresets
            value={props.value?.timeRangeType}
            onChange={(v: TIME_RANGE_TYPE) => {
              state.close();
              props.onChange(null, v);
            }}
          />
        </div>
      ) : null}
    </Dropdown>
  );
});

export default DateRangeFilter;
