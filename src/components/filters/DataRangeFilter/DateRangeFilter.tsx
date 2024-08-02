'use client';
import { CalendarIcon } from '@heroicons/react/24/outline';
import React, { useId, useRef } from 'react';
import { DateRange, useDateRangePicker } from 'react-aria';
import { useDateRangePickerState } from 'react-stately';
import {
  Dropdown,
  DropdownProps,
  RangeCalendar,
  Skeleton,
  classNames,
  useComponentInitialized
} from '#/packages/ui';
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

export const DateRangeFilter = React.memo((props: DateRangeFilterProps) => {
  const ref = useRef(null);

  const labelId = useId();
  const inited = useComponentInitialized();
  const state = useDateRangePickerState({ ...props, value: props.value?.period });
  const { startFieldProps, endFieldProps, calendarProps } = useDateRangePicker(
    { ...props, value: props.value?.period, 'aria-labelledby': labelId },
    state,
    ref
  );

  return (
    <Skeleton active={!inited}>
      <Dropdown
        withChevron
        size={props.size}
        color={'tertiary'}
        open={state.isOpen}
        disabled={props.disabled}
        isStatic={props.isStatic}
        buttonProps={{ 'data-testid': 'date-picker-dropdown', ...props.buttonProps }}
        icon={CalendarIcon}
        iconProps={{
          className: classNames('w-4 h-4 group-focus-within:text-violet-700', 'text-gray-400')
        }}
        label={
          inited ? (
            <DateRangeLabel
              id={labelId}
              start={startFieldProps}
              end={endFieldProps}
              timeRangeType={props.value?.timeRangeType}
            />
          ) : (
            'Placeholder'
          )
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
    </Skeleton>
  );
});

export default DateRangeFilter;
