import { useCallback } from 'react';
import {
  LOGICAL_OPERATOR,
  STRING_COMPARISON
} from '#/src/components/filters/AdBreakdownFilter/enums';

export const useExcludeData = (props) => {
  const { filters, setFilters } = props;

  const excludeData = useCallback(
    (keys, datum) => {
      const filter =
        keys.length === 1 &&
        filters.find(
          (f) =>
            f.operator === LOGICAL_OPERATOR.AND &&
            f.conditions.every((c) => {
              return keys.includes(c.propertyName) && c.operator === STRING_COMPARISON.NOT_IN;
            })
        );

      setFilters([
        ...filters.filter((f) => f !== filter),
        filter
          ? {
              ...filter,
              conditions: [
                { ...filter.conditions[0], value: [...filter.conditions[0].value, datum[keys[0]]] }
              ]
            }
          : {
              operator: LOGICAL_OPERATOR.AND,
              conditions: keys.map((key) => ({
                propertyName: key,
                operator: STRING_COMPARISON.NOT_IN,
                value: [datum[key]]
              }))
            }
      ]);
    },
    [filters, setFilters]
  );

  return excludeData;
};
