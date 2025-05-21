import { AdBreakdownSpecsFilterCondition } from '#/packages/model/types/AdBreakdownModel';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from '#/src/components/filters/filter/enums';
import { validateValueController } from '../validateValueController';

describe('validateValueController', () => {
  it('should return true for single value with non-IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: STRING_COMPARISON.CONTAINS
    };
    const result = validateValueController('test', condition);
    expect(result).toBe(true);
  });

  it('should return error message for array value with non-IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: STRING_COMPARISON.CONTAINS
    };
    const result = validateValueController(['test1', 'test2'], condition);
    expect(result).toBe('Invalid value format. Use IN or NOT_IN operator for multiple values');
  });

  it('should return true for array value with IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: STRING_COMPARISON.IN
    };
    const result = validateValueController(['test1', 'test2'], condition);
    expect(result).toBe(true);
  });

  it('should return error message for empty value with IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: STRING_COMPARISON.IN
    };
    const result = validateValueController([], condition);
    expect(result).toBe('Value selection is required');
  });

  it('should return true for numeric value with non-IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: NUMERIC_COMPARISON.EQUALS
    };
    // @ts-expect-error mock
    const result = validateValueController(1, condition);
    expect(result).toBe(true);
  });
});
