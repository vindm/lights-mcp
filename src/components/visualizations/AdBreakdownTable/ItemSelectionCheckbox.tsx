import React from 'react';
import { Checkbox, CheckboxProps, pluralize, Skeleton, Tooltip } from '#/packages/ui';
import { ModelField } from '#/src/types/ModelField';
import { ColoredCheckbox, ColoredCheckboxProps } from './ColoredCheckbox';

export const ItemSelectionCheckbox: React.FC<
  ColoredCheckboxProps & {
    item: any;
    limit: number;
    color: string;
    breakdown: string;
    visualizedItems?: string[];
    onVisualizedItemsChanged: (items: string[]) => void;
  }
> = (props) => {
  const { visualizedItems, onVisualizedItemsChanged, item, color, breakdown, limit, ...rest } =
    props;
  const isSelected = visualizedItems?.some((it) => it === item[breakdown]);
  const isDisabled =
    props.isDisabled || !visualizedItems || (!isSelected && visualizedItems?.length >= limit);
  const tooltipId = `item-selection-checkbox-${item[breakdown]}`;

  const handleChange = (isSelected: boolean) => {
    onVisualizedItemsChanged(
      isSelected
        ? [...(visualizedItems || []), item[breakdown]]
        : (visualizedItems || []).filter((it) => it !== item[breakdown])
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

export const AllItemsSelectionCheckbox: React.FC<
  CheckboxProps & {
    field: ModelField;
    isLoading?: boolean;
    visualizedItems?: string[];
    onChange: (isSelected: boolean) => void;
  }
> = (props) => {
  const { field, visualizedItems, isLoading, onChange, ...rest } = props;

  return (
    <div className={'flex gap-x-2 items-center'}>
      {props.isDisabled ? null : (
        <Skeleton active={isLoading}>
          <Checkbox
            color={'secondary'}
            isSelected={Boolean(visualizedItems?.length)}
            onChange={onChange}
            {...rest}
          />
        </Skeleton>
      )}
      {field && !isLoading ? (
        visualizedItems?.length ? (
          [visualizedItems.length, pluralize(visualizedItems.length, 'group'), 'selected'].join(' ')
        ) : (
          'No groups selected'
        )
      ) : (
        <Skeleton width={'120px'} size={'2xs'} />
      )}
    </div>
  );
};
