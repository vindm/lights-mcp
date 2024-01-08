import React from 'react';
import { motion } from 'framer-motion';
import { Loader, classNames } from '#/packages/ui';
import { AdBreakdownResult } from '#/src/api/datamodel';

type LoadingScreenProps = {
  size?: 'small' | 'medium' | 'large';
  queryResult?: AdBreakdownResult;
  isLoading?: boolean;
  isInitialLoading?: boolean;
  duration?: number;
  delay?: number;
  className?: string;
};

export const LoadingScreen: React.FC<LoadingScreenProps> = (props) => {
  const {
    size = 'large',
    duration = 0.35,
    delay = 0.35,
    className,
    isLoading,
    isInitialLoading
  } = props;

  const finalDelay = isInitialLoading ? 0 : delay;

  return (
    (isLoading || isInitialLoading) && (
      <motion.div
        className={classNames('bg-white bg-opacity-60 opacity-0 absolute z-20 inset-0', className)}
        transition={{
          duration,
          delay: finalDelay,
          layout: {
            type: 'spring'
          }
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
          <Loader size={size} />
          {/*<div className='text-sm text-center mt-2 '>{statusText} </div>*/}
          {/*<div className='text-xs text-center'>{statusPercentage}</div>*/}
        </div>
      </motion.div>
    )
  );
};

export default LoadingScreen;

function parseToNaturalLanguage(s: string) {
  // Split by underscore
  const words = s.split('_');

  // Convert to title case
  const titleCased = words
    .map((word: string, index: number) => {
      if (index == 0) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      }
      return word.toLowerCase();
    })
    .join(' ');

  // Check for certain keywords to add ellipsis or other punctuation
  if (titleCased.includes('Fetching')) {
    return titleCased + '...';
  } else if (titleCased.includes('Completed')) {
    return titleCased;
  } else {
    return titleCased;
  }
}
