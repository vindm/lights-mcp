import React from 'react';
import { Progressbar, Spinner, classNames, firstLetterUp } from '#/packages/ui';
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
    <div className={classNames('flex flex-col gap-2 transition-all', className)}>
      <div className={'flex justify-between items-center'}>
        {children || (
          <div className={'flex items-start gap-2 min-h-7'}>
            {props.completedAt ? (
              <Spinner size={'sm'} className={'m-0.5'} />
            ) : (
              <CopilotIcon loading={progress < 100} className={'my-0.5'} />
            )}

            <div className='flex flex-row items-center gap-2 min-h-4'>
              <AnimatedTyping
                key={status}
                text={status && `${firstLetterUp(status)}...`}
                className={classNames('text-sm loading-shimmer animate-shimmer', statusClassName)}
              />
            </div>
          </div>
        )}
      </div>
      {inProgress ? (
        <Progressbar className='flex-1 rounded-full' percentage={progress} disablePulse fake />
      ) : null}
    </div>
  );
};
