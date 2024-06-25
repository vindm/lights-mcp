import { Dispatch, SetStateAction, useEffect, useState, useTransition } from 'react';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

export type UseSelectedColumnsState = [
  AdBreakdownSpecsColumn['propertyName'][],
  Dispatch<SetStateAction<AdBreakdownSpecsColumn['propertyName'][]>>
];

export const useSelectedColumnsState = (
  initialSelectedColumns: AdBreakdownSpecsColumn['propertyName'][],
  onChange: (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) => void
): UseSelectedColumnsState => {
  const [selectedColumns, setSelectedColumns] =
    useState<AdBreakdownSpecsColumn['propertyName'][]>(initialSelectedColumns);

  useEffect(() => {
    if (
      [...(initialSelectedColumns || [])].sort().join('_') !==
      [...(selectedColumns || [])].sort().join('_')
    ) {
      onChange(selectedColumns);
    }
  }, [selectedColumns]);

  useEffect(() => {
    if (
      [...(initialSelectedColumns || [])].sort().join('_') !==
      [...(selectedColumns || [])].sort().join('_')
    ) {
      setSelectedColumns(initialSelectedColumns);
    }
  }, [initialSelectedColumns]);

  return [selectedColumns, setSelectedColumns];
};
