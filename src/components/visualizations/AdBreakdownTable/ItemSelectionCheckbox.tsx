import React, { useCallback } from 'react';
import { ModelField } from '#/packages/model-field/types/ModelField';
import { getGroupingLabel } from '#/packages/model-field/utils/getGroupingLabel';
import { Checkbox, CheckboxProps, Skeleton, Spinner, pluralize } from '#/packages/ui';
import { useImmediateItemState } from '#/packages/ui/src/hooks/useImmediateItemState';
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
> = React.memo((props) => {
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

  return (
    <ColoredCheckbox
      {...rest}
      tip={isDisabled && !props.isDisabled ? `Only ${limit} items can be selected` : null}
      tipProps={{
        place: 'left',
        positionStrategy: 'fixed',
        id: `item-selection-checkbox-${item[breakdown]}`
      }}
      color={color}
      isSelected={isSelected}
      isDisabled={isDisabled}
      onChange={handleChange}
    />
  );
});

export const AllItemsSelectionCheckbox: React.FC<
  CheckboxProps & {
    field?: ModelField;
    isLoading?: boolean;
    itemsCount?: number;
    onChange: (isSelected: boolean) => void;
  }
> = React.memo((props) => {
  const { field, itemsCount, isLoading, onChange, ...rest } = props;
  const label = getGroupingLabel(field);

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
});
