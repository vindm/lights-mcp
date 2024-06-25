import { createCalendar } from '@internationalized/date';
import { AriaDatePickerProps, DateValue } from '@react-types/datepicker';
import { useLocale } from 'react-aria';
import { useDateFieldState } from 'react-stately';
import { DateFormat, formatDateRange, useComponentInitialized } from '#/packages/ui';

export interface UseDateRangeProps {
  start: AriaDatePickerProps<DateValue>;
  end: AriaDatePickerProps<DateValue>;
  dateFormat?: DateFormat;
}

export const useDateRange = (props: UseDateRangeProps) => {
  const { start, end, dateFormat = {} } = props;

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

  const label = startState
    ? formatDateRange(new Date(startState.dateValue), new Date(endState.dateValue), {
        month: 'short',
        ...dateFormat
      })
    : '';

  return {
    startState,
    endState,
    label
  };
};
