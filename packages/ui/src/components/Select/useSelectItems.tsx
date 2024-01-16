import { classNames, IMenuItem, SelectOption } from '#/packages/ui';
import React, { useMemo } from 'react';

export const useSelectItems = (props: { options: SelectOption[] }): IMenuItem[] => {
  const { options } = props;

  const items: IMenuItem[] = useMemo(
    () =>
      options.map((option) => ({
        id: option.value,
        tooltip: option.tooltip,
        label: (
          <div className={'flex flex-1 gap-x-2 items-center truncate max-w-full'}>
            {typeof option.imgSrc === 'string' ? (
              <img className='h-5 w-5 text-gray-500' aria-hidden='true' src={option.imgSrc} />
            ) : typeof option.imgSrc === 'function' ? (
              <option.imgSrc className='h-5 w-5 text-gray-500' aria-hidden='true' />
            ) : (
              option.imgSrc
            )}
            <span className={classNames('truncate', !option.label && 'opacity-0')}>
              {option.label || 'No value'}
            </span>
          </div>
        )
      })),
    [options]
  );

  return items;
};
