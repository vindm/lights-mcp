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
      initial={false}
      animate={{ opacity: 1, height: 'fit-content' }}
      exit={{ opacity: 0, height: 0 }}
      transition={withAnimation ? { ease: 'easeIn', duration, delay } : { duration: 0 }}
      {...rest}
      className={classNames(
        'bg-white border border-dark-200 rounded  overflow-hidden',
        props.className,
        {
          'bg-callout-50 border-callout-200': color === 'callout',
          'bg-primary-100 border-primary-200': color === 'primary',
          'bg-neutral-50 border-neutral-100': color === 'neutral'
        }
      )}
    />
  );
};
