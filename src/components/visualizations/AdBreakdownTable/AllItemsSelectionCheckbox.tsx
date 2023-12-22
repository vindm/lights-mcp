import React from 'react';
import { pluralize } from '#/src/utils/pluralize';
import { Skeleton } from '#/src/components/Skeleton/Skeleton';
import { ItemVisualized } from '../types';
import { Checkbox, CheckboxProps } from './Checkbox';

export const AllItemsSelectionCheckbox: React.FC<
  CheckboxProps & {
    label: string;
    isLoading?: boolean;
    visualizedItems: ItemVisualized[];
    onChange: (isSelected: boolean) => void;
  }
> = (props) => {
  const { label, visualizedItems, isLoading, onChange, ...rest } = props;

  return (
    <div className={'flex gap-x-2 items-center'}>
      {props.isDisabled ? null : (
        <Skeleton active={isLoading}>
          <Checkbox
            color={'black'}
            isSelected={visualizedItems.length > 0}
            onChange={onChange}
            {...rest}
          />
        </Skeleton>
      )}
      {label && !isLoading ? (
        visualizedItems.length ? (
          [
            visualizedItems.length,
            pluralize(visualizedItems.length, label === 'Ad id' ? 'ad' : label.toLowerCase()),
            'selected'
          ].join(' ')
        ) : (
          'No items selected'
        )
      ) : (
        <Skeleton width={'120px'} size={'2xs'} />
      )}
    </div>
  );
};
