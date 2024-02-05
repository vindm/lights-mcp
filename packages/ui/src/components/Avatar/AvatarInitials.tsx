'use client';

import React from 'react';
import { classNames } from '../../utils/classNames';
import { generateBackgroundColor } from '../../utils/generateBackgroundColor';

export interface AvatarInitialsProps {
  className?: string;
  textClassName?: string;
  id?: number;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const AvatarInitials: React.FC<AvatarInitialsProps> = (props) => {
  const { size = 'md', id, name, className } = props;

  const initial = name?.length ? name.substring(0, 1).toUpperCase() : '';
  const color = id ? generateBackgroundColor(id) : 'bg-gray-400';

  return (
    <span
      className={classNames(
        'inline-flex shrink-0 items-center justify-center rounded-full',
        color,
        {
          'h-4 w-4 text-[10px]': size === 'sm',
          'h-5 w-5 text-xs': size === 'md',
          'h-6 w-6 text-sm': size === 'lg'
        },
        className
      )}
    >
      <span className='font-medium leading-none text-white'>{initial}</span>
    </span>
  );
};
