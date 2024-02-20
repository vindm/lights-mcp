import React from 'react';
import { pluralize, Skeleton, Checkbox, CheckboxProps } from '#/packages/ui';

export const AllItemsSelectionCheckbox: React.FC<
  CheckboxProps & {
    label: string;
    isLoading?: boolean;
    visualizedItems?: string[];
    onChange: (isSelected: boolean) => void;
  }
> = (props) => {
  const { label, visualizedItems, isLoading, onChange, ...rest } = props;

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
      {label && !isLoading ? (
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
