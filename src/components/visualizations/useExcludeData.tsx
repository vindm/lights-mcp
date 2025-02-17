import { useCallback } from 'react';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';

export const useExcludeData = (props) => {
  const { filters, setFilters } = props;

  const excludeData = useCallback(
    (key, value) => {
      const filter = filters.find(
        (f) =>
          f.operator === LOGICAL_OPERATOR.AND &&
          f.conditions[0].propertyName === key &&
          f.conditions[0].operator === STRING_COMPARISON.NOT_IN
      );

      setFilters([
        ...filters.filter((f) => f !== filter),
        filter
          ? {
              ...filter,
              conditions: [
                { ...filter.conditions[0], value: [...filter.conditions[0].value, value] }
              ]
            }
          : {
              operator: LOGICAL_OPERATOR.AND,
              conditions: [
                {
                  propertyName: key,
                  operator: STRING_COMPARISON.NOT_IN,
                  value: [value]
                }
              ]
            }
      ]);
    },
    [filters, setFilters]
  );

  return excludeData;
};
