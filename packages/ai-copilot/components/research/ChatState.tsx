import { LightBulbIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import React from 'react';
import { Progressbar, classNames } from '#/packages/ui';
import { AnimatedTyping } from '#/packages/ui/src/components/AnimatedTyping';
import { SuperAdsIconWithBgSvg } from '#/packages/ui/src/icons/SuperAdsIcon';

export const CopilotIcon = (props) => {
  const { size = 'md', loading, className } = props;

  return (
    <SuperAdsIconWithBgSvg
      className={classNames(
        'shrink-0 ',
        {
          'size-4': size === 'sm' || size === 'md',
          'size-6': size === 'lg'
        },
        loading ? 'text-primary-600' : 'text-primary-600',
        className
      )}
    />
  );
};

export const ChatState = (props) => {
  const { progress, status, children, className, statusClassName, inProgress } = props;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className={classNames('flex flex-col gap-2 transition-all', className)}
    >
      <div className={'flex justify-between items-center'}>
        {children || (
          <div className={'flex items-start gap-2 min-h-7'}>
            {props.completedAt ? (
              <LightBulbIcon className={'size-4 text-dark-800'} />
            ) : (
              <CopilotIcon loading={progress < 100} className={'my-0.5'} />
            )}

            <div className='flex flex-row items-center gap-2 min-h-4'>
              <AnimatedTyping
                key={status}
                text={`${status}...`}
                className={classNames('text-sm loading-shimmer animate-shimmer', statusClassName)}
              />
            </div>
          </div>
        )}
        {/*{isResearching ? (*/}
        {/*  <div>*/}
        {/*    <Button icon={ChevronDoubleRightIcon}>Skip remaining steps</Button>*/}
        {/*  </div>*/}
        {/*) : null}*/}
      </div>
      {inProgress ? (
        <Progressbar className='flex-1 rounded-full' percentage={progress} disablePulse fake />
      ) : null}
    </motion.div>
  );
};
