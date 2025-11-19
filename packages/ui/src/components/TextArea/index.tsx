'use client';

import React, { useEffect, useRef } from 'react';
import { TextArea as BaseTextArea } from 'react-aria-components';
import { mergeRefs } from 'react-merge-refs';
import { classNames, useTextAreaAutoSizer } from '#/packages/ui';

export type { TextAreaProps } from 'react-aria-components';

export const TextArea = (props) => {
  const {
    size = 'medium',
    color = 'default',
    disabled,
    className,
    autoFocusDelay = false,
    rows,
    ...rest
  } = props;

  const ref = useTextAreaAutoSizer({ value: rest.value, rows });
  const localRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (autoFocusDelay) {
      const timeout = setTimeout(() => {
        localRef.current?.focus();
      }, autoFocusDelay);

      return () => clearTimeout(timeout);
    }
  }, [autoFocusDelay]);

  return (
    <BaseTextArea
      key={rest.name}
      ref={mergeRefs([ref, localRef])}
      data-gramm={'false'}
      {...rest}
      rows={rows}
      className={classNames(
        'w-full rounded appearance-none focus:outline-[0] focus:ring-1 focus:ring-inset focus:ring-primary-500 focus:border-primary-500 transition-all ease-in-out duration-150',
        { 'leading-4 h-7 px-2 text-xs': size === 'xs' },
        { 'leading-4 py-[5px] px-2 text-sm': size === 'small' },
        { 'leading-4 py-[7px] px-3 text-md sm:text-sm sm:leading-6': size === 'medium' },
        {
          'bg-neutral-300 hover:bg-neutral-400 focus:bg-neutral-300 border border-neutral-300 dark:bg-gray-100 dark:border-gray-100 text-gray-750 placeholder:text-gray-600':
            color === 'neutral'
        },
        {
          'bg-gray-100 hover:bg-gray-200 focus:bg-gray-100 border border-gray-100 dark:bg-gray-100 dark:border-gray-100 text-gray-750 placeholder:text-gray-700':
            color === 'gray'
        },
        {
          'border border-neutral-300 hover:border-neutral-400 text-gray-750 placeholder:text-gray-500':
            color === 'default'
        },
        {
          'bg-neutral-400 opacity-50': Boolean(disabled)
        },
        {
          'bg-neutral-200/50 text-black': Boolean(disabled) && color === 'default'
        },
        className
      )}
    />
  );
};
