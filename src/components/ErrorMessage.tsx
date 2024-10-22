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
        size === 'xs' ? 'gap-y-1' : 'gap-y-2',
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      {...(rest as MotionProps)}
    >
      <ExclamationTriangleIcon
        data-testid={'error-message-icon'}
        className={size === 'xs' ? 'w-4 h-4 text-gray-400' : 'w-6 h-6 text-gray-400'}
      />
      <div className={'flex flex-col gap-y-1 justify-center items-center'}>
        <span
          className={classNames(
            'text-center',
            size === 'xs' ? 'text-xs font-normal leading-3 text-gray-400' : 'font-medium'
          )}
        >
          {title}
        </span>
        {size === 'xs' ? null : (
          <p className={'text-sm text-gray-500 text-center max-w-full truncate'}>{message}</p>
        )}
      </div>
    </motion.div>
  );
};
