import React from 'react';
import { Tooltip } from '#/src/components/Tooltip';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { MeasurementVisualized } from '../types';
import { Checkbox, CheckboxProps } from './Checkbox';

export const MeasurementSelectionCheckbox: React.FC<
  CheckboxProps & {
    isLoading?: boolean;
    visualizedMeasurements: MeasurementVisualized[];
    itemId: string;
    limit: number;
  }
> = (props) => {
  const { visualizedMeasurements, itemId, limit, isLoading, ...rest } = props;
  const selectionIndex = visualizedMeasurements.indexOf(itemId);
  const isSelected = selectionIndex >= 0;
  const isDisabled = props.isDisabled || (!isSelected && visualizedMeasurements.length >= limit);

  const measurementColor = isSelected ? rest.color : 'primary-5';
  const tooltipId = `item-selection-checkbox-${itemId}`;

  return (
    <>
      <Skeleton active={isLoading}>
        <Checkbox
          data-tooltip-id={tooltipId}
          {...rest}
          color={measurementColor}
          isSelected={isSelected}
          isDisabled={isDisabled}
        />
      </Skeleton>
      {isDisabled && !props.isDisabled ? (
        <Tooltip place={'top'} positionStrategy={'fixed'} id={tooltipId}>
          {/*{isSelected ? 'Uncheck to remove from visualizations' : 'Check to add to visualizations'}*/}
          Only {limit} metrics can be selected
        </Tooltip>
      ) : null}
    </>
  );
};
