import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AdBreakdownResult } from '#/src/api/datamodel';
import Loader from '#/src/components/Loader/Loader';
import classNames from '#/src/utils/classNames';

type LoadingScreenProps = {
  size?: 'small' | 'medium' | 'large';
  queryResult?: AdBreakdownResult;
  isLoading?: boolean;
  isInitialLoading?: boolean;
  className?: string;
};

export function LoadingScreen(props: LoadingScreenProps) {
  const { size = 'large', className, queryResult, isLoading, isInitialLoading } = props;
  const { completed, percentage, status } = queryResult || {};
  // const statusText = parseToNaturalLanguage(status || '');
  // const statusPercentage =
  //   percentage == undefined || percentage == 1 ? '' : `${Math.round((percentage || 0) * 100)} %`;
  const duration = isInitialLoading ? 0 : 0.5;

  return (
    <AnimatePresence>
      {(isLoading || isInitialLoading) && (
        <motion.div
          className={classNames(
            'bg-white bg-opacity-60 opacity-0 absolute z-10 inset-0',
            className
          )}
          transition={{
            duration,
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
      )}
    </AnimatePresence>
  );
}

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
