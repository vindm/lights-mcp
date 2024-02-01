import React from 'react';
import { Tooltip, Skeleton } from '#/packages/ui';
import { AdBreakdownModel, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const MeasurementSelectionCheckbox: React.FC<
  ColoredCheckboxProps & {
    model: AdBreakdownModel;
    isLoading?: boolean;
    itemId: string;
    limit: number;
  }
> = (props) => {
  const { model, limit, itemId, isLoading, ...rest } = props;

  const selectionLimit = limit === 1 ? Infinity : limit;
  const visualizedMeasurements = model
    .getAxisColumns(AxisAssignment.Y)
    .map((col) => col.propertyName);

  const selectionIndex = visualizedMeasurements.indexOf(itemId);
  const isSelected = selectionIndex >= 0;
  const isDisabled =
    props.isDisabled || (!isSelected && visualizedMeasurements.length >= selectionLimit);

  const measurementColor = isSelected ? rest.color : 'primary-5';
  const tooltipId = `item-selection-checkbox-${itemId}`;

  const handleChange = (isSelected: boolean) => {
    const selected = model.getAxisColumns(AxisAssignment.Y);

    model.setAxisColumns(
      isSelected
        ? limit === 1
          ? [itemId]
          : [...selected, itemId]
        : selected.filter((it) => it.propertyName !== itemId),
      AxisAssignment.Y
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
      {isDisabled && !props.isDisabled ? (
        <Tooltip place={'top'} positionStrategy={'fixed'} id={tooltipId}>
          {/*{isSelected ? 'Uncheck to remove from visualizations' : 'Check to add to visualizations'}*/}
          Only {limit} metrics can be selected
        </Tooltip>
      ) : null}
    </>
  );
};
