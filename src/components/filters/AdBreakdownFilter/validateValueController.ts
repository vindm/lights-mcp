import { AdBreakdownSpecsFilterCondition } from '#/src/types/AdBreakdownModel';
import { parseStringValue } from './controls/StringValueControl';

export const validateValueController = (
  value: AdBreakdownSpecsFilterCondition['value'],
  condition: AdBreakdownSpecsFilterCondition
) => {
  // If condition is not IN, and as long value is not an array, return normally
  if (condition.operator !== 'IN') {
    return (
      !Array.isArray(parseStringValue(value)) ||
      'Invalid value format. Use IN operator for multiple values'
    );
  } else if (condition.operator === 'IN') {
    return (
      Array.isArray(parseStringValue(value)) ||
      'Invalid value format. Operator IN is only for multiple values'
    );
  }
};
