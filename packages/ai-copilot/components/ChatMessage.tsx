import {
  ArrowPathIcon,
  ArrowUturnLeftIcon,
  CheckCircleIcon,
  HandThumbDownIcon,
  HandThumbUpIcon,
  Square2StackIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import gfm from 'remark-gfm';
import { mdComponents } from '#/packages/ai-copilot/components/MessageMarkdown';
import { IChatMessage, IChatMessageRole } from '#/packages/ai-copilot/types';
import { getLabel } from '#/packages/ai-copilot/utils';
import { Button, Checkbox, classNames, useCopyToClipboard } from '#/packages/ui';
import { AISparkIcon } from '#/packages/ui/src/icons/AISparkIcon';

interface MessageProps {
  message: IChatMessage;
  loading?: boolean;
  isLast: boolean;
  selectedActions?: number[];
  onActionClick?: () => void;
  onActionChange?: (actionIdx: number) => void;
  onRevert?: () => void;
  onResponseClick?: (message: IChatMessage, isBadResponse: boolean) => void;
  onResponseRegenerate?: (message: IChatMessage) => void;
  chatStatus?: string | null;
  chatState?: any;
  className?: string;
  isMessageComplete?: boolean;
}

const useTypingAnimation = (text: string, duration = 500, isMessageComplete: boolean) => {
  const [displayedText, setDisplayedText] = useState('');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!text) {
      setDisplayedText('');
      return;
    }

    // Split text into words
    const words = text.split(/(\s+)/); // Split on whitespace but keep separators
    const displayedWords = displayedText.split(/(\s+)/);
    const remainingWords = words.length - displayedWords.length;
    const intervalTime = duration / remainingWords;

    const animateText = (currentWordCount: number, isInitial = false) => {
      if (currentWordCount >= words.length) return;

      timeoutRef.current = setTimeout(
        () => {
          const wordsToAdd = isMessageComplete
            ? Math.floor(Math.random() * 2) + 2 // 2-3 words if complete
            : 1; // 1 word if not complete
          const newWordCount = Math.min(currentWordCount + wordsToAdd, words.length);
          setDisplayedText(words.slice(0, newWordCount).join(''));
          animateText(newWordCount, false);
        },
        isInitial ? 0 : intervalTime
      );
    };

    animateText(displayedWords.length, displayedWords.length === 0);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [text, duration, isMessageComplete]);

  return displayedText;
};

export const ChatMessage: React.FC<MessageProps> = ({
  loading,
  message,
  isLast,
  selectedActions,
  onActionClick,
  onActionChange,
  onRevert,
  onResponseClick,
  onResponseRegenerate,
  chatStatus,
  chatState,
  className,
  isMessageComplete
}) => {
  const hasActions = Boolean(message.actions?.length);
  const hasAppliedActions = Boolean(message.hasAppliedActions);
  const isShowingActions = isLast && !hasAppliedActions && hasActions;
  const markdownRef = useRef<HTMLDivElement>(null);

  const {
    copy,
    isCopied,
    tip: copyTip
  } = useCopyToClipboard({
    text: message.content,
    hoverTooltipText: 'Copy',
    copiedTooltipText: 'Copied'
  });

  const animatedStreamedMessage = useTypingAnimation(
    chatState?.streamedMessage,
    500,
    isMessageComplete ?? false
  );

  const handleCopy = () => {
    if (markdownRef.current) {
      copy(message.content, markdownRef.current.innerHTML);
    } else {
      copy(message.content);
    }
  };

  return (
    <div
      className={classNames(
        'flex flex-col gap-2 group',
        message.role !== IChatMessageRole.ASSISTANT ? 'mb-6' : loading ? 'mb-2' : '',
        className
      )}
    >
      <div
        className={classNames('w-full flex flex-row justify-start items-start', {
          'flex-row-reverse': message?.role === IChatMessageRole.USER
        })}
      >
        {message?.role === IChatMessageRole.ASSISTANT ? (
          <AISparkIcon
            className={classNames(
              'size-5 shrink-0',
              loading ? 'text-primary-600 animate-pulse' : 'text-dark-400'
            )}
          />
        ) : null}
        <div
          className={classNames(
            'border pl-2.5 w-fit max-w-full break-words text-sm text-black',
            {
              'border-none bg-secondary-300 px-5 py-2.5 max-w-[80%] rounded-3xl rounded-br-none':
                message.role === IChatMessageRole.USER,
              'border-none bg-none w-full overflow-hidden pr-1.5':
                message.role === IChatMessageRole.ASSISTANT,
              'mb-2': loading || message.hasAppliedActions
            },
            'leading-[22px] space-y-1 min-h-6 flex flex-col justify-center'
          )}
          data-test-id={`ask-ai-message-${message.role}` + (loading ? '-loading' : '')}
        >
          {loading ? (
            <>
              {!chatState?.streamedMessage && (
                <div className='flex flex-row items-center gap-2'>
                  <span className='text-sm text-dark-700'>{chatStatus || 'Thinking'}...</span>
                </div>
              )}
              {message.role === IChatMessageRole.ASSISTANT && chatState?.streamedMessage && (
                <ReactMarkdown remarkPlugins={[gfm]} components={mdComponents}>
                  {animatedStreamedMessage}
                </ReactMarkdown>
              )}
            </>
          ) : (
            <>
              {message.role === IChatMessageRole.USER ? (
                <div className='whitespace-pre-wrap'>{message.content.trim()}</div>
              ) : (
                <div ref={markdownRef}>
                  <ReactMarkdown remarkPlugins={[gfm]} components={mdComponents}>
                    {!hasActions
                      ? message.content
                      : isShowingActions
                        ? 'Suggested changes:'
                        : hasAppliedActions
                          ? message.content
                          : 'Changes not applied'}
                  </ReactMarkdown>
                </div>
              )}
              {isShowingActions ? (
                <div className='mt-4 -ml-2'>
                  {message.actions?.map((action, actionIdx) => (
                    <div
                      key={actionIdx}
                      className='flex items-center text-sm bg-black/5 p-2 rounded mt-1'
                    >
                      <Checkbox
                        size={'sm'}
                        color={'primary'}
                        id={`action-${actionIdx}`}
                        isSelected={selectedActions?.includes(actionIdx)}
                        onChange={() => onActionChange?.(actionIdx)}
                        className='mr-2'
                      />
                      <label htmlFor={`action-${actionIdx}`}>{getLabel(action)}</label>
                    </div>
                  ))}
                  <Button
                    className='mt-3'
                    color='primary'
                    onClick={onActionClick}
                    isDisabled={selectedActions?.length === 0}
                  >
                    Apply changes
                  </Button>
                </div>
              ) : null}
              {message.role === IChatMessageRole.ASSISTANT ? (
                <motion.div
                  className={classNames(
                    'flex items-center justify-between -ml-2',
                    isLast
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100 transition-all delay-200 group-hover:delay-0'
                  )}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 100, transition: { duration: 0.35, delay: 0.65 } }}
                >
                  <div className={'flex items-center flex-1 gap-0.5'}>
                    {!loading && (
                      <ChatActionButton
                        id='copy'
                        title='Copy message'
                        icon={isCopied ? CheckCircleIcon : Square2StackIcon}
                        tip={{ content: copyTip?.title || 'Copy message' }}
                        onClick={handleCopy}
                      />
                    )}
                    {!loading && (
                      <ChatActionButton
                        id='report-good'
                        title='Report good response'
                        isActive={message.isBadResponse === false}
                        icon={HandThumbUpIcon}
                        tip={{ content: 'Good response' }}
                        onClick={() => {
                          onResponseClick?.(message, false);
                        }}
                      />
                    )}
                    {!loading && (
                      <ChatActionButton
                        id='report-bad'
                        title='Report bad response'
                        icon={HandThumbDownIcon}
                        isActive={message.isBadResponse === true}
                        tip={{ content: 'Bad response' }}
                        onClick={() => {
                          onResponseClick?.(message, true);
                        }}
                      />
                    )}
                    {!loading && (
                      <ChatActionButton
                        id='regenerate'
                        title='Try again'
                        icon={ArrowPathIcon}
                        tip={{ content: 'Try again' }}
                        onClick={() => onResponseRegenerate?.(message)}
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
                </motion.div>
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
      className='text-dark-600 w-fit'
      aria-label={title}
      tip={!tip || typeof tip === 'string' ? { content: title } : tip}
      onClick={onClick}
      {...rest}
    />
  );
};
