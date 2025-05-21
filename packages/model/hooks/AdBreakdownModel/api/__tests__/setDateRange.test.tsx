import { TimeBucket } from '#/packages/model/types/AdBreakdownModel';
import { COMPARE_RANGE_TYPE, TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { createComparePeriod } from '#/src/utils/date/createComparePeriod';
import { createPeriod } from '#/src/utils/date/createPeriod';
import { getTimeBucketByRangeType } from '#/src/utils/date/getTimeBucketByRangeType';
import { setDateRange } from '../setDateRange';

// Mock dependencies
jest.mock('../../../../../../src/utils/date/createPeriod');
jest.mock('../../../../../../src/utils/date/createComparePeriod');
jest.mock('../../../../../../src/utils/date/getTimeBucketByRangeType');
jest.mock('../setTimeBucketColumn', () => ({
  setTimeBucketColumn: jest.fn((data, timeBucket) => ({ ...data, timeBucket }))
}));

describe('setDateRange', () => {
  const mockModelData = {
    pagination: { page: 1, pageSize: 10 },
    config: {},
    visualization: {
      columns: [{ propertyName: 'dateStart', axis: 'x' as const }]
    }
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should update model data with new period and time range', () => {
    const period = { start: '2024-01-01', end: '2024-01-31' };
    const result = setDateRange(
      mockModelData,
      {
        period,
        timeRangeType: TIME_RANGE_TYPE.CUSTOM,
        timeBucket: TimeBucket.DAILY
      },
      {}
    );

    expect(result.config).toEqual(
      expect.objectContaining({
        period,
        timeRangeType: TIME_RANGE_TYPE.CUSTOM,
        comparePeriod: undefined,
        compareTo: null
      })
    );
    expect(result.pagination).toEqual({ pageNumber: undefined, pageSize: 10 });
  });

  it('should handle compare period settings', () => {
    const period = { start: '2024-01-01', end: '2024-01-31' };
    const comparePeriod = { start: '2023-01-01', end: '2023-01-31' };

    (createComparePeriod as jest.Mock).mockReturnValue(comparePeriod);

    const result = setDateRange(
      mockModelData,
      {
        period,
        timeRangeType: TIME_RANGE_TYPE.CUSTOM,
        timeBucket: TimeBucket.DAILY,
        compare: {
          timeRangeType: COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
        }
      },
      {}
    );

    expect(result.config).toEqual(
      expect.objectContaining({
        period,
        timeRangeType: TIME_RANGE_TYPE.CUSTOM,
        comparePeriod,
        compareTo: COMPARE_RANGE_TYPE.PREVIOUS_PERIOD
      })
    );
  });

  it('should not update time bucket when dateStart column is not present', () => {
    const modelDataWithoutDateStart = {
      ...mockModelData,
      visualization: {
        columns: [{ propertyName: 'otherColumn', axis: 'x' as const }]
      }
    };

    const period = { start: '2024-01-01', end: '2024-01-31' };
    const result = setDateRange(
      modelDataWithoutDateStart,
      {
        period,
        timeRangeType: TIME_RANGE_TYPE.CUSTOM,
        timeBucket: TimeBucket.DAY
      },
      {}
    );

    expect(result).not.toHaveProperty('timeBucket');
  });

  it('should use default time bucket when not provided', () => {
    const period = { start: '2024-01-01', end: '2024-01-31' };
    const defaultTimeBucket = TimeBucket.DAY;

    (getTimeBucketByRangeType as jest.Mock).mockReturnValue(defaultTimeBucket);

    const result = setDateRange(
      mockModelData,
      {
        period,
        timeRangeType: TIME_RANGE_TYPE.CUSTOM,
        timeBucket: null
      },
      {}
    );

    expect(getTimeBucketByRangeType).toHaveBeenCalledWith(period, TIME_RANGE_TYPE.CUSTOM);
    expect(result).toHaveProperty('timeBucket', defaultTimeBucket);
  });
});
