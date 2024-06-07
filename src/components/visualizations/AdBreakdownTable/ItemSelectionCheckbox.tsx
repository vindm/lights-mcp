import React from 'react';
import {
  Checkbox,
  CheckboxProps,
  Skeleton,
  Spinner,
  Tooltip,
  firstLetterUp,
  pluralize
} from '#/packages/ui';
import { getFieldLabel } from '#/src/components/visualizations/useBreakdownLabel';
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
    itemsCount?: number;
    onChange: (isSelected: boolean) => void;
  }
> = (props) => {
  const { field, itemsCount, isLoading, onChange, ...rest } = props;
  const label = getFieldLabel(field)?.split(' ').map(firstLetterUp).join(' ');

  return (
    <div className={'flex gap-x-3 items-center'}>
      {field && isLoading ? (
        <Spinner size={'small'} />
      ) : props.isDisabled ? null : (
        <Skeleton active={isLoading}>
          <Checkbox
            color={'secondary'}
            isSelected={Boolean(itemsCount)}
            onChange={onChange}
            {...rest}
          />
        </Skeleton>
      )}
      {field && isLoading ? (
        `Loading ${label}s...`
      ) : field ? (
        itemsCount ? (
          [itemsCount, pluralize(itemsCount, label), 'selected'].join(' ')
        ) : (
          `No ${label}s selected`
        )
      ) : (
        <Skeleton width={'120px'} size={'2xs'} />
      )}
    </div>
  );
};
