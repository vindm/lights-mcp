import {
  addDays,
  differenceInDays,
  differenceInMonths,
  formatISO,
  startOfYesterday,
  subDays
} from 'date-fns';
import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { getRangeTypeByTimeBucket, getTimeBucketByRangeType } from '../getTimeBucketByRangeType';

jest.mock('date-fns', () => ({
  addDays: jest.fn(),
  differenceInDays: jest.fn(),
  differenceInMonths: jest.fn(),
  formatISO: jest.fn(),
  startOfYesterday: jest.fn(),
  subDays: jest.fn()
}));

jest.mock('../createPeriodFromRangeType', () => ({
  PERIOD_CONFIG_BY_RANGE_TYPE: {
    [TIME_RANGE_TYPE.CUSTOM]: null,
    [TIME_RANGE_TYPE.LAST_7_DAYS]: { target: 'now', days: 6 },
    [TIME_RANGE_TYPE.LAST_14_DAYS]: { target: 'now', days: 13 },
    [TIME_RANGE_TYPE.LAST_30_DAYS]: { target: 'now', days: 29 },
    [TIME_RANGE_TYPE.LAST_90_DAYS]: { target: 'now', days: 89 },
    [TIME_RANGE_TYPE.PREVIOUS_WEEK]: { target: 'week', days: 6 },
    [TIME_RANGE_TYPE.PREVIOUS_MONTH]: { target: 'month', days: 30 }
  },
  createPeriodFromRangeType: jest.fn()
}));

describe('getTimeBucketByRangeType', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return DAILY if diffInDays is less than 21', () => {
    (differenceInDays as jest.Mock).mockReturnValue(20);
    const result = getTimeBucketByRangeType(
      { start: '2023-07-01', end: '2023-07-20' },
      TIME_RANGE_TYPE.LAST_14_DAYS
    );
    expect(result).toBe(TimeBucket.DAILY);
  });

  it('should return WEEKLY if diffInDays is between 21 and 45', () => {
    (differenceInDays as jest.Mock).mockReturnValue(30);
    const result = getTimeBucketByRangeType(
      { start: '2023-06-01', end: '2023-07-01' },
      TIME_RANGE_TYPE.LAST_30_DAYS
    );
    expect(result).toBe(TimeBucket.WEEKLY);
  });

  it('should return MONTHLY if diffInDays is more than 45', () => {
    (differenceInDays as jest.Mock).mockReturnValue(50);
    const result = getTimeBucketByRangeType(
      { start: '2023-01-01', end: '2023-02-20' },
      TIME_RANGE_TYPE.LAST_90_DAYS
    );
    expect(result).toBe(TimeBucket.MONTHLY);
  });
});

describe('getRangeTypeByTimeBucket', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return undefined if no period and timeRangeType are provided', () => {
    const result = getRangeTypeByTimeBucket(null, null, TimeBucket.MONTHLY);
    expect(result).toBeUndefined();
  });

  it('should return custom period if timeBucket is MONTHLY and differenceInMonths is less than 1', () => {
    const period = { start: '2023-07-01', end: '2023-07-20' };
    const finalPeriod = { start: new Date('2023-07-01'), end: new Date('2023-07-20') };

    (differenceInMonths as jest.Mock).mockReturnValue(0);
    (differenceInDays as jest.Mock).mockReturnValue(19);
    (startOfYesterday as jest.Mock).mockReturnValue(new Date('2023-07-24'));
    (subDays as jest.Mock).mockImplementation(
      (date, days) => new Date(date.setDate(date.getDate() - days))
    );
    (addDays as jest.Mock).mockImplementation(
      (date, days) => new Date(date.setDate(date.getDate() + days))
    );
    (formatISO as jest.Mock).mockImplementation((date) => date.toISOString().split('T')[0]);

    const result = getRangeTypeByTimeBucket(
      period,
      TIME_RANGE_TYPE.LAST_30_DAYS,
      TimeBucket.MONTHLY
    );

    expect(result).toEqual({
      period: {
        start: '2023-06-09',
        end: '2023-08-08'
      },
      timeRangeType: TIME_RANGE_TYPE.CUSTOM
    });
  });

  it('should return undefined if period is provided but differenceInMonths is 1 or more', () => {
    const period = { start: '2023-06-01', end: '2023-07-01' };
    (differenceInMonths as jest.Mock).mockReturnValue(1);

    const result = getRangeTypeByTimeBucket(
      period,
      TIME_RANGE_TYPE.LAST_30_DAYS,
      TimeBucket.MONTHLY
    );
    expect(result).toBeUndefined();
  });
});
