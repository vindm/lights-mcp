import {
  AdBreakdownSpecsFilter,
  AdBreakdownSpecsSegmentLaunchDateWithin
} from '#/packages/model/types/AdBreakdownModel';
import { ModelFieldsMap } from '#/packages/model-field';
import { CUSTOM_LAST_UNIT_LABELS } from '#/src/components/filters/date-range/consts';
import {
  NUMERIC_OPERATOR_MATH_LABELS,
  STRING_OPERATOR_LABELS
} from '#/src/components/filters/filter/constants';
import { NUMERIC_COMPARISON, STRING_COMPARISON } from '#/src/components/filters/filter/enums';

const getOperatorSymbol = (operator: STRING_COMPARISON | NUMERIC_COMPARISON): string => {
  if (NUMERIC_OPERATOR_MATH_LABELS[operator as NUMERIC_COMPARISON]) {
    return NUMERIC_OPERATOR_MATH_LABELS[operator as NUMERIC_COMPARISON];
  }

  if (STRING_OPERATOR_LABELS[operator as STRING_COMPARISON]) {
    return STRING_OPERATOR_LABELS[operator as STRING_COMPARISON];
  }

  return operator;
};

const formatValue = (value: string | string[]): string => {
  if (Array.isArray(value)) {
    return value.join(', ');
  }
  return value;
};

export const filtersToString = (
  filters: AdBreakdownSpecsFilter[],
  modelFieldsMap?: ModelFieldsMap,
  launchDateWithin?: AdBreakdownSpecsSegmentLaunchDateWithin
): string => {
  if ((!filters || filters.length === 0) && !launchDateWithin) {
    return 'No conditions';
  }

  const filterStrings = filters.map((filter) => {
    if (!filter.conditions || filter.conditions.length === 0) {
      return '';
    }

    const conditionStrings = filter.conditions.map((condition) => {
      const fieldName = modelFieldsMap?.get(condition.propertyName)?.name;
      const operator = getOperatorSymbol(condition.operator);
      const value = formatValue(condition.value);

      if (
        condition.operator === STRING_COMPARISON.IS_SET ||
        condition.operator === STRING_COMPARISON.IS_NOT_SET
      ) {
        return `${fieldName} ${operator}`;
      }

      return `${fieldName} ${operator} ${value}`;
    });

    return conditionStrings.join(', ');
  });

  if (launchDateWithin) {
    filterStrings.unshift(
      `Within last ${launchDateWithin.n} ${CUSTOM_LAST_UNIT_LABELS[launchDateWithin.unit]}`
    );
  }

  return filterStrings.filter(Boolean).join(', ');
};
