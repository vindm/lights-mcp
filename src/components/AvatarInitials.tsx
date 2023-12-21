'use client';

import classNames from '#/src/utils/classNames';

interface AvatarInitialsProps {
  className?: string;
  textClassName?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function AvatarInitials(props: AvatarInitialsProps) {
  const { size = 'md', name, className } = props;

  const initial = name?.length ? name.substring(0, 1).toUpperCase() : '';
  return (
    <span
      className={classNames(
        'inline-flex items-center justify-center rounded-full',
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
}
