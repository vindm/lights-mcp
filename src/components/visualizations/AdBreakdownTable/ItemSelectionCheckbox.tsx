import React from 'react';
import { Tooltip } from '#/packages/ui';
import { ItemVisualized } from '#/src/components/visualizations/types';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const ItemSelectionCheckbox: React.FC<
  ColoredCheckboxProps & {
    item: any;
    limit: number;
    color: string;
    breakdown: string;
    visualizedItems: ItemVisualized[];
    onVisualizedItemsChanged: (items: ItemVisualized[]) => void;
  }
> = (props) => {
  const { visualizedItems, onVisualizedItemsChanged, item, color, breakdown, limit, ...rest } =
    props;
  const isSelected = visualizedItems.some((it) => it.breakDown === item[breakdown]);
  const isDisabled = props.isDisabled || (!isSelected && visualizedItems.length >= limit);
  const tooltipId = `item-selection-checkbox-${item[breakdown]}`;

  const handleChange = (isSelected: boolean) => {
    onVisualizedItemsChanged(
      isSelected
        ? [
            ...visualizedItems,
            {
              breakDown: item[breakdown]
            }
          ]
        : visualizedItems.filter((it) => it.breakDown !== item[breakdown])
    );
  };

  return (
    <>
      <ColoredCheckbox
        data-tooltip-id={tooltipId}
        {...rest}
        color={color}
        isSelected={isSelected}
        isDisabled={isDisabled}
        onChange={handleChange}
      />
      {isDisabled && !props.isDisabled ? (
        <Tooltip place={'left'} positionStrategy={'fixed'} id={tooltipId}>
          {/*{isSelected ? 'Uncheck to remove from visualizations' : 'Check to add to visualizations'}*/}
          Only {limit} items can be selected
        </Tooltip>
      ) : null}
    </>
  );
};
