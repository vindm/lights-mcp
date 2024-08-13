import { parseDate } from '@internationalized/date';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';
import { createPeriod } from '../createPeriod';
import { createPeriodFromRangeType } from '../createPeriodFromRangeType';

jest.mock('@internationalized/date', () => ({
  parseDate: jest.fn()
}));

jest.mock('../createPeriodFromRangeType', () => ({
  createPeriodFromRangeType: jest.fn()
}));

describe('createPeriod', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return the parsed period if period is provided', () => {
    const period = { start: '2023-07-01', end: '2023-07-14' };
    const parsedStart = { parsed: '2023-07-01' };
    const parsedEnd = { parsed: '2023-07-14' };
    (parseDate as jest.Mock).mockImplementation((date) => ({ parsed: date }));

    const result = createPeriod(period);

    expect(result).toEqual({ start: parsedStart, end: parsedEnd });
    expect(parseDate).toHaveBeenCalledWith('2023-07-01');
    expect(parseDate).toHaveBeenCalledWith('2023-07-14');
    expect(createPeriodFromRangeType).not.toHaveBeenCalled();
  });

  it('should return the parsed period for the provided timeRangeType', () => {
    const period = { start: '2023-06-15', end: '2023-06-29' };
    const parsedStart = { parsed: '2023-06-15' };
    const parsedEnd = { parsed: '2023-06-29' };
    (parseDate as jest.Mock).mockImplementation((date) => ({ parsed: date }));
    (createPeriodFromRangeType as jest.Mock).mockReturnValue(period);

    const result = createPeriod(undefined, TIME_RANGE_TYPE.LAST_30_DAYS);

    expect(result).toEqual({ start: parsedStart, end: parsedEnd });
    expect(parseDate).toHaveBeenCalledWith('2023-06-15');
    expect(parseDate).toHaveBeenCalledWith('2023-06-29');
    expect(createPeriodFromRangeType).toHaveBeenCalledWith(TIME_RANGE_TYPE.LAST_30_DAYS);
  });

  it('should return the parsed period for the default timeRangeType if no period or timeRangeType is provided', () => {
    const period = { start: '2023-06-17', end: '2023-06-30' };
    const parsedStart = { parsed: '2023-06-17' };
    const parsedEnd = { parsed: '2023-06-30' };
    (parseDate as jest.Mock).mockImplementation((date) => ({ parsed: date }));
    (createPeriodFromRangeType as jest.Mock).mockReturnValue(period);

    const result = createPeriod();

    expect(result).toEqual({ start: parsedStart, end: parsedEnd });
    expect(parseDate).toHaveBeenCalledWith('2023-06-17');
    expect(parseDate).toHaveBeenCalledWith('2023-06-30');
    expect(createPeriodFromRangeType).toHaveBeenCalledWith(TIME_RANGE_TYPE.LAST_14_DAYS);
  });

  it('should return undefined if createPeriodFromRangeType returns undefined', () => {
    (createPeriodFromRangeType as jest.Mock).mockReturnValue(undefined);

    const result = createPeriod(undefined, TIME_RANGE_TYPE.LAST_30_DAYS);

    expect(result).toBeUndefined();
    expect(parseDate).not.toHaveBeenCalled();
    expect(createPeriodFromRangeType).toHaveBeenCalledWith(TIME_RANGE_TYPE.LAST_30_DAYS);
  });
});
