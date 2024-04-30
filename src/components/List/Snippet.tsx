'use client';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';

export const Snippet: React.FC<
  React.ComponentProps<'div'> & {
    index?: number;
    color?: 'primary' | 'callout' | 'neutral' | null;
    className?: string;
    delay?: number;
    duration?: number;
    withAnimation?: boolean;
  }
> = (props) => {
  const {
    index = 0,
    color,
    duration = 0.25,
    delay = index * (duration / 2),
    withAnimation,
    ...rest
  } = props;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'fit-content' }}
      exit={{ opacity: 0, height: 0 }}
      transition={withAnimation ? { ease: 'easeIn', duration, delay } : { duration: 0 }}
      {...rest}
      className={classNames('bg-white border rounded  overflow-hidden', props.className, {
        'bg-callout-1 border-callout-2': color === 'callout',
        'bg-primary-1 border-primary-2': color === 'primary',
        'bg-gray-100 border-gray-200': color === 'neutral'
      })}
    />
  );
};
