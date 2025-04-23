import { CubeIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Button, classNames } from '#/packages/ui';
import { Actions } from '#/packages/ui/src/components/Dropdown/ActionButton';
import { useActions } from '#/packages/ui/src/components/Dropdown/useActions';

export const CustomDimensionButton = (props) => {
  const { className, onEdit, onReset, isEdit, ...rest } = props;

  const { actions, contentClassName } = useActions({
    withToggle: false,
    id: 'dimension',
    label: 'grouping',
    editProps: {
      active: isEdit,
      showOnHover: false,
      tip: null,
      weight: 'inline',
      component: 'div'
    },
    onEdit: onEdit,
    onReset: onReset
  });

  return (
    <div className={classNames('w-fit relative', contentClassName, className)}>
      <Button
        icon={CubeIcon}
        {...rest}
        className={classNames(isEdit ? ' text-gray-500' : ' text-gray-600', '')}
        iconProps={{ className: classNames('text-gray-400', '') }}
      >
        <div className={contentClassName}>Custom breakdowns</div>
      </Button>
      {actions?.length ? <Actions actions={actions} /> : null}
    </div>
  );
};
