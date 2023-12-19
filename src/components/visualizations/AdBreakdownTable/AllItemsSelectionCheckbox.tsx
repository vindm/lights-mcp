import React from 'react';
import { Checkbox, CheckboxProps } from '#/src/components/visualizations/AdBreakdownTable/Checkbox';
import { ItemVisualized } from '#/src/components/visualizations/types';
import { pluralize } from '#/src/utils/pluralize';

export const AllItemsSelectionCheckbox: React.FC<
  CheckboxProps & {
    label: string;
    visualizedItems: ItemVisualized[];
    onChange: (isSelected: boolean) => void;
  }
> = (props) => {
  const { label, visualizedItems, onChange, ...rest } = props;

  return label ? (
    <div className={'flex gap-x-2 items-center'}>
      {props.isDisabled ? null : (
        <Checkbox
          color={'black'}
          isSelected={visualizedItems.length > 0}
          onChange={onChange}
          {...rest}
        />
      )}
      {visualizedItems.length} {pluralize(visualizedItems.length, label.toLowerCase() || 'group')}{' '}
      selected
    </div>
  ) : null;
};
