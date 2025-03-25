import { ArrowsPointingInIcon, ArrowsPointingOutIcon, XMarkIcon } from '@heroicons/react/20/solid';
import { CubeIcon } from '@heroicons/react/24/outline';
import { useQueryClient } from '@tanstack/react-query';
import React, { memo } from 'react';
import { ListBox, ListBoxItem } from 'react-aria-components';
import { Button, Tooltip, classNames } from '#/packages/ui';
import { ActionButton } from '#/packages/ui/src/components/Dropdown/ActionButton';
import { getCustomBreakdownMutationQueryKey } from '#/src/components/CustomDimension/useCustomDimensionsQuery';
import styles from '#/src/components/metrics/styles.module.css';

export const BreakdownsListBox = memo((props) => {
  const { readOnly, onRemove, onEdit, selectedKeys, operator = null, ...rest } = props;

  const qc = useQueryClient();

  return (
    <>
      <ListBox
        {...rest}
        selectionMode={'single'}
        aria-label='Groups tags'
        className={'max-w-full contents'}
        layout='grid'
        dependencies={[styles, onRemove, onEdit, selectedKeys, rest.items]}
      >
        {(item) => {
          const selected = selectedKeys?.includes(item.value);
          const isMutating = qc.isMutating({
            mutationKey: getCustomBreakdownMutationQueryKey(),
            predicate: (mutation) => mutation.state.variables?.propertyName === item.value
          });

          return (
            <ListBoxItem
              key={item.value}
              id={item.value as string}
              textValue={item.label}
              className={classNames(
                styles.listBoxItem,
                'group/list-box-item outline-0 focus-visible:outline-none flex items-center gap-2 m-0'
              )}
            >
              <Button
                size={'sm'}
                component={'div'}
                color='white'
                weight='outline'
                isActive={selected}
                isLoading={isMutating}
                className={rest.items?.length > 1 && item.value !== 'custom' ? 'cursor-grab' : ''}
                icon={CubeIcon}
                iconProps={{
                  className: classNames(
                    'text-gray-500 group-hover/button:text-gray-600',
                    selected ? 'text-gray-400 group-hover/button:text-gray-400' : ''
                  )
                }}
                onClick={item.onClick}
              >
                <div
                  className={'flex items-center'}
                  data-tooltip-id={`group-tag-tooltip-${item.value}`}
                >
                  {item.label}
                </div>
                {readOnly || item.canRemove === false || !(onRemove || item.onRemove) ? null : (
                  <ActionButton
                    slot={'close'}
                    tip={{ content: 'Remove breakdown', place: 'bottom' }}
                    isOpen={selected}
                    className={'relative z-0 -ml-0.5 -mr-1.5 -my-0.5 p-0.5'}
                    icon={XMarkIcon}
                    onClick={() => (onRemove || item.onRemove)?.(item.value)}
                  />
                )}
                {readOnly || item.canEdit === false || !(onEdit || item.onEdit) ? null : (
                  <div
                    className={classNames(
                      'border-l shrink-0 flex items-center justify-center ml-0 -mr-2 -my-0.5 pl-0.5 transition-all',
                      selected ? 'border-l-gray-600' : 'border-l-gray-300'
                    )}
                  >
                    <ActionButton
                      tip={{ content: selected ? 'Collapse' : 'Expand', place: 'bottom' }}
                      isOpen={selected}
                      className={classNames('relative z-0 p-1')}
                      icon={selected ? ArrowsPointingInIcon : ArrowsPointingOutIcon}
                      iconProps={{ className: 'w-3 h-3' }}
                      onClick={() => {
                        (onEdit || item.onEdit)?.(item.value);
                      }}
                    />
                  </div>
                )}
              </Button>
            </ListBoxItem>
          );
        }}
      </ListBox>
      {props.items.map((item) =>
        item ? (
          <Tooltip
            key={item?.value}
            id={`group-tag-tooltip-${item?.value}`}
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
