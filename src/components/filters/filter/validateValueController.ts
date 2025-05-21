import { AdBreakdownSpecsFilterCondition } from '#/packages/model/types/AdBreakdownModel';
import { STRING_COMPARISON } from './enums';

export const validateValueController = (
  value: AdBreakdownSpecsFilterCondition['value'],
  condition: AdBreakdownSpecsFilterCondition
) => {
  // If condition is not IN, and as long value is not an array, return normally
  if (
    condition.operator !== STRING_COMPARISON.IN &&
    condition.operator !== STRING_COMPARISON.NOT_IN
  ) {
    return (
      !Array.isArray(value) || 'Invalid value format. Use IN or NOT_IN operator for multiple values'
    );
    // If condition is IN, and value is an array with more than one value, return normally
  } else if (
    (condition.operator === STRING_COMPARISON.IN ||
      condition.operator === STRING_COMPARISON.NOT_IN) &&
    Array.isArray(value)
  ) {
    return value.length > 0 || 'Value selection is required';
  }
};
