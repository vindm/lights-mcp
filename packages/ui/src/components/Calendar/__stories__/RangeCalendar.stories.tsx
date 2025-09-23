import { createCalendar } from '@internationalized/date';
import type { Meta, StoryObj } from '@storybook/nextjs';
import { useRef } from 'react';
import { useLocale, useRangeCalendar } from 'react-aria';
import { useRangeCalendarState } from 'react-stately';
import { RangeCalendar } from '../RangeCalendar';

const meta = {
  title: 'Data Display/Calendar/RangeCalendar',
  component: RangeCalendar,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof RangeCalendar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const { locale } = useLocale();
    const rangeCalendarRef = useRef(null);

    const rangeCalendarState = useRangeCalendarState({
      locale,
      createCalendar,
      visibleDuration: { months: 1 }
    });

    const { calendarProps, prevButtonProps, nextButtonProps, title } = useRangeCalendar(
      {},
      rangeCalendarState,
      rangeCalendarRef
    );

    return (
      <RangeCalendar
        rangeCalendarProps={calendarProps}
        prevButtonProps={prevButtonProps}
        nextButtonProps={nextButtonProps}
        title={title}
        rangeCalendarRef={rangeCalendarRef}
        rangeCalendarState={rangeCalendarState}
      />
    );
  }
};
