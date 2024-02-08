'use client';
import React, { useRef } from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { useDateFieldState, useDateRangePickerState } from 'react-stately';
import { DateRange, useDateRangePicker, useLocale } from 'react-aria';
import {
  CalendarDate,
  createCalendar,
  getLocalTimeZone,
  startOfMonth,
  startOfWeek,
  today
} from '@internationalized/date';
import {
  Button,
  ButtonProps,
  classNames,
  Dropdown,
  DropdownProps,
  formatDateRange,
  RangeCalendar,
  useComponentInitialized
} from '#/packages/ui';
import { AriaDatePickerProps, DateValue } from '@react-types/datepicker';

type DateRangeFilterProps = {
  size: DropdownProps['size'];
  buttonProps?: DropdownProps['buttonProps'];
  value?: DateRange;
  className?: string;
  disabled?: DropdownProps['disabled'];
  onChange: (v: any) => void;
};
export default function DateRangeFilter(props: DateRangeFilterProps) {
  const ref = useRef(null);
  const state = useDateRangePickerState(props);
  const { startFieldProps, endFieldProps, calendarProps } = useDateRangePicker(props, state, ref);

  return (
    <Dropdown
      withChevron
      size={props.size}
      color={'tertiary'}
      open={state.isOpen}
      disabled={props.disabled}
      buttonProps={props.buttonProps}
      icon={CalendarIcon}
      iconProps={{
        className: classNames('w-4 h-4 group-focus-within:text-violet-700', 'text-gray-400')
      }}
      label={<DateRangeLabel start={startFieldProps} end={endFieldProps} />}
      onOpenChange={(isOpen) => (isOpen ? state.open() : state.close())}
    >
      <div className='flex p-2'>
        <RangeCalendar {...calendarProps} />
        <DataRangePresets
          onChange={(v: any) => {
            state.close();
            props.onChange(v);
          }}
        />
      </div>
    </Dropdown>
  );
}

const DataRangePresets: React.FC<{
  onChange: (v: any) => void;
}> = (props) => {
  const { onChange } = props;

  const now = today(getLocalTimeZone());
  const lastWeek = startOfWeek(now, 'en-US');
  const lastMonth = startOfMonth(now).subtract({ days: 1 });

  function createIntervalOnChange(subtractDays: number, t: CalendarDate) {
    return onChange({
      start: t.subtract({ days: subtractDays }).toString(),
      end: t.toString()
    });
  }

  return (
    <div className='group flex flex-col gap-2 pl-3 ml-3 justify-center border-l border-l-gray-200'>
      <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(7, now)}>
        Last 7 days
      </Button>
      <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(14, now)}>
        Last 14 days
      </Button>
      <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(30, now)}>
        Last 30 days
      </Button>
      <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(90, now)}>
        Last 90 days
      </Button>
      <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(365, now)}>
        Last 365 days
      </Button>
      <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(7, lastWeek)}>
        Previous week
      </Button>
      <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(30, lastMonth)}>
        Previous month
      </Button>
    </div>
  );
};

export const DateRangeLabel: React.FC<{
  start: AriaDatePickerProps<DateValue>;
  end: AriaDatePickerProps<DateValue>;
}> = (props) => {
  const { start, end } = props;

  const { locale } = useLocale();
  const inited = useComponentInitialized();
  const startState = useDateFieldState({
    ...start,
    locale: !inited ? 'en-GB' : locale,
    createCalendar
  });
  const endState = useDateFieldState({
    ...end,
    locale: !inited ? 'en-GB' : locale,
    createCalendar
  });

  const dateLabel = startState
    ? formatDateRange(new Date(startState.dateValue), new Date(endState.dateValue), {
        month: 'short'
      })
    : '';

  return dateLabel && <span>{dateLabel}</span>;
};
