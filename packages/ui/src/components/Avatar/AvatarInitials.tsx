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

export interface AvatarProps {
  className?: string;
  id?: number;
  name?: string;
  color?: string;
  defaultColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  Component?: string | React.FC<AvatarProps>;
  children?: React.ReactNode;
}

export const Avatar: React.FC<AvatarProps> = (props) => {
  const {
    size = 'md',
    id,
    defaultColor = 'bg-white',
    color = id ? generateBackgroundColor(id) : defaultColor,
    className,
    children,
    Component = 'div'
  } = props;

  return (
    <Component
      className={classNames(
        'inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden',
        color,
        {
          'h-4 w-4 text-[10px]': size === 'sm',
          'h-5 w-5 text-xs': size === 'md',
          'h-6 w-6 text-xs': size === 'lg',
          'h-8 w-8 text-sm': size === 'xl',
          'h-10 w-10 text-sm': size === '2xl',
          'h-16 w-16 text-sm': size === '3xl'
        },
        className
      )}
    >
      {typeof children === 'string' ? (
        <span className='font-medium leading-none text-white'>{children}</span>
      ) : (
        children
      )}
    </Component>
  );
};

export const AvatarInitials: React.FC<
  AvatarInitialsProps & {
    picture?: string | null;
  }
> = (props) => {
  const { id, picture, size = 'md', name, className } = props;

  return (
    <Avatar size={size} id={id} className={className}>
      {picture ? <img src={picture} alt={'Your picture'} /> : <Initials size={size} name={name} />}
    </Avatar>
  );
};

export const Initials: React.FC<AvatarInitialsProps> = (props) => {
  const { name } = props;
  const initial = name?.length ? name.substring(0, 1).toUpperCase() : '';

  return <span className='font-medium leading-none text-white'>{initial}</span>;
};
