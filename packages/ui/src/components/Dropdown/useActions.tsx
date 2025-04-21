import { XMarkIcon } from '@heroicons/react/20/solid';
import { useMemo } from 'react';
import { ButtonProps, classNames } from '#/packages/ui';
import { MaximizeIcon } from '#/packages/ui/src/icons/MaximizeIcon';
import { MinimizeIcon } from '#/packages/ui/src/icons/MinimizeIcon';

export type ButtonAction = ButtonProps & {
  active?: boolean;
  showOnHover?: boolean;
};

export type UseActionsProps = {
  actions?: ButtonAction[];
  withToggle?: boolean;
  toggleIconProps?: ButtonProps['iconProps'];
  toggleIconVisible?: boolean;

  id?: string;
  label?: string;
  onEdit?: () => void;
  onReset?: () => void;
  editProps?: Partial<ButtonProps>;
  resetProps?: Partial<ButtonProps>;
};

export const useActions = (props: UseActionsProps) => {
  const {
    withToggle,
    toggleIconProps,
    actions,

    id = '',
    label = '',
    onEdit,
    onReset,
    editProps,
    resetProps
  } = props;

  const finalActions = useMemo<ButtonAction[]>(
    () =>
      [
        onReset
          ? {
              id: 'reset',
              tip: ['Remove', label].filter(Boolean).join(' '),
              'data-testid': ['remove', id].filter(Boolean).join('-'),
              icon: XMarkIcon,
              ...resetProps,
              onClick: () => onReset()
            }
          : null,
        onEdit
          ? {
              id: 'edit',
              tip: [editProps?.active ? 'Minimize' : 'Expand', label].filter(Boolean).join(' '),
              'data-testid': ['edit', id].filter(Boolean).join('-'),
              icon: editProps?.active ? MinimizeIcon : MaximizeIcon,
              ...editProps,
              hasBorder: true,
              onClick: () => onEdit()
            }
          : null,
        ...(actions || [])
      ].filter(Boolean) as ButtonAction[],
    [actions, id, label, editProps, resetProps, onEdit, onReset]
  );

  const visibleActions = finalActions.filter(
    (action) => !action.showOnHover || action.active
  ) as ButtonAction[];
  const visibleCount = visibleActions.length;
  const hiddenCount = finalActions.length - visibleActions.length;

  const contentClassName = withToggle
    ? classNames(['pr-7', 'pr-11', 'pr-16'][visibleCount - 1])
    : classNames(
        ['', 'mr-6', 'pr-[52px]'][finalActions?.length || 0],
        ['', 'sm:mr-5', 'sm:mr-10'][hiddenCount]
      );

  const finalToggleIconProps = useMemo(() => {
    return {
      ...toggleIconProps,
      className: classNames(toggleIconProps?.className, '-mr-1')
    };
  }, [toggleIconProps]);

  return {
    actions: finalActions,
    contentClassName,
    toggleIconProps: finalToggleIconProps
  };
};
