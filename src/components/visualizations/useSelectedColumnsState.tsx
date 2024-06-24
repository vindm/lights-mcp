import {
  Dispatch,
  SetStateAction,
  useCallback,
  useDeferredValue,
  useEffect,
  useState,
  useTransition
} from 'react';
import { useWhyDidYouUpdate } from '#/packages/ui';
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

  useEffect(() => {
    if (
      [...(initialSelectedColumns || [])].sort().join('_') !==
      [...(selectedColumns || [])].sort().join('_')
    ) {
      console.log('useSelectedColumnsState', 'startTransition');
      // startTransition(() => onChange(selectedColumns));
      onChange(selectedColumns);
    }
  }, [selectedColumns]);

  useEffect(() => {
    if (
      [...(initialSelectedColumns || [])].sort().join('_') !==
      [...(selectedColumns || [])].sort().join('_')
    ) {
      console.log('useSelectedColumnsState', 'initial', initialSelectedColumns, selectedColumns);
      setSelectedColumns(initialSelectedColumns);
    }
  }, [initialSelectedColumns]);

  return [selectedColumns, setSelectedColumns];
};
