import {
  endOfMonth,
  endOfWeek,
  getLocalTimeZone,
  startOfMonth,
  startOfWeek,
  today
} from '@internationalized/date';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { createPeriodFromRangeType } from '../createPeriodFromRangeType';

jest.mock('@internationalized/date', () => ({
  getLocalTimeZone: jest.fn(),
  startOfMonth: jest.fn(),
  startOfWeek: jest.fn(),
  today: jest.fn(),
  endOfWeek: jest.fn(),
  endOfMonth: jest.fn()
}));

type MockedDate = {
  toString: jest.Mock<string, []>;
  subtract: jest.Mock<MockedDate, [{ days?: number; weeks?: number; months?: number }]>;
};

const createMockDate = (dateString: string): MockedDate => ({
  toString: jest.fn().mockReturnValue(dateString),
  subtract: jest.fn(
    ({ days, weeks, months }: { days?: number; weeks?: number; months?: number }) => {
      if (days) {
        return createMockDate(`mock-date-minus-${days}`);
      }
      if (weeks) {
        if (dateString === 'mock-start-of-week' && weeks === 1) {
          return createMockDate('mock-date-minus-6');
        }
        if (dateString === 'mock-end-of-week' && weeks === 1) {
          return createMockDate('mock-start-of-week');
        }
        return createMockDate(`mock-date-minus-${weeks * 7}`);
      }
      if (months) {
        if (dateString === 'mock-start-of-month' && months === 1) {
          return createMockDate('mock-start-of-month');
        }
        return createMockDate(`mock-date-minus-${months * 30}`);
      }
      return createMockDate('mock-date-subtract');
    }
  )
});

describe('createPeriodFromRangeType', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const mockToday = (dateString: string) => {
    const date = createMockDate(dateString);
    (today as jest.Mock).mockReturnValue(date);
    (getLocalTimeZone as jest.Mock).mockReturnValue('mock-time-zone');
    (startOfWeek as jest.Mock).mockReturnValue(createMockDate('mock-start-of-week'));
    (endOfWeek as jest.Mock).mockReturnValue(createMockDate('mock-end-of-week'));
    (startOfMonth as jest.Mock).mockReturnValue(createMockDate('mock-start-of-month'));
    (endOfMonth as jest.Mock).mockImplementation((param: any) => {
      if (param.toString() === 'mock-start-of-month') {
        return createMockDate('mock-date-minus-1');
      }
      return createMockDate('mock-end-of-month');
    });
  };

  it('should return correct period for LAST_7_DAYS', () => {
    mockToday('mock-today');
    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.LAST_7_DAYS);
    expect(result).toEqual({
      start: 'mock-date-minus-6',
      end: 'mock-date-minus-1'
    });
  });

  it('should return correct period for PREVIOUS_WEEK', () => {
    mockToday('mock-today');
    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.PREVIOUS_WEEK);
    expect(result).toEqual({
      start: 'mock-date-minus-6',
      end: 'mock-start-of-week'
    });
  });

  it('should return correct period for PREVIOUS_MONTH', () => {
    mockToday('mock-today');
    const result = createPeriodFromRangeType(TIME_RANGE_TYPE.PREVIOUS_MONTH);
    expect(result).toEqual({
      start: 'mock-start-of-month',
      end: 'mock-date-minus-1'
    });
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
  });
});
