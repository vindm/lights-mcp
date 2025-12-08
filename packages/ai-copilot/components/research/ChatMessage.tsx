'use client';

import { ArrowPathIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useRef } from 'react';
import { ChatCanvasSize } from '#/packages/ai-copilot/components/research/ChatCanvasSize';
import {
  ChatActionButton,
  ChatMessageActions
} from '#/packages/ai-copilot/components/research/ChatMessageActions';
import { ChatMessageRelatedTopics } from '#/packages/ai-copilot/components/research/ChatMessageRelatedTopics';
import { ChatMessageResponse } from '#/packages/ai-copilot/components/research/ChatMessageResponse';
import { ChatStateWithResearch } from '#/packages/ai-copilot/components/research/ChatStateWithResearch';
import { Suggestion } from '#/packages/ai-copilot/components/research/Suggestion';
import { IChat, IChatMessage, IChatMessageRole } from '#/packages/ai-copilot/types';
import { classNames, useComponentInitialized, useCopyToClipboard } from '#/packages/ui';

interface MessageProps {
  chatId: IChat['id'];
  message: IChatMessage;
  isLast: boolean;
  onResponseClick?: (message: IChatMessage, isBadResponse: boolean) => void;
  onResponseRegenerate?: (message: IChatMessage) => void;
  selectSuggestion?: (suggestion: any) => void;
  chatState?: any;
  shared?: boolean;
  className?: string;
  children?: any;
}

export const ChatMessage: React.FC<MessageProps> = ({
  chatId,
  message,
  isLast,
  shared,
  onResponseClick,
  onResponseRegenerate,
  selectSuggestion,
  chatState,
  className,
  children
}) => {
  const { width } = useContext(ChatCanvasSize);
  const markdownRef = useRef<HTMLDivElement>(null);
  const loading = message.status === 'pending' || message.status === 'progress';

  const {
    copy,
    isCopied,
    tip: copyTip
  } = useCopyToClipboard({
    text: message.content,
    hoverTooltipText: 'Copy',
    copiedTooltipText: 'Copied'
  });

  const handleCopy = () => {
    if (markdownRef.current) {
      copy(message.content, markdownRef.current.innerHTML);
    } else {
      copy(message.content);
    }
  };

  const inited = useComponentInitialized();

  return (
    <div className={classNames('flex flex-col gap-2 group', isLast ? 'flex-1' : '', className)}>
      {message?.role === IChatMessageRole.ASSISTANT ? (
        <ChatStateWithResearch
          loading={loading}
          stage={chatState.stage}
          status={isLast ? chatState.status : undefined}
          tasks={message.tasks}
          startedAt={message.researchStartedTime}
          completedAt={message.researchCompletedTime}
          hasResponse={message.content?.length > 0}
        />
      ) : null}

      {message.content?.length ? (
        <div
          className={classNames('w-full flex flex-row justify-start items-start', {
            'flex-row-reverse': message?.role === IChatMessageRole.USER
          })}
        >
          <div
            className={classNames(
              'border w-fit max-w-full break-words text-sm text-black',
              {
                'border-none bg-secondary-300 px-5 py-2.5 max-w-[80%] rounded-3xl rounded-br-none':
                  message.role === IChatMessageRole.USER,
                'border-none bg-none w-full': message.role === IChatMessageRole.ASSISTANT,
                'mb-2': loading,
                'mb-8': loading && message.role === IChatMessageRole.ASSISTANT,
                'mb-12': shared
              },
              'leading-[22px] min-h-6 flex flex-col justify-center'
            )}
            data-test-id={`ask-ai-message-${message.role}` + (loading ? '-loading' : '')}
          >
            {children || (
              <>
                {message.role === IChatMessageRole.USER ? (
                  <div className='whitespace-pre-wrap'>{message.content.trim()}</div>
                ) : (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                  >
                    {message.status === 'error' && isLast ? (
                      <div
                        className={
                          'p-4 bg-red-100/50 rounded-3xl flex justify-between items-center w-fit gap-8'
                        }
                      >
                        <div className={'flex items-center gap-3 text-red-600'}>
                          <ExclamationCircleIcon className={'text-red-600 size-6'} />
                          <span>Something went wrong...</span>
                        </div>
                        <ChatActionButton
                          id='regenerate'
                          title='Try again'
                          icon={ArrowPathIcon}
                          tip={{ content: 'Try again' }}
                          onClick={() => onResponseRegenerate?.(message)}
                        >
                          Retry
                        </ChatActionButton>
                      </div>
                    ) : (
                      <ChatMessageResponse
                        inited={inited}
                        ref={markdownRef}
                        message={message}
                        width={width}
                      />
                    )}
                  </motion.div>
                )}

                {message.status !== 'error' &&
                !shared &&
                !loading &&
                message.role === IChatMessageRole.ASSISTANT ? (
                  <motion.div
                    className={classNames('flex items-center justify-between mt-8 mb-4')}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 100, transition: { duration: 0.35, delay: 0.65 } }}
                  >
                    <ChatMessageActions
                      chatId={chatId}
                      message={message}
                      isCopied={isCopied}
                      copyTip={copyTip}
                      handleCopy={handleCopy}
                      onResponseClick={onResponseClick}
                      onResponseRegenerate={onResponseRegenerate}
                    />
                  </motion.div>
                ) : null}

                {!shared && isLast && message?.hints?.length ? (
                  <div
                    className={
                      'flex flex-row flex-wrap justify-center items-center gap-2 mt-8 mx-4'
                    }
                  >
                    <AnimatePresence>
                      {message?.hints.map((hint: string, i: number) => (
                        <Suggestion
                          key={`${hint}_${i}`}
                          hint={hint}
                          onSelect={selectSuggestion}
                          initial={{ translateY: '10%', opacity: 0 }}
                          animate={{
                            translateY: '0%',
                            opacity: 1,
                            transition: {
                              ease: 'easeIn',
                              delay: 1.65 + i * 0.2,
                              duration: 0.35
                            }
                          }}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                ) : null}

                {!shared && isLast && message?.relatedTopics?.length ? (
                  <ChatMessageRelatedTopics
                    initial={loading ? true : false}
                    topics={message?.relatedTopics}
                    onSelect={selectSuggestion}
                  />
                ) : null}
              </>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
};
