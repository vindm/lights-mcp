import React from 'react';
import { Skeleton, Tooltip } from '#/packages/ui';
import { useSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import {
  AdBreakdownModel,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const MeasurementSelectionCheckbox: React.FC<
  ColoredCheckboxProps & {
    getAxisColumns: AdBreakdownModel['getAxisColumns'];
    setAxisColumns: AdBreakdownModel['setVisualizationColumns'];
    selectedColumns: string[];
    isLoading?: boolean;
    itemId: string;
    limit: number;
  }
> = (props) => {
  const {
    getAxisColumns,
    setAxisColumns,
    selectedColumns: initialSelectedColumns,
    limit,
    itemId,
    isLoading,
    ...rest
  } = props;

  const selectionLimit = limit === 1 ? Infinity : limit;

  const [selectedColumns, setSelectedColumns] = useSelectedColumnsState(
    initialSelectedColumns,
    (selectedColumns: AdBreakdownSpecsColumn['propertyName'][]) => {
      setAxisColumns(selectedColumns, AxisAssignment.Y);
    }
  );

  const selectionIndex = selectedColumns.indexOf(itemId);
  const isSelected = selectionIndex >= 0;
  const isNotAllowed = !isSelected && selectedColumns.length >= selectionLimit;
  const isDisabled = props.isDisabled || isNotAllowed;

  const measurementColor = isSelected ? rest.color : 'primary-5';
  const tooltipId = `item-selection-checkbox-${itemId}`;

  const handleChange = (isSelected: boolean) => {
    const selected = getAxisColumns(AxisAssignment.Y);

    setSelectedColumns(
      isSelected
        ? Array.from(new Set(limit === 1 ? [itemId, ...selected] : [...selected, itemId]))
        : selected.filter((it) => it.propertyName !== itemId)
    );
  };

  return (
    <>
      <Skeleton active={isLoading}>
        <ColoredCheckbox
          data-tooltip-id={tooltipId}
          {...rest}
          color={measurementColor}
          isSelected={isSelected}
          isDisabled={isDisabled}
          onChange={handleChange}
        />
      </Skeleton>
      {isNotAllowed ? (
        <Tooltip place={'top'} positionStrategy={'fixed'} id={tooltipId}>
          {/*{isSelected ? 'Uncheck to remove from visualizations' : 'Check to add to visualizations'}*/}
          Only {limit} metrics can be selected
        </Tooltip>
      ) : null}
    </>
  );
};
