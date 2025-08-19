'use client';

import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { Key } from 'react-aria-components';
import { Button, Select, Tooltip, classNames } from '#/packages/ui';
import { UPLIFT_DIMENSION_OPTIONS, type UpliftDimension } from '../constants';

export const UpliftDimensionChips: React.FC<{
  selected: UpliftDimension[];
  onAdd: (dimension: UpliftDimension) => void;
  onRemove: (dimension: UpliftDimension) => void;
}> = ({ selected, onAdd, onRemove }) => {
  const remaining = UPLIFT_DIMENSION_OPTIONS.filter(
    (o) => !selected.includes(o.value as UpliftDimension)
  ).map((option) => ({
    ...option,
    display: option.label
  }));

  // const selectedKeys = Array.from(selected);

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
      className={classNames('flex flex-wrap -m-0.5', 'bg-neutral-50 border rounded px-2 py-1.5')}
    >
      <div className='flex flex-wrap gap-1'>
        {selected.map((d) => {
          const dimensionOption = UPLIFT_DIMENSION_OPTIONS.find((o) => o.value === d);
          const label = dimensionOption?.label || d;

          return (
            <div key={d} className='m-0.5'>
              <Button
                size={'xs'}
                component={'div'}
                weight='outline'
                color='white'
                className={'cursor-default bg-white'}
              >
                <div className={'flex items-center'}>
                  <span className='text-black text-xs'>{label}</span>
                </div>
                <Button
                  size={'xs'}
                  color={'neutral'}
                  noBorder
                  weight={'ghost'}
                  tip={{ content: `Remove ${label}`, place: 'bottom' }}
                  className={
                    'relative z-0 p-0.5 -ml-0.5 -mr-1 -my-0.5 text-gray-500 hover:text-gray-600 !hover:text-black hover:bg-neutral-400'
                  }
                  icon={XMarkIcon}
                  onClick={() => onRemove(d)}
                />
              </Button>
            </div>
          );
        })}
      </div>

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
