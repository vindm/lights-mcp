import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';
import { STRING_COMPARISON } from './enums';

export const validateValueController = (
  value: AdBreakdownSpecsFilterCondition['value'],
  condition: AdBreakdownSpecsFilterCondition
) => {
  console.log('value', value);
  // If condition is not IN, and as long value is not an array, return normally
  if (condition.operator !== STRING_COMPARISON.IN) {
    return !Array.isArray(value) || 'Invalid value format. Use IN operator for multiple values';
    // If condition is IN, and value is an array with more than one value, return normally
  } else if (condition.operator === STRING_COMPARISON.IN && Array.isArray(value)) {
    return value.length > 1 || 'Multiple values are required. Use EQUALS operator for single value';
  }
};
