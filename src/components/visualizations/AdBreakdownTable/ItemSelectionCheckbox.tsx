import React from 'react';
import { Checkbox, CheckboxProps, pluralize, Skeleton, Spinner, Tooltip } from '#/packages/ui';
import { Breakdown } from '#/src/types/Breakdown';
import { ModelField, ModelFieldType } from '#/src/types/ModelField';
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

const labels: Record<string, string> = {
  [Breakdown.AD_ID]: 'ad',
  [Breakdown.AD_NAME]: 'ad',
  [Breakdown.ADSET_NAME]: 'adset',
  [Breakdown.CAMPAIGN_NAME]: 'campaign'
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
  const label =
    field.fieldType === ModelFieldType.DIMENSION
      ? labels[field.propertyName] || field.name.toLowerCase()
      : 'group';

  return (
    <div className={'flex gap-x-3 items-center'}>
      {field && isLoading ? (
        <Spinner size={'small'} />
      ) : props.isDisabled ? null : (
        <Skeleton active={isLoading}>
          <Checkbox
            color={'secondary'}
            isSelected={Boolean(visualizedItems?.length)}
            onChange={onChange}
            {...rest}
          />
        </Skeleton>
      )}
      {field && isLoading ? (
        `Loading ${label}s...`
      ) : field ? (
        visualizedItems?.length ? (
          [visualizedItems.length, pluralize(visualizedItems.length, label), 'selected'].join(' ')
        ) : (
          `No ${label}s selected`
        )
      ) : (
        <Skeleton width={'120px'} size={'2xs'} />
      )}
    </div>
  );
};
