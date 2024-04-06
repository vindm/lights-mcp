'use client';
import { NoSymbolIcon } from '@heroicons/react/20/solid';
import React, { ComponentType } from 'react';
import { classNames } from '#/packages/ui';

export interface AlertProps {
  symbol?: ComponentType;
  children: React.ReactNode | React.ReactNode[] | string;
  className?: string;
}

export const Alert: React.FC<AlertProps> = (props) => {
  const Symbol = props.symbol || NoSymbolIcon;

  return (
    <div
      className={classNames(
        'rounded-lg bg-callout-1 border border-callout-2 py-3 px-4',
        {
          'bg-gray-100 border-gray-100': props.color === 'neutral'
        },
        props.className
      )}
    >
      <div className='flex'>
        <div className='flex-shrink-0'>
          <Symbol
            className={classNames('h-5 w-5 text-callout-3', {
              'text-gray-500': props.color === 'neutral'
            })}
          />
        </div>
        <div className='ml-3 flex-1'>
          {typeof props.children === 'string' ? (
            <p className='text-sm font-medium text-gray-750'>{props.children}</p>
          ) : (
            props.children
          )}
        </div>
      </div>
    </div>
  );
};
