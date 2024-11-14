import { ArrowUturnLeftIcon, HandThumbDownIcon } from '@heroicons/react/24/outline';
import { SparklesIcon } from '@heroicons/react/24/solid';
import React from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { Button, Checkbox, Spinner, classNames } from '#/packages/ui';
import { mdComponents } from '#/src/components/ChatWithData/MessageMarkdown';
import { IChatAction, IChatMessage, IChatMessageRole } from '#/src/components/ChatWithData/types';
import { getLabel } from '#/src/components/ChatWithData/utils';

interface MessageProps {
  message: IChatMessage;
  loading?: boolean;
  isLast: boolean;
  selectedActions?: number[];
  onActionClick?: () => void;
  onActionChange?: (actionIdx: number) => void;
  onRevert?: () => void;
  onBadResponseClick?: (message: IChatMessage, isBadResponse: boolean) => void;
  chatStatus?: string | null;
}

export const ChatMessage: React.FC<MessageProps> = ({
  loading,
  message,
  isLast,
  selectedActions,
  onActionClick,
  onActionChange,
  onRevert,
  onBadResponseClick,
  chatStatus
}) => {
  const hasActions = Boolean(message.actions?.length);
  const hasAppliedActions = Boolean(message.hasAppliedActions);
  const isShowingActions = isLast && !hasAppliedActions && hasActions;

  return (
    <div className='flex flex-col gap-2 group'>
      <div
        className={classNames('w-full flex flex-row justify-start items-start', {
          'flex-row-reverse': message?.role === IChatMessageRole.USER
        })}
      >
        <div className='flex flex-col items-center gap-4'>
          {message?.role === IChatMessageRole.ASSISTANT ? (
            <SparklesIcon
              className={classNames(
                'size-6 shrink-0',
                loading ? 'text-primary-3' : 'text-primary-2'
              )}
            />
          ) : null}

          {message.role === IChatMessageRole.ASSISTANT && !loading && (
            <Button
              size='sm'
              onClick={() => onBadResponseClick?.(message, true)}
              icon={HandThumbDownIcon}
              noBorder
              weight='inline'
              className='text-primary-3 hover:text-primary-5 w-fit opacity-0 group-hover:opacity-100 transition-all'
              aria-label='Report bad response'
            />
          )}
        </div>
        <div
          className={classNames(
            'border px-2 w-fit max-w-full break-words text-sm text-black',
            {
              'border-none bg-black/5 px-5 py-2.5 max-w-[80%] rounded-3xl rounded-br-none':
                message.role === IChatMessageRole.USER,
              'border-none bg-none w-full overflow-hidden':
                message.role === IChatMessageRole.ASSISTANT,
              'mb-2': loading || message.hasAppliedActions
            },
            'leading-[22px] space-y-2 min-h-6 flex flex-col justify-center'
          )}
        >
          {loading ? (
            <div className='flex flex-row items-center gap-2'>
              {/*<Spinner size={'lg'} />*/}
              <span className='text-sm animate-pulse'>{chatStatus || 'Thinking'}...</span>
            </div>
          ) : (
            <>
              <ReactMarkdown remarkPlugins={[gfm]} components={mdComponents}>
                {!hasActions
                  ? message.content
                  : isShowingActions
                    ? 'Suggested changes:'
                    : hasAppliedActions
                      ? message.content
                      : 'Changes not applied'}
              </ReactMarkdown>

              {message.hasAppliedActions && !message.hasAppliedInPast && onRevert && (
                <Button
                  size='sm'
                  color='neutral'
                  weight={'ghost'}
                  noBorder
                  onClick={onRevert}
                  icon={ArrowUturnLeftIcon}
                  className='text-black/80 w-fit'
                >
                  Undo
                </Button>
              )}

              {isShowingActions ? (
                <div className=''>
                  {message.actions!.map((action, actionIdx) => (
                    <div
                      key={actionIdx}
                      className='flex items-center mb-2 text-sm bg-gray-100 p-2 rounded'
                    >
                      <Checkbox
                        size={'sm'}
                        id={`action-${actionIdx}`}
                        isSelected={selectedActions?.includes(actionIdx)}
                        onChange={() => onActionChange?.(actionIdx)}
                        className='mr-2'
                      />
                      <label htmlFor={`action-${actionIdx}`}>{getLabel(action)}</label>
                    </div>
                  ))}
                  <Button
                    color='primary'
                    onClick={onActionClick}
                    isDisabled={selectedActions?.length === 0}
                    className='mt-2'
                  >
                    Apply changes
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
