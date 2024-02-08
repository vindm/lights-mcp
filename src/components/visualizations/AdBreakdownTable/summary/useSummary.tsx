import { useMemo } from 'react';
import { ModelField } from '#/src/types/ModelField';
import { Summary, calcSummary } from './calcSummary';

export const useSummary = (props: { dataFields?: ModelField[]; queryResult?: any[] }): Summary => {
  const { dataFields = [], queryResult = [] } = props;

  const totalSpend = useMemo(
    () => queryResult?.reduce((acc, item) => acc + (item['spend'] || 0), 0),
    [queryResult]
  );

  return useMemo(
    () => calcSummary(dataFields, queryResult, totalSpend),
    [queryResult, dataFields, totalSpend]
  );
};
