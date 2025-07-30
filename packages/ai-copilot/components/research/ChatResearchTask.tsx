import { ChevronDownIcon } from '@heroicons/react/16/solid';
import React, { memo } from 'react';
import { IChatExecutableTaskStatus } from '#/packages/ai-copilot/types';
import { Spinner, classNames } from '#/packages/ui';
import { AnimatedTyping } from '#/packages/ui/src/components/AnimatedTyping';

export const Task = (props) => {
  const { item, inProgress, expanded, expandable, onClick } = props;

  const status = item.status;

  return (
    <div
      className={classNames(
        'flex shrink-0 items-stretch ps-[calc(calc(var(--tree-item-level)_-_1)_*_calc(var(--spacing)_*_3))]',
        expandable ? 'cursor-pointer' : ''
      )}
      onClick={onClick}
    >
      <div className='shrink-0 w-5 mr-2 relative flex items-start justify-center'>
        <div
          className={classNames(
            'absolute z-0 left-1/2 -translate-x-1/2 top-0 w-px h-full bg-gray-100'
          )}
        />
        <div
          className={classNames(
            'flex items-center justify-center relative z-1  transition-all',
            'rounded-full',
            'p-0.5 mt-5'
          )}
        >
          {status === IChatExecutableTaskStatus.PROGRESS ||
          (status === IChatExecutableTaskStatus.PENDING && inProgress) ? (
            <Spinner
              size={'md'}
              className={'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'}
            />
          ) : null}
          <Circle className={'size-[8px]'} status={status} />
        </div>
      </div>

      <div
        className={classNames(
          'flex gap-2 items-center',
          item.status === IChatExecutableTaskStatus.PENDING && !inProgress
            ? 'opacity-50'
            : 'opacity-100',
          'py-1 pt-4 leading-5 transition-all text-sm text-dark-950'
        )}
      >
        <p className={classNames('text-sm', expanded ? '' : 'whitespace-nowrap overflow-ellipsis')}>
          {item.title}
        </p>

        {expandable ? (
          <ChevronDownIcon
            className={classNames(
              'w-4 h-4 text-gray-500 transition-all',
              expanded ? 'rotate-180' : ''
            )}
          />
        ) : null}
      </div>
    </div>
  );
};

export const Text = memo((props) => {
  return props.inProgress ? (
    <AnimatedTyping delay={1000} text={props.children} className={props.className} />
  ) : (
    <p children={props.children} className={props.className} />
  );
});

export const SubTask = (props) => {
  const { child, inProgress, expanded } = props;

  const status = child.status;

  return (
    <div className='flex shrink-0 items-stretch ps-[calc(calc(var(--tree-item-level)_-_1)_*_calc(var(--spacing)_*_3))]  max-w-full'>
      <div className='shrink-0 w-5 mr-2  relative flex items-start justify-center '>
        <div
          className={classNames(
            'absolute z-0 left-1/2 -translate-x-1/2 top-0 w-px h-full bg-gray-100'
          )}
        />
        <div
          className={classNames(
            'flex items-center justify-center relative z-1  transition-all',
            'rounded-full',
            'm-0.5 mt-[9px]'
          )}
        >
          {/*{status === IChatExecutableTaskStatus.PROGRESS ? (*/}
          {/*  <Spinner*/}
          {/*    size={'sm'}*/}
          {/*    className={'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'}*/}
          {/*  />*/}
          {/*) : null}*/}
          {!expanded ? (
            <Circle className={'size-[6px] bg-transparent'} status={status} />
          ) : (
            <Circle
              className={classNames(
                'size-[6px]',
                status === IChatExecutableTaskStatus.PROGRESS ? 'animate-pulse' : ''
              )}
              status={status}
            />
          )}
        </div>
      </div>
      <div className={'flex gap-0.5 flex-1 overflow-hidden text-xs py-1'}>
        <Text
          inProgress={inProgress}
          className={classNames(
            'font-normal text-dark-800',
            expanded ? '' : 'whitespace-nowrap overflow-hidden text-ellipsis'
          )}
        >
          {child.description}
        </Text>
      </div>
    </div>
  );
};

const Circle = (props) => {
  const { status, className } = props;

  return (
    <div
      className={classNames(
        'rounded-full transition-all',
        status === IChatExecutableTaskStatus.COMPLETED
          ? 'bg-accent-1'
          : status === IChatExecutableTaskStatus.PROGRESS
            ? 'bg-gray-300'
            : status === IChatExecutableTaskStatus.FAILED
              ? 'bg-red-600/70'
              : 'bg-gray-300',
        className
      )}
    />
  );
};
