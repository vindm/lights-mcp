import React from 'react';
import { Skeleton, Tooltip, classNames } from '#/packages/ui';
import { UseSelectedColumnsState } from '#/src/components/visualizations/useSelectedColumnsState';
import { useImmediateItemState } from '#/src/hooks/useImmediateItemState';
import { AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const MeasurementSelectionCheckbox: React.FC<
  Omit<ColoredCheckboxProps, 'onChange'> & {
    selectedColumns: UseSelectedColumnsState[0];
    isLoading?: boolean;
    itemId: string;
    limit: number;
    onChange: (id: AdBreakdownSpecsColumn['propertyName'], isSelected: boolean) => void;
  }
> = React.memo((props) => {
  const { selectedColumns, limit, itemId, isLoading, onChange, ...rest } = props;

  const [selected, setSelected] = useImmediateItemState<boolean>(
    selectedColumns.includes(itemId),
    (isSelected: boolean) => onChange(itemId, isSelected)
  );

  const selectionLimit = limit === 1 ? Infinity : limit;
  const isNotAllowed = !selected && selectedColumns.length >= selectionLimit;
  const isDisabled = props.isDisabled || isNotAllowed;

  const measurementColor = selected ? rest.color : 'primary-5';
  const tooltipId = `item-selection-checkbox-${itemId}`;

  return (
    <>
      <Skeleton active={isLoading}>
        <ColoredCheckbox
          data-tooltip-id={tooltipId}
          {...rest}
          className={classNames(rest.className, 'truncate gap-2')}
          color={selected ? measurementColor || 'gray-500' : 'gray-500'}
          isSelected={selected}
          isDisabled={isDisabled}
          onChange={setSelected}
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
});
