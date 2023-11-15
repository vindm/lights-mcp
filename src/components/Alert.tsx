'use client';
import { ComponentType } from 'react';
import { NoSymbolIcon } from '@heroicons/react/20/solid';

interface AlertComponentProps {
  symbol?: ComponentType;
  children: React.ReactNode | React.ReactNode[] | string;
}

export function Alert(props: AlertComponentProps) {
  const Symbol = props.symbol || NoSymbolIcon;

  return (
    <div className='rounded-lg bg-callout-1 border border-callout-2 py-3 px-4'>
      <div className='flex'>
        <div className='flex-shrink-0'>
          <Symbol className='h-5 w-5 text-callout-3' />
        </div>
        <div className='ml-3'>
          <p className='text-sm font-medium text-gray-750'>{props.children}</p>
        </div>
      </div>
    </div>
  );
}
