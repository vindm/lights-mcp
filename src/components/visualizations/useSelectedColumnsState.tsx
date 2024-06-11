import {
  Dispatch,
  SetStateAction,
  useDeferredValue,
  useEffect,
  useState,
  useTransition
} from 'react';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

export type UseSelectedColumnsState = [
  AdBreakdownSpecsColumn['propertyName'][],
  Dispatch<SetStateAction<AdBreakdownSpecsColumn['propertyName'][]>>
];

export const useSelectedColumnsState = (
  initialSelectedColumns: AdBreakdownSpecsColumn['propertyName'][],
  onChange: (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) => void
): UseSelectedColumnsState => {
  const [isTransitioning, startTransition] = useTransition();

  const [selectedColumns, setSelectedColumns] =
    useState<AdBreakdownSpecsColumn['propertyName'][]>(initialSelectedColumns);

  const defSelectedColumns = useDeferredValue(selectedColumns);

  useEffect(() => {
    if (
      [...(initialSelectedColumns || [])].sort().join('_') !==
      [...(defSelectedColumns || [])].sort().join('_')
    ) {
      startTransition(() => onChange(defSelectedColumns));
    }
  }, [defSelectedColumns]);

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
