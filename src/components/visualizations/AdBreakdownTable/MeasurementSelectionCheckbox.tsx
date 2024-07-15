import React from 'react';
import { Skeleton, Tooltip, classNames } from '#/packages/ui';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const MeasurementSelectionCheckbox: React.FC<
  ColoredCheckboxProps & {
    selectedColumns: UseSelectedColumnsState[0];
    isLoading?: boolean;
    itemId: string;
    limit: number;
    onChange: (id: AdBreakdownSpecsColumn['propertyName'], isSelected: boolean) => void;
  }
> = (props) => {
  const { selectedColumns, limit, itemId, isLoading, onChange, ...rest } = props;

  const selectionLimit = limit === 1 ? Infinity : limit;

  const selectionIndex = selectedColumns.indexOf(itemId);
  const isSelected = selectionIndex >= 0;
  const isNotAllowed = !isSelected && selectedColumns.length >= selectionLimit;
  const isDisabled = props.isDisabled || isNotAllowed;

  const measurementColor = isSelected ? rest.color : 'primary-5';
  const tooltipId = `item-selection-checkbox-${itemId}`;

  return (
    <>
      <Skeleton active={isLoading}>
        <ColoredCheckbox
          data-tooltip-id={tooltipId}
          {...rest}
          className={classNames(rest.className, 'truncate gap-2')}
          color={measurementColor}
          isSelected={isSelected}
          isDisabled={isDisabled}
          onChange={(isSelected) => onChange(itemId, isSelected)}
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
