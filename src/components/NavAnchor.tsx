'use client';
import React from 'react';
import Link, { LinkProps } from 'next/link';
import { classNames } from '#/packages/ui/src/utils/classNames';

export interface AnchorProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  Component?: React.FC<any>;
  children: React.ReactNode;
  onClick?: (e: React.SyntheticEvent) => void;
}

export const Anchor = (props: AnchorProps) => {
  const { size = 'md', Component = 'a' } = props;

  return (
    <Component
      {...props}
      className={classNames(
        props.className,
        'inline-flex items-center cursor-pointer',
        'font-medium leading-6 transition-colors',
        {
          'text-sm': size === 'sm',
          'text-md': size === 'md',
          'text-lg': size === 'lg'
        },
        'text-primary-4 hover:text-primary-5',
        'dark:text-[rgb(126,152,253)] dark:hover:text-[rgb(159,178,255)]'
      )}
    >
      {props.children}
    </Component>
  );
};

export const NavAnchor = (props: AnchorProps & LinkProps) => {
  return <Anchor {...props} Component={Link} />;
};
