import React from 'react';
import { Button, ButtonProps, classNames } from '#/packages/ui';

export type ActionButtonProps = {
  action: ButtonProps &
    Required<Pick<ButtonProps, 'tip' | 'icon' | 'onClick'>> & {
      showOnHover?: boolean;
    };
  isParentActive?: boolean;
  clickArea?: boolean;
};

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
  const {
    action: { showOnHover, tip, className, iconProps, ...actionButtonProps },
    isParentActive,
    clickArea
  } = props;

  return (
    <Button
      size={'sm'}
      color={'neutral'}
      weight={'ghost'}
      clickArea={clickArea}
      {...actionButtonProps}
      tip={
        typeof tip === 'string' ? { content: tip, positionStrategy: 'fixed', place: 'bottom' } : tip
      }
      noBorder
      className={classNames(
        'p-0.5 transition-all',
        isParentActive
          ? 'text-gray-400 hover:text-white hover:bg-dark-950'
          : 'text-gray-500 group-hover:text-gray-600 group-hover:hover:text-secondary-950 hover:bg-neutral-400 hover:text-secondary-950',

        showOnHover && 'opacity-0 group-hover:opacity-100',
        className
      )}
      iconProps={{ ...iconProps, className: classNames('w-4 h-4', iconProps?.className) }}
    />
  );
};

type ActionsProps = Pick<ActionButtonProps, 'isParentActive'> & {
  actions: ActionButtonProps['action'][];
};

export const Actions = ({ actions, isParentActive }: ActionsProps) => {
  return (
    <div
      className={classNames('shrink-0 flex items-start absolute right-px pl-1 top-px bottom-px')}
    >
      {actions?.map((action) => (
        <div
          key={action.id}
          className={classNames(
            'flex justify-center items-center shrink-0 h-full relative transition-all',
            'h-full pr-1',
            isParentActive ? 'border-l-gray-600' : 'border-l-gray-300'
          )}
        >
          <ActionButton action={action} clickArea isParentActive={isParentActive} />
        </div>
      ))}
    </div>
  );
};
