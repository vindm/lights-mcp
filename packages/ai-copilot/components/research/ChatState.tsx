import React from 'react';
import { Progressbar, classNames } from '#/packages/ui';
import { AnimatedTyping } from '#/packages/ui/src/components/AnimatedTyping';
import { SuperAdsIconWithBgSvg } from '#/packages/ui/src/icons/SuperAdsIcon';

export const CopilotIcon = (props) => {
  const { size = 'md', loading } = props;

  return (
    <SuperAdsIconWithBgSvg
      className={classNames(
        'shrink-0 ',
        {
          'size-4': size === 'sm',
          'size-5': size === 'md',
          'size-6': size === 'lg'
        },
        loading ? 'text-primary-600 animate-pulse' : 'text-primary-600'
      )}
    />
  );
};

export const ChatState = (props) => {
  const { progress, status, children, className, inProgress } = props;

  return (
    <div className={classNames('flex flex-col gap-2 transition-all py-2', className)}>
      <div className={'flex justify-between items-center'}>
        {children || (
          <div className={'flex items-center gap-2 min-h-7'}>
            <CopilotIcon loading={progress < 100} />
            <div className='flex flex-row items-center gap-2'>
              <AnimatedTyping
                key={status}
                text={`${status}...`}
                className={'text-sm text-dark-800'}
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
    </div>
  );
};
