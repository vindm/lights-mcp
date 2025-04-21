import React from 'react';
import { Button, ButtonProps, classNames } from '#/packages/ui';
import { ButtonAction } from '#/packages/ui/src/components/Dropdown/useActions';
type ActionButtonProps = ButtonAction &
  ButtonProps & {
    isOpen?: boolean;
    showOnHover?: boolean;
  };

export const ActionButton: React.FC<ActionButtonProps> = (props) => {
  const { icon, iconProps = {}, isOpen, className, active, showOnHover, ...rest } = props;

  return (
    <Button
      size={'sm'}
      color={'neutral'}
      weight={'ghost'}
      {...rest}
      tip={
        typeof rest.tip === 'string'
          ? { content: rest.tip, positionStrategy: 'fixed', place: 'bottom' }
          : rest.tip
      }
      isActive={active}
      noBorder
      className={classNames(
        'p-0.5 transition-all',
        isOpen
          ? 'text-gray-400 hover:text-white hover:bg-dark-950'
          : 'text-gray-500 group-hover:text-gray-600 group-hover:hover:text-secondary-950 hover:bg-neutral-400 hover:text-secondary-950',

        active && 'text-white bg-primary-900',
        showOnHover && 'opacity-0 group-hover:opacity-100',
        className
      )}
      icon={icon}
      iconProps={{ ...iconProps, className: classNames('w-4 h-4', iconProps.className) }}
    />
  );
};

export const Actions = ({
  actions,
  isOpen,
  withChevron
}: {
  actions: ActionButtonProps[];
  isOpen: boolean;
  withChevron: boolean;
}) => {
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
            action.hasBorder ? 'border-l pl-1' : '',
            isOpen ? 'border-l-gray-600' : 'border-l-gray-300'
          )}
        >
          <ActionButton {...action} clickArea isOpen={isOpen} withChevron={withChevron} />
        </div>
      ))}
    </div>
  );
};
