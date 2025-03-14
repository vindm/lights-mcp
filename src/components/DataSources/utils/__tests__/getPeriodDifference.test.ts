import { getPeriodDifference } from '../getPeriodDifference';

describe('getPeriodDifference', () => {
  it('should return correct months and weeks difference for given dates', () => {
    const currentSyncDate = '2023-05-02';
    const initialEndDate = '2024-05-02';
    const result = getPeriodDifference(currentSyncDate, initialEndDate);
    expect(result).toEqual({
      monthsDifference: 12,
      weeksDifference: 52
    });
  });

  it('should return undefined if arguments are missing', () => {
    expect(getPeriodDifference()).toBeUndefined();
    expect(getPeriodDifference('2023-05-02')).toBeUndefined();
    expect(getPeriodDifference(undefined, '2024-05-02')).toBeUndefined();
  });

  it('should handle dates with several months difference', () => {
    const currentSyncDate = '2023-01-01';
    const initialEndDate = '2023-04-01';
    const result = getPeriodDifference(currentSyncDate, initialEndDate);
    expect(result).toBeDefined();
    expect(result?.monthsDifference).toBe(3);
    expect(result?.weeksDifference).toBeGreaterThanOrEqual(12);
    expect(result?.weeksDifference).toBeLessThanOrEqual(13);
  });
});
