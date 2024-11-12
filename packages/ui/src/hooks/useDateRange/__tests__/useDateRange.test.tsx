import { renderHook } from '@testing-library/react';
import { AriaDatePickerProps, DateValue, useLocale } from 'react-aria';
import { useDateFieldState } from 'react-stately';
import { formatDateRange } from '../../../utils/date';
import { useComponentInitialized } from '../../useComponentInitialized';
import { UseDateRangeProps, useDateRange } from '../useDateRange';

jest.mock('react-aria', () => ({
  useLocale: jest.fn()
}));

jest.mock('react-stately', () => ({
  useDateFieldState: jest.fn()
}));

jest.mock('../../../utils/date', () => ({
  formatDateRange: jest.fn()
}));

jest.mock('../../useComponentInitialized', () => ({
  useComponentInitialized: jest.fn()
}));

describe('useDateRange', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize date fields with en-GB locale if not initialized', () => {
    (useLocale as jest.Mock).mockReturnValue({ locale: 'en-GB' });
    (useComponentInitialized as jest.Mock).mockReturnValue(false);
    (useDateFieldState as jest.Mock).mockImplementation((props) => ({
      dateValue: props.value,
      setValue: jest.fn()
    }));

    const startProps: AriaDatePickerProps<DateValue> = {
      // @ts-expect-error - value is not a valid prop
      value: new Date('2023-01-01')
    };

    const endProps: AriaDatePickerProps<DateValue> = {
      // @ts-expect-error - value is not a valid prop
      value: new Date('2023-01-02')
    };

    const props: UseDateRangeProps = {
      start: startProps,
      end: endProps
    };

    const { result } = renderHook(() => useDateRange(props));

    expect(useDateFieldState).toHaveBeenCalledWith(expect.objectContaining({ locale: 'en-GB' }));
    expect(result.current.startState.dateValue).toEqual(new Date('2023-01-01'));
    expect(result.current.endState.dateValue).toEqual(new Date('2023-01-02'));
  });

  it('should initialize date fields with provided locale if initialized', () => {
    (useLocale as jest.Mock).mockReturnValue({ locale: 'en-GB' });
    (useComponentInitialized as jest.Mock).mockReturnValue(true);
    (useDateFieldState as jest.Mock).mockImplementation((props) => ({
      dateValue: props.value,
      setValue: jest.fn()
    }));

    const startProps: AriaDatePickerProps<DateValue> = {
      // @ts-expect-error - value is not a valid prop
      value: new Date('2023-01-01')
    };

    const endProps: AriaDatePickerProps<DateValue> = {
      // @ts-expect-error - value is not a valid prop
      value: new Date('2023-01-02')
    };

    const props: UseDateRangeProps = {
      start: startProps,
      end: endProps
    };

    const { result } = renderHook(() => useDateRange(props));

    expect(useDateFieldState).toHaveBeenCalledWith(expect.objectContaining({ locale: 'en-GB' }));
    expect(result.current.startState.dateValue).toEqual(new Date('2023-01-01'));
    expect(result.current.endState.dateValue).toEqual(new Date('2023-01-02'));
  });

  it('should format date range label correctly', () => {
    (useLocale as jest.Mock).mockReturnValue({ locale: 'en-GB' });
    (useComponentInitialized as jest.Mock).mockReturnValue(true);
    (useDateFieldState as jest.Mock).mockImplementation((props) => ({
      dateValue: props.value,
      setValue: jest.fn()
    }));
    (formatDateRange as jest.Mock).mockReturnValue('Jan 1 - Jan 2, 2023');

    const startProps: AriaDatePickerProps<DateValue> = {
      // @ts-expect-error - value is not a valid prop
      value: new Date('2023-01-01')
    };

    const endProps: AriaDatePickerProps<DateValue> = {
      // @ts-expect-error - value is not a valid prop
      value: new Date('2023-01-02')
    };

    const props: UseDateRangeProps = {
      start: startProps,
      end: endProps,
      dateFormat: { month: 'short' }
    };

    const { result } = renderHook(() => useDateRange(props));

    expect(result.current.label).toBe('Jan 1 - Jan 2, 2023');
    expect(formatDateRange).toHaveBeenCalledWith(new Date('2023-01-01'), new Date('2023-01-02'), {
      locale: 'en-GB',
      month: 'short',
      timeZone: 'UTC'
    });
  });
});
