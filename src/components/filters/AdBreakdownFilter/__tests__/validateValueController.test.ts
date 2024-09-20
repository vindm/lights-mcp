import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';
import { validateValueController } from '../validateValueController';

describe('validateValueController', () => {
  it('should return true for single value with non-IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: 'EQUALS'
    };
    const result = validateValueController('test', condition);
    expect(result).toBe(true);
  });

  it('should return error message for array value with non-IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: 'EQUALS'
    };
    const result = validateValueController(['test1', 'test2'], condition);
    expect(result).toBe('Invalid value format. Use IN operator for multiple values');
  });

  it('should return error message for single value with IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: 'IN'
    };
    const result = validateValueController(['test'], condition);
    expect(result).toBe('Multiple values are required. Use EQUALS operator for single value');
  });

  it('should return true for array value with IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: 'IN'
    };
    const result = validateValueController(['test1', 'test2'], condition);
    expect(result).toBe(true);
  });

  it('should return error message for empty value with IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: 'IN'
    };
    const result = validateValueController([], condition);
    expect(result).toBe('Multiple values are required. Use EQUALS operator for single value');
  });

  it('should return true for numeric value with non-IN operator', () => {
    // @ts-expect-error mock
    const condition: AdBreakdownSpecsFilterCondition = {
      operator: '='
    };
    // @ts-expect-error mock
    const result = validateValueController(1, condition);
    expect(result).toBe(true);
  });
});
