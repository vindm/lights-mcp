import { useMemo } from 'react';
import { ModelField } from '#/src/types/ModelField';
import { Summary, calcSummary } from './calcSummary';

export const useSummary = (props: {
  dataFields?: ModelField[];
  queryResult?: any[];
}): Summary | null => {
  const { dataFields, queryResult = [] } = props;

  const totalSpend = useMemo(
    () => queryResult?.reduce((acc, item) => acc + (item['spend'] || 0), 0),
    [queryResult]
  );

  return useMemo(() => {
    return dataFields?.length && queryResult?.length
      ? calcSummary(dataFields, queryResult, totalSpend)
      : null;
  }, [queryResult, dataFields, totalSpend]);
};
