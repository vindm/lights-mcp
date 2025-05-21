import { CubeIcon } from '@heroicons/react/24/outline';
import { useQueryClient } from '@tanstack/react-query';
import React, { memo, useCallback, useMemo } from 'react';
import { ListBox, ListBoxItem, ListBoxProps } from 'react-aria-components';
import { getCustomBreakdownMutationQueryKey } from '#/packages/custom-dimension/queries/useCustomDimensionsQuery';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { Button, IMenuItem, Tooltip, classNames } from '#/packages/ui';
import { Actions } from '#/packages/ui/src/components/Dropdown/ActionButton';
import { useActions } from '#/packages/ui/src/components/Dropdown/useActions';
import styles from '#/src/components/metrics/styles.module.css';

export const BreakdownsListBox: React.FC<
  ListBoxProps<IMenuItem<Breakdown>> & {
    readOnly?: boolean;
    selectedKeys?: Breakdown[];
    items?: IMenuItem<Breakdown>[];
    onRemove: (value: Breakdown) => void;
    onEdit: (value: Breakdown) => void;
  }
> = memo((props) => {
  const { readOnly, onRemove, onEdit, selectedKeys, ...rest } = props;
  const qc = useQueryClient();

  const handleEdit = useCallback(
    (id) => {
      return onEdit(id, props.items?.findIndex((item) => item.id === id) + 1);
    },
    [props.items, onEdit]
  );

  return (
    <>
      <ListBox
        {...rest}
        data-testid='breakdowns-list'
        selectionMode={'single'}
        aria-label='Groups tags'
        className={'max-w-full contents'}
        layout='grid'
        dependencies={[onRemove, onEdit, selectedKeys]}
      >
        {(item) => {
          const isMutating = qc.isMutating({
            mutationKey: getCustomBreakdownMutationQueryKey(),
            predicate: (mutation) => mutation.state.variables?.propertyName === item.id
          });

          const selected = item.id && selectedKeys?.includes(item.id);

          return (
            <ListBoxItem
              id={item.id as string}
              textValue={typeof item.label === 'string' ? item.label : item.id}
              className={classNames(
                styles.listBoxItem,
                'group/list-box-item outline-0 focus-visible:outline-none flex shrink-0 items-center gap-2 m-0 relative'
              )}
            >
              <BreakdownsListBoxItem
                multiple={props.items?.length > 1}
                index={props.items?.indexOf(item) + 1}
                item={item}
                readOnly={readOnly}
                selected={selected}
                isLoading={isMutating}
                onRemove={onRemove}
                onEdit={handleEdit}
              />
            </ListBoxItem>
          );
        }}
      </ListBox>
      {props.items?.map((item) =>
        item ? (
          <Tooltip
            key={item?.id}
            id={`group-tag-tooltip-${item?.id}`}
            place={'top'}
            positionStrategy={'fixed'}
          >
            {`Group by ${item?.label}`}
          </Tooltip>
        ) : null
      )}
    </>
  );
});

export const BreakdownsListBoxItem = (props) => {
  const { item, index, readOnly, onRemove, onEdit, selected, isLoading, multiple } = props;

  const hasRemove = !readOnly && item.canRemove !== false && (onRemove || item.onRemove);
  const hasEdit = !readOnly && item.canEdit && (onEdit || item.onEdit);

  const { actions, contentClassName } = useActions({
    onEdit: useMemo(() => {
      return hasEdit ? () => onEdit(index) : undefined;
    }, [hasEdit, onEdit, index]),
    onReset: useMemo(() => {
      return hasRemove ? () => onRemove(item.id) : undefined;
    }, [hasRemove, onRemove, item.id]),
    editProps: useMemo(() => ({ active: selected }), [selected])
  });

  return (
    <>
      <Button
        size={'sm'}
        component={'div'}
        color='white'
        weight='outline'
        isActive={selected}
        isLoading={isLoading}
        className={classNames(
          multiple && item.id !== 'custom' ? 'cursor-grab' : '',
          'sm:max-w-[360px] max-w-[90vw]'
        )}
        icon={CubeIcon}
        iconProps={{
          className: classNames(
            'text-gray-500 group-hover/button:text-gray-600',
            selected ? 'text-gray-400 group-hover/button:text-gray-400' : ''
          )
        }}
        onClick={hasEdit ? () => onEdit(index) : undefined}
      >
        <div
          className={classNames('truncate', contentClassName)}
          data-tooltip-id={`group-tag-tooltip-${item.id}`}
        >
          {item.label}
        </div>
      </Button>
      {actions.length ? <Actions actions={actions} isOpen={selected} /> : null}
    </>
  );
};
