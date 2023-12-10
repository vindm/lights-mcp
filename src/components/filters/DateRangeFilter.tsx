'use client';
import React, { useRef } from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { useDateFieldState, useDateRangePickerState } from 'react-stately';
import { useDateRangePicker, useLocale } from 'react-aria';
import {
  CalendarDate,
  createCalendar,
  getLocalTimeZone,
  startOfMonth,
  startOfWeek,
  today
} from '@internationalized/date';
import { Dropdown } from '#/src/components/Dropdown';
import { RangeCalendar } from '#/src/components/Calendar/RangeCalendar';
import { classNames } from '../../utils/classNames';
import Button, { ButtonProps } from '../Button';

type DateRangeFilterProps = {
  size: ButtonProps['size'];
  buttonProps?: ButtonProps;
  value?: {
    period: string;
  };
  className?: string;
  disabled?: boolean;
  onChange: (v: any) => void;
};
export default function DateRangeFilter(props: DateRangeFilterProps) {
  const state = useDateRangePickerState(props);
  const ref = useRef();
  const { startFieldProps, endFieldProps, calendarProps } = useDateRangePicker(props, state, ref);

  function createIntervalOnChange(subtractDays: number, t: CalendarDate) {
    state.close();
    return props.onChange({ start: t.subtract({ days: subtractDays }), end: t });
  }

  const now = today(getLocalTimeZone());
  const lastWeek = startOfWeek(now, 'en-US');
  const lastMonth = startOfMonth(now).subtract({ days: 1 });

  return (
    <Dropdown
      withChevron
      size={props.size}
      color={'tertiary'}
      open={state.isOpen}
      disabled={props.disabled}
      buttonProps={props.buttonProps}
      label={
        <>
          <CalendarIcon
            className={classNames(
              'w-4 h-4 mr-1 group-focus-within:text-violet-700',
              state.isOpen ? 'text-white' : 'text-gray-700'
            )}
          />
          <span className='flex gap-x-0.5'>
            <DateField {...startFieldProps} />
            <span aria-hidden='true' className='text-gray-500'>
              –
            </span>
            <DateField {...endFieldProps} />
          </span>
        </>
      }
      onOpenChange={(isOpen) => (isOpen ? state.open() : state.close())}
    >
      <div className='flex p-2'>
        <RangeCalendar {...calendarProps} />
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
          <Button size={'xs'} color='tertiary' onClick={() => createIntervalOnChange(7, lastWeek)}>
            Previous week
          </Button>
          <Button
            size={'xs'}
            color='tertiary'
            onClick={() => createIntervalOnChange(30, lastMonth)}
          >
            Previous month
          </Button>
        </div>
      </div>
    </Dropdown>
  );
}

export function DateField(props) {
  const { locale } = useLocale();
  const state = useDateFieldState({
    ...props,
    locale,
    createCalendar
  });

  const ref = useRef();
  //const {fieldProps} = useDateField(props, state, ref);

  return (
    <div className='flex'>
      {state.segments.map((segment, i) => (
        <DateSegment key={i} segment={segment} state={state} />
      ))}
    </div>
  );
}

function DateSegment({ segment, state }) {
  //let ref = useRef();
  //let {segmentProps} = useDateSegment(segment, state, ref);

  return <span>{segment.text}</span>;

  /*
    return (
        <div
            {...segmentProps}
            ref={ref}
            style={{
                ...segmentProps.style,
            }}
            className={`box-content tabular-nums text-right outline-none rounded-sm focus:bg-violet-600 focus:text-white group ${
                !segment.isEditable ? "text-gray-500" : "text-gray-800"
            }`}
        >
            {segment.isPlaceholder ? "" : segment.text}
        </div>
    );
     */
}
