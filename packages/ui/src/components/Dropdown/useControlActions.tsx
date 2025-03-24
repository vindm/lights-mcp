import { XMarkIcon } from '@heroicons/react/20/solid';
import { PencilIcon } from '@heroicons/react/24/outline';
import { useMemo } from 'react';
import { ButtonProps } from '#/packages/ui';
import { UseActionsProps, useActions } from '#/packages/ui/src/components/Dropdown/useActions';

export const useControlActions = (
  props: UseActionsProps & {
    id?: string;
    label?: string;
    editProps?: Partial<ButtonProps>;
    resetProps?: Partial<ButtonProps>;
    onEdit?: () => void;
    onReset?: () => void;
  }
) => {
  const { id = '', label = '', onEdit, editProps, onReset, resetProps, ...rest } = props;

  const initialActions = useMemo(
    () =>
      [
        onEdit
          ? {
              id: 'edit',
              showOnHover: true,
              tip: ['Edit', label].filter(Boolean).join(' '),
              'data-testid': ['edit', id].filter(Boolean).join('-'),
              icon: PencilIcon,
              ...editProps,
              iconProps: { className: 'w-3 h-3 m-0.5', strokeWidth: 2 },
              onClick: () => onEdit()
            }
          : null,
        onReset
          ? {
              id: 'reset',
              tip: ['Remove', label].filter(Boolean).join(' '),
              'data-testid': ['remove', id].filter(Boolean).join('-'),
              icon: XMarkIcon,
              ...resetProps,
              onClick: () => onReset()
            }
          : null
      ].filter(Boolean),
    [onReset, onEdit, editProps, resetProps]
  );

  return useActions({
    ...rest,
    actions: initialActions
  });
};
