import { createCalendar } from '@internationalized/date';
import { AriaDatePickerProps, DateValue } from '@react-types/datepicker';
import React from 'react';
import { useLocale } from 'react-aria';
import { useDateFieldState } from 'react-stately';
import { formatDateRange, useComponentInitialized } from '#/packages/ui';
import { TIME_RANGE_LABELS } from '#/src/components/filters/DataRangeFilter/consts';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const DateRangeLabel: React.FC<{
  start: AriaDatePickerProps<DateValue>;
  end: AriaDatePickerProps<DateValue>;
  timeRangeType: TIME_RANGE_TYPE;
}> = (props) => {
  const { start, end, timeRangeType } = props;
  console.log('START', start);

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
        month: 'short',
        timeZone: 'UTC'
      })
    : '';

  const timeRangeLabel =
    timeRangeType === TIME_RANGE_TYPE.CUSTOM ? '' : TIME_RANGE_LABELS[timeRangeType];

  return (
    dateLabel && (
      <div className={'flex items-center truncate gap-x-1'}>
        {timeRangeLabel ? <span className={'text-gray-500'}>{timeRangeLabel}:</span> : null}
        <span>{dateLabel}</span>
      </div>
    )
  );
};
