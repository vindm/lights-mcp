import { ChevronDownIcon } from '@heroicons/react/16/solid';
import React, { memo } from 'react';
import { IChatExecutableTaskStatus } from '#/packages/ai-copilot/types';
import { Spinner, classNames } from '#/packages/ui';
import { AnimatedTyping } from '#/packages/ui/src/components/AnimatedTyping';

export const Task = memo((props) => {
  const { item, inProgress, expanded, expandable, onClick } = props;

  const status = item.status;

  return (
    <div
      className={classNames(
        'flex  shrink-0 items-stretch ps-[calc(calc(var(--tree-item-level)_-_1)_*_calc(var(--spacing)_*_3))]',
        expandable ? 'cursor-pointer' : ''
      )}
      onClick={onClick}
    >
      <div
        className={classNames(
          'flex shrink-0 items-center justify-center relative z-1 w-8 h-5 transition-all'
        )}
      >
        {status === IChatExecutableTaskStatus.PROGRESS ||
        (status === IChatExecutableTaskStatus.PENDING && inProgress) ? (
          <Spinner
            size={'sm'}
            className={'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'}
          />
        ) : null}
        <Circle
          className={classNames(
            'size-[6px]',
            status === IChatExecutableTaskStatus.PROGRESS ? 'animate-pulse' : ''
          )}
          status={status}
        />
      </div>

      <div
        className={classNames(
          'flex gap-2 items-center justify-between w-full overflow-hidden',
          item.status === IChatExecutableTaskStatus.PENDING && !inProgress
            ? 'opacity-75'
            : 'opacity-100',
          'leading-5 transition-all text-sm text-black'
        )}
      >
        <p
          inProgress={item.status === IChatExecutableTaskStatus.PROGRESS}
          className={classNames(
            'shrink-1 text-sm overflow-hidden text-ellipsis max-w-fit',
            expanded ? '' : 'whitespace-nowrap overflow-ellipsis'
          )}
        >
          {item.title}
        </p>

        {expandable ? (
          <ChevronDownIcon
            className={classNames(
              'shrink-0 w-4 h-4 text-gray-400 transition-all',
              expanded ? 'rotate-180' : ''
            )}
          />
        ) : null}
      </div>
    </div>
  );
});

export const Text: React.FC<{
  inProgress: boolean;
  className?: string;
  children: any;
}> = memo((props) => {
  return props.inProgress ? (
    <AnimatedTyping text={props.children} className={classNames(props.className)} />
  ) : (
    <p children={props.children} className={classNames(props.className)} />
  );
});

export const SubTask = memo((props) => {
  const { child, inProgress, expanded } = props;

  const status = child.status;

  return (
    <div className='flex shrink-0 items-stretch ps-[calc(calc(var(--tree-item-level)_-_1)_*_calc(var(--spacing)_*_3))] max-w-full'>
      <div className={'flex shrink-0 items-center justify-center w-8 h-4'}>
        <Circle
          status={status}
          className={classNames(
            'size-[4px]',
            !expanded
              ? 'bg-transparent'
              : status === IChatExecutableTaskStatus.PROGRESS
                ? 'animate-pulse'
                : ''
          )}
        />
      </div>
      <div className={'flex flex-1 overflow-hidden'}>
        <Text
          inProgress={inProgress}
          className={classNames(
            'text-xs font-normal',
            expanded ? '' : 'whitespace-nowrap overflow-hidden text-ellipsis',
            status === IChatExecutableTaskStatus.PROGRESS
              ? 'loading-shimmer animate-shimmer'
              : 'text-black'
          )}
        >
          {child.description}
        </Text>
      </div>
    </div>
  );
});

const Circle = memo((props) => {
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
});
