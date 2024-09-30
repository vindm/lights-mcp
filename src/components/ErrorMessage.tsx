import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { MotionProps, motion } from 'framer-motion';
import React from 'react';
import { classNames } from '#/packages/ui';

export interface ErrorMessageProps extends MotionProps {
  title?: string;
  message?: string;
  className?: string;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = (props) => {
  const {
    title = 'Something went wrong',
    message = "Please try to refresh the page. We're working on that problem.",
    className,
    ...rest
  } = props;

  return (
    <motion.div
      className={classNames(
        'flex flex-col justify-center items-center h-full w-full gap-y-2 min-h-[inherit]',
        className
      )}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      {...(rest as MotionProps)}
    >
      <ExclamationTriangleIcon
        data-testid={'error-message-icon'}
        className={'w-6 h-6 text-gray-400'}
      />
      <div className={'flex flex-col gap-y-1 justify-center items-center'}>
        <span className={'font-medium text-center'}>{title}</span>
        <p className={'text-sm text-gray-500 text-center max-w-full truncate'}>{message}</p>
      </div>
    </motion.div>
  );
};
