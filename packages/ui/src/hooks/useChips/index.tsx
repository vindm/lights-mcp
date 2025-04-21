import { useCallback, useMemo } from 'react';
import { DropPosition } from 'react-aria-components';
import { IMenuItem, MenuKey, useImmediateItemState } from '#/packages/ui';

export type UseChipsProps<T extends MenuKey> = {
  value: T[];
  options: (string | IMenuItem<T>)[];
  onChange: (values: T[]) => void;
};

export const useChips = <T extends MenuKey = MenuKey>(props: UseChipsProps<T>) => {
  const { value: initialValue, options: initialOptions, onChange: initialOnChange } = props;

  const options = useMemo(
    () =>
      initialOptions?.map((option) =>
        typeof option === 'string'
          ? {
              value: option,
              id: option,
              label: option
            }
          : {
              ...option,
              id: option.id || option.value
            }
      ),
    [initialOptions]
  );

  const [value, onChange] = useImmediateItemState<T[]>(initialValue, initialOnChange);

  const valueAsSet = useMemo(() => new Set<T>(value || []), [value]);
  const valueAsArray = useMemo<IMenuItem<T>[]>(
    () =>
      ((value && Array.from(value)) || [])
        .map((v) => {
          const option = options.find((it) => (typeof it === 'string' ? it === v : it.id === v));

          return option
            ? { ...(typeof option === 'string' ? { value: option } : option), id: v }
            : null;
        })
        .filter(Boolean) as IMenuItem<T>[],
    [value, options]
  );

  const onRemove = useCallback(
    (key: T) => {
      valueAsSet.delete(key);
      onChange(Array.from(valueAsSet));
    },
    [valueAsSet, onChange]
  );

  const onReorder = useCallback(
    (target: T, drag: Set<T>, direction: DropPosition) => {
      const newValue = Array.from(valueAsSet);
      const targetIndex = newValue?.findIndex((item) => item === target);
      const dragIndex = newValue?.findIndex((item) => item === [...drag][0]);

      if (targetIndex === -1 || dragIndex === -1 || targetIndex === dragIndex) {
        return;
      }

      const [draggedItem] = newValue.splice(dragIndex, 1);

      let newIndex = targetIndex;

      if (direction === 'before') {
        newIndex = targetIndex - (dragIndex < targetIndex ? 1 : 0);
      } else if (direction === 'after') {
        newIndex = targetIndex + (dragIndex > targetIndex ? 1 : 0);
      }

      newValue.splice(newIndex, 0, draggedItem);

      onChange(newValue);
    },
    [valueAsSet, onChange]
  );

  return {
    value,
    valueAsSet,
    valueAsArray,
    onChange,
    onReorder,
    onRemove
  };
};
