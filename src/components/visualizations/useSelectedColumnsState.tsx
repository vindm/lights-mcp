import isEqual from 'lodash.isequal';
import { Dispatch, SetStateAction, useEffect, useState, useTransition } from 'react';
import { useWhyDidYouUpdate } from '#/packages/ui';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

export type UseSelectedColumnsState = [
  AdBreakdownSpecsColumn['propertyName'][],
  (
    columns:
      | (AdBreakdownSpecsColumn | string)[]
      | ((columns: (AdBreakdownSpecsColumn | string)[]) => (AdBreakdownSpecsColumn | string)[])
  ) => void
];

export const useSelectedColumnsState = (
  initialSelectedColumns: AdBreakdownSpecsColumn['propertyName'][],
  onChange: (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) => void
): UseSelectedColumnsState => {
  const [selectedColumns, setSelectedColumns] =
    useState<AdBreakdownSpecsColumn['propertyName'][]>(initialSelectedColumns);

  useWhyDidYouUpdate('useSelectedColumnsState', {
    selectedColumns,
    setSelectedColumns,
    initialSelectedColumns,
    onChange
  });

  useEffect(() => {
    if (!isEqual(initialSelectedColumns || [], selectedColumns || [])) {
      onChange(selectedColumns);
    }
  }, [selectedColumns]);

  useEffect(() => {
    if (!isEqual(initialSelectedColumns || [], selectedColumns || [])) {
      setSelectedColumns(initialSelectedColumns);
    }
  }, [initialSelectedColumns]);

  return [selectedColumns, setSelectedColumns];
};
