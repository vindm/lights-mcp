import { getLocalTimeZone, startOfMonth, startOfWeek, today } from '@internationalized/date';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriodFromRangeType } from '../createPeriodFromRangeType';

jest.mock('@internationalized/date', () => ({
  getLocalTimeZone: jest.fn(),
  startOfMonth: jest.fn(),
  startOfWeek: jest.fn(),
  today: jest.fn()
}));

describe('createPeriodFromRangeType', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockDate = (
    dateString: string
  ): {
    toString: jest.Mock;
    subtract: jest.Mock;
  } => ({
    toString: jest.fn().mockReturnValue(dateString),
    subtract: jest.fn(({ days }: { days: number }) => mockDate(`mock-date-minus-${days}`))
  });

  const mockToday = (dateString: string) => {
    const date = mockDate(dateString);
    (today as jest.Mock).mockReturnValue(date);
    (getLocalTimeZone as jest.Mock).mockReturnValue('mock-time-zone');
    (startOfWeek as jest.Mock).mockReturnValue(mockDate('mock-start-of-week'));
    (startOfMonth as jest.Mock).mockReturnValue(mockDate('mock-start-of-month'));
  };

  it('should return correct period for LAST_7_DAYS', () => {
    mockToday('mock-today');

    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.LAST_7_DAYS);
    expect(result).toEqual({
      start: 'mock-date-minus-6',
      end: 'mock-date-minus-1'
    });
    expect(today).toHaveBeenCalledWith('mock-time-zone');
  });

  it('should return correct period for PREVIOUS_WEEK', () => {
    mockToday('mock-today');

    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.PREVIOUS_WEEK);
    expect(result).toEqual({
      start: 'mock-date-minus-6',
      end: 'mock-start-of-week'
    });
    expect(today).toHaveBeenCalledWith('mock-time-zone');
  });

  it('should return correct period for PREVIOUS_MONTH', () => {
    mockToday('mock-today');

    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.PREVIOUS_MONTH);
    expect(result).toEqual({
      start: 'mock-start-of-month',
      end: 'mock-date-minus-1'
    });
    expect(today).toHaveBeenCalledWith('mock-time-zone');
  });

  it('should return null for CUSTOM', () => {
    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.CUSTOM);
    expect(result).toBeNull();
  });

  it('should return correct period for default time range type (LAST_14_DAYS)', () => {
    mockToday('mock-today');

    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.LAST_14_DAYS);
    expect(result).toEqual({
      start: 'mock-date-minus-13',
      end: 'mock-date-minus-1'
    });
    expect(today).toHaveBeenCalledWith('mock-time-zone');
  });
});
