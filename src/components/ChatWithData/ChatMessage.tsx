import {
  ArrowPathIcon,
  ArrowUturnLeftIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  HandThumbDownIcon,
  HandThumbUpIcon,
  Square2StackIcon
} from '@heroicons/react/24/outline';
import { SparklesIcon } from '@heroicons/react/24/solid';
import { CopyIcon } from '@storybook/icons';
import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { Button, Checkbox, Spinner, classNames, useCopyToClipboard } from '#/packages/ui';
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
  onResponseRegenerate?: (message: IChatMessage) => void;
  chatStatus?: string | null;
}

enum EvaluationMark {
  GOOD = 'good',
  BAD = 'bad'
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
  onResponseRegenerate,
  chatStatus
}) => {
  const hasActions = Boolean(message.actions?.length);
  const hasAppliedActions = Boolean(message.hasAppliedActions);
  const isShowingActions = isLast && !hasAppliedActions && hasActions;

  const [evaluation, setEvaluation] = useState<EvaluationMark>(null);

  const {
    copy,
    isCopied,
    tip: copyTip
  } = useCopyToClipboard({
    text: message.content,
    hoverTooltipText: 'Copy',
    copiedTooltipText: 'Copied'
  });

  return (
    <div
      className={classNames(
        'flex flex-col gap-2 group',
        message.role !== IChatMessageRole.ASSISTANT ? 'mb-6' : ''
      )}
    >
      <div
        className={classNames('w-full flex flex-row justify-start items-start', {
          'flex-row-reverse': message?.role === IChatMessageRole.USER
        })}
      >
        {message?.role === IChatMessageRole.ASSISTANT ? (
          <SparklesIcon
            className={classNames('size-6 shrink-0', loading ? 'text-primary-3' : 'text-primary-2')}
          />
        ) : null}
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
            'leading-[22px] space-y-1 min-h-6 flex flex-col justify-center'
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

              {message.role === IChatMessageRole.ASSISTANT ? (
                <div
                  className={
                    'flex items-center justify-between opacity-0 group-hover:opacity-100 transition-all delay-200 group-hover:delay-0 -mx-0.5'
                  }
                >
                  <div className={'flex items-center flex-1 gap-0.5'}>
                    {!loading && (
                      <ChatActionButton
                        id='copy'
                        title='Copy message'
                        icon={isCopied ? CheckCircleIcon : Square2StackIcon}
                        tip={{ content: copyTip?.title || 'Copy message' }}
                        onClick={() => copy()}
                      />
                    )}
                    {!loading && evaluation !== EvaluationMark.BAD && (
                      <ChatActionButton
                        id='report-good'
                        title='Report good response'
                        active={evaluation === EvaluationMark.GOOD}
                        icon={HandThumbUpIcon}
                        tip={{ content: 'Good response' }}
                        onClick={() => {
                          onBadResponseClick?.(message, true);
                          setEvaluation(EvaluationMark.GOOD);
                        }}
                      />
                    )}
                    {!loading && evaluation !== EvaluationMark.GOOD && (
                      <ChatActionButton
                        id='report-bad'
                        title='Report bad response'
                        icon={HandThumbDownIcon}
                        isActive={evaluation === EvaluationMark.BAD}
                        tip={{ content: 'Bad response' }}
                        onClick={() => {
                          onBadResponseClick?.(message, false);
                          setEvaluation(EvaluationMark.BAD);
                        }}
                      />
                    )}
                    {!loading && (
                      <ChatActionButton
                        id='regenerate'
                        title='Try again'
                        icon={ArrowPathIcon}
                        tip={{ content: 'Try again' }}
                        onClick={() => onResponseRegenerate(message)}
                      />
                    )}
                  </div>
                  <div className={'flex items-center'}>
                    {message.hasAppliedActions && !message.hasAppliedInPast && onRevert && (
                      <ChatActionButton
                        id='revert'
                        title='Undo applying changes'
                        icon={ArrowUturnLeftIcon}
                        tip={{ content: 'Undo applying changes' }}
                        onClick={onRevert}
                      >
                        Undo
                      </ChatActionButton>
                    )}
                  </div>
                </div>
              ) : null}

              {isShowingActions ? (
                <div className='mt-2 space-y-2'>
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

const ChatActionButton = ({ id, title, icon, tip, onClick, ...rest }) => {
  return (
    <Button
      key={id}
      size='sm'
      color='neutral'
      weight='ghost'
      noBorder
      icon={icon}
      className='text-black/70 w-fit'
      aria-label={title}
      tip={!tip || typeof tip === 'string' ? { content: title } : tip}
      onClick={onClick}
      {...rest}
    />
  );
};
