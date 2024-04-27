'use client';
import { motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';

export const ListItem: React.FC<
  React.ComponentProps<'div'> & {
    index?: number;
    color?: 'primary' | 'callout' | 'neutral' | null;
    className?: string;
  }
> = (props) => {
  const { index = 0, color, duration = 0.15, delay = index * (duration / 2), ...rest } = props;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ ease: 'easeIn', duration, delay }}
      {...rest}
      className={classNames(props.className, {
        'bg-callout-1 border-callout-2': color === 'callout',
        'bg-primary-1 border-primary-2': color === 'primary',
        'bg-gray-100 border-gray-200': color === 'neutral'
      })}
    />
  );
};
