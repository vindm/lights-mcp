import React, { useCallback } from 'react';
import { Checkbox, CheckboxProps, Skeleton, Spinner, Tooltip, pluralize } from '#/packages/ui';
import { getFieldLabel } from '#/src/components/visualizations/useBreakdownLabel';
import { useImmediateItemState } from '#/src/hooks/useImmediateItemState';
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
  const [isSelected, handleChange] = useImmediateItemState<boolean>(
    visualizedItems?.some((it) => it === item[breakdown]),
    useCallback(
      (isSelected) => {
        onVisualizedItemsChanged(
          isSelected
            ? [...(visualizedItems || []), item[breakdown]]
            : (visualizedItems || []).filter((it) => it !== item[breakdown])
        );
      },
      [visualizedItems, breakdown]
    )
  );

  const isDisabled =
    props.isDisabled || !visualizedItems || (!isSelected && visualizedItems?.length >= limit);

  const tooltipId = `item-selection-checkbox-${item[breakdown]}`;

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
    field?: ModelField;
    isLoading?: boolean;
    itemsCount?: number;
    onChange: (isSelected: boolean) => void;
  }
> = (props) => {
  const { field, itemsCount, isLoading, onChange, ...rest } = props;
  const label = getFieldLabel(field);

  return (
    <div className={'flex gap-x-3 items-center'}>
      {field && isLoading ? (
        <Spinner size={'small'} />
      ) : props.isDisabled ? null : (
        <Skeleton active={isLoading}>
          <Checkbox
            color={'tertiary'}
            isSelected={Boolean(itemsCount)}
            onChange={onChange}
            {...rest}
          />
        </Skeleton>
      )}
      {field && isLoading ? (
        `Loading ${pluralize(2, label)}...`
      ) : field ? (
        itemsCount ? (
          [itemsCount, pluralize(itemsCount, label), 'selected'].join(' ')
        ) : (
          `No ${pluralize(0, label)} selected`
        )
      ) : (
        <Skeleton width={'120px'} size={'2xs'} />
      )}
    </div>
  );
};
