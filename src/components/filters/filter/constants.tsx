import { NUMERIC_COMPARISON, STRING_COMPARISON } from '#/src/components/filters/filter/enums';

export const NUMERIC_OPERATOR_MATH_LABELS = {
  [NUMERIC_COMPARISON.EQUALS]: '=',
  [NUMERIC_COMPARISON.GREATER_THAN]: '>',
  [NUMERIC_COMPARISON.GREATER_THAN_EQUAL]: '>=',
  [NUMERIC_COMPARISON.LESS_THAN]: '<',
  [NUMERIC_COMPARISON.LESS_THAN_EQUAL]: '<='
};

export const NUMERIC_OPERATOR_LABELS = {
  [NUMERIC_COMPARISON.EQUALS]: 'equals',
  [NUMERIC_COMPARISON.GREATER_THAN]: 'greater',
  [NUMERIC_COMPARISON.GREATER_THAN_EQUAL]: 'greater or equals',
  [NUMERIC_COMPARISON.LESS_THAN]: 'less',
  [NUMERIC_COMPARISON.LESS_THAN_EQUAL]: 'less or equals'
};

export const STRING_OPERATOR_LABELS = {
  [STRING_COMPARISON.EQUALS]: 'equals',
  [STRING_COMPARISON.NOT_EQUALS]: 'not equals',
  [STRING_COMPARISON.CONTAINS]: 'contains',
  [STRING_COMPARISON.NOT_CONTAINS]: 'not contains',
  [STRING_COMPARISON.IN]: 'is',
  [STRING_COMPARISON.NOT_IN]: 'is not',
  [STRING_COMPARISON.IS_SET]: 'is set',
  [STRING_COMPARISON.IS_NOT_SET]: 'is not set'
};

export const getStringComparisonOperator = (operator: STRING_COMPARISON, values = []) => {
  const hasValues = values?.filter(Boolean).length > 0;

  if (!hasValues && [STRING_COMPARISON.IN].includes(operator)) {
    return STRING_COMPARISON.IS_NOT_SET;
  }

  return operator;
};
