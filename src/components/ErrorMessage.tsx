import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { MotionProps, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';
import { UiSize } from '#/packages/ui/src/types';

export interface ErrorMessageProps extends MotionProps {
  title?: string;
  message?: string;
  className?: string;
  size: UiSize;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = (props) => {
  const {
    size,
    title = 'Something went wrong',
    message = "Please try to refresh the page. We're working on that problem.",
    className,
    ...rest
  } = props;

  return (
    <motion.div
      className={classNames(
        'flex flex-col justify-center items-center h-full w-full min-h-[inherit]',
        size === 'xs' ? 'gap-y-1' : 'gap-y-4',
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      {...(rest as MotionProps)}
    >
      <div
        className={classNames(
          'flex items-center justify-center bg-secondary-100 rounded-full p-7',
          size === 'xs' && 'p-0 bg-transparent '
        )}
      >
        <ExclamationTriangleIcon
          data-testid={'error-message-icon'}
          className={classNames('w-7 h-7 text-secondary-800', size === 'xs' && 'w-4 h-4')}
        />
      </div>
      <div className={'flex flex-col gap-y-1 justify-center items-center'}>
        {title ? (
          <h2
            className={classNames(
              'text-gray-750 text-xl font-medium text-center',
              size === 'xs' && 'text-xs leading-3 text-gray-400'
            )}
          >
            {title}
          </h2>
        ) : null}
        {message && size !== 'xs' ? (
          <p className={'text-gray-500 text-sm font-normal text-center max-w-full truncate'}>
            {message}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
};
