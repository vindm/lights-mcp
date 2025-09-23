'use client';

import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { Key, ListBox, ListBoxItem, useDragAndDrop } from 'react-aria-components';
import { Button, Select, Tooltip, classNames, useChips } from '#/packages/ui';
import { UPLIFT_DIMENSION_OPTIONS, type UpliftDimension } from '../constants';

import styles from './styles.module.css';

export const UpliftDimensionChips: React.FC<{
  selected: UpliftDimension[];
  onAdd: (dimension: UpliftDimension) => void;
  onRemove: (dimension: UpliftDimension) => void;
  onReorder?: (dimensions: UpliftDimension[]) => void;
}> = ({ selected, onAdd, onRemove: onRemoveProp, onReorder: onReorderProp }) => {
  const remaining = UPLIFT_DIMENSION_OPTIONS.filter(
    (o) => !selected.includes(o.value as UpliftDimension)
  ).map((option) => ({
    ...option,
    display: option.label
  }));

  const { valueAsArray, onReorder, onRemove } = useChips({
    value: selected,
    options: [...UPLIFT_DIMENSION_OPTIONS],
    onChange: (dimensions: UpliftDimension[]) => {
      if (onReorderProp) {
        onReorderProp(dimensions);
      }
    }
  });

  const { dragAndDropHooks } = useDragAndDrop({
    getItems: (keys) =>
      [...keys].map((key) => {
        return { 'text/plain': key as string };
      }),
    onReorder(e) {
      onReorder(
        e.target.key as UpliftDimension,
        e.keys as Set<UpliftDimension>,
        e.target.dropPosition
      );
    }
  });

  const onAction = useCallback(
    (dimension: Key | Key[] | null) => {
      Array.isArray(dimension) && (dimension = dimension[0]);
      if (dimension && !selected.includes(dimension as UpliftDimension)) {
        onAdd(dimension as UpliftDimension);
      }
    },
    [selected, onAdd]
  );

  return (
    <div
      className={classNames(
        'flex flex-wrap -m-0.5',
        'bg-neutral-50 border rounded px-2 py-1.5',
        styles.listBox
      )}
    >
      <ListBox
        aria-label='Dimension chips'
        items={valueAsArray}
        dragAndDropHooks={dragAndDropHooks}
        className={'max-w-full contents'}
        layout='grid'
        dependencies={[styles, onRemove, onRemoveProp]}
      >
        {(item) => (
          <ListBoxItem
            key={item.id}
            id={item.id as string}
            textValue={item.label as string}
            className={classNames(styles.listBoxItem, 'group/list-box-item')}
          >
            <Button
              size={'xs'}
              component={'div'}
              weight='outline'
              color='white'
              className={'cursor-grab m-0.5 bg-white'}
            >
              <div className={'flex items-center'}>
                <span className='text-black text-xs'>{item.label}</span>
              </div>
              <Button
                size={'xs'}
                color={'neutral'}
                noBorder
                weight={'ghost'}
                tip={{ content: `Remove ${item.label}`, place: 'bottom' }}
                className={
                  'relative z-0 p-0.5 -ml-0.5 -mr-1 -my-0.5 text-gray-500 hover:text-gray-600 !hover:text-black hover:bg-neutral-400'
                }
                icon={XMarkIcon}
                onClick={() => {
                  onRemove(item.id as UpliftDimension);
                  onRemoveProp(item.id as UpliftDimension);
                }}
              />
            </Button>
          </ListBoxItem>
        )}
      </ListBox>

      <div className='m-0.5'>
        <Select
          options={remaining}
          onChange={onAction}
          size={'sm'}
          label={() => <div>Add creative dimension</div>}
          type={'menu'}
          color={'white'}
          weight={'ghost'}
          withChevron={false}
          icon={PlusIcon}
        />
      </div>

      <Tooltip id={'dimension-menu'} place={'bottom'} positionStrategy={'fixed'} />
    </div>
  );
};
