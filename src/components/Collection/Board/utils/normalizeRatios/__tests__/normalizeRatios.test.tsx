import { normalizeRatios } from '../normalizeRatios';

describe('normalizeRatios', () => {
  it('should return the same ratios if they already meet the requirements', () => {
    const ratios = [6, 6];
    expect(normalizeRatios(ratios)).toEqual([6, 6]);
  });

  it('should adjust ratios that are less than the minimum size', () => {
    const ratios = [2, 10, 0];
    expect(normalizeRatios(ratios)).toEqual([3, 6, 3]);
  });

  it('should adjust ratios that sum to more than 12', () => {
    const ratios = [5, 5, 5];
    expect(normalizeRatios(ratios)).toEqual([4, 4, 4]);
  });

  it('should adjust ratios that sum to less than 12', () => {
    const ratios = [3, 3, 3];
    expect(normalizeRatios(ratios)).toEqual([4, 4, 4]);
  });

  it('should handle single-cell rows', () => {
    const ratios = [15];
    expect(normalizeRatios(ratios)).toEqual([12]);
  });

  it('should handle all ratios at minimum size', () => {
    const ratios = [1, 2, 0];
    expect(normalizeRatios(ratios)).toEqual([4, 4, 4]);
  });

  it('should distribute adjustments proportionally', () => {
    const ratios = [4, 8];
    expect(normalizeRatios(ratios)).toEqual([4, 8]);
  });

  it('should adjust ratios when initial sum is zero', () => {
    const ratios = [0, 0, 0];
    expect(normalizeRatios(ratios)).toEqual([4, 4, 4]);
  });

  it('should handle complex adjustments', () => {
    const ratios = [2, 5, 7];
    expect(normalizeRatios(ratios)).toEqual([3, 3, 6]);
  });

  it('should handle a mix of increases and decreases', () => {
    const ratios = [2, 8, 2];
    expect(normalizeRatios(ratios)).toEqual([3, 6, 3]);
  });
});
