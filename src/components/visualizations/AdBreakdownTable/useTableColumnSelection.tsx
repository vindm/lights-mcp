import { useCallback } from 'react';

export const useTableColumnSelection = (props) => {
  const { selectedColumns, setSelectedColumns, selectedColumnsLimit, showHeaderPlaceholder } =
    props;

  const isOverLimit =
    selectedColumns?.length >= (selectedColumnsLimit === 1 ? Infinity : selectedColumnsLimit);

  const isSelectionAllowed = !showHeaderPlaceholder && !isOverLimit;

  const handleMeasurementSelection = useCallback(
    (id: string, isSelected: boolean) => {
      setSelectedColumns((prev) => {
        return isSelected
          ? Array.from(new Set(selectedColumnsLimit === 1 ? [id, ...prev] : [...prev, id]))
          : prev.filter((it) => it !== id);
      });
    },
    [selectedColumnsLimit, setSelectedColumns]
  );

  return {
    isOverLimit,
    isSelectionAllowed,
    handleMeasurementSelection
  };
};
