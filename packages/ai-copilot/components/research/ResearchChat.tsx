'use client';

import { ParentSize } from '@visx/responsive';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useContext, useMemo } from 'react';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { ChatCanvasSize } from '#/packages/ai-copilot/components/research/ChatCanvasSize';
import { ChatInputForm } from '#/packages/ai-copilot/components/research/ChatInputForm';
import { EmptyChat } from '#/packages/ai-copilot/components/research/EmptyChat';
import { ResearchChatHeader } from '#/packages/ai-copilot/components/research/ResearchChatHeader';
import { ChatMessage } from '#/packages/ai-copilot/components/research/ResearchChatMessage';
import { ChatMessagesState } from '#/packages/ai-copilot/hooks/useChatMessages';
import { useScrollToLastReadMessage } from '#/packages/ai-copilot/hooks/useScrollToLastReadMessage';
import { IChatMessageRole } from '#/packages/ai-copilot/types';
import { Spinner, classNames } from '#/packages/ui';
import { groupMessagesByUser } from '../../utils';

interface ResearchChatProps {
  onClose?: () => void;
  chatTitle?: string;
  className?: string;
}

export function ResearchChat(props: ResearchChatProps & ChatMessagesState) {
  const {
    chatId,
    chatState,
    chatTitle,
    isLoadingChat,
    messages,
    inputMessage,
    setInputMessage,
    isMessageComplete,
    sendMessage,
    selectSuggestion,
    reportBadResponse,
    regenerateResponse
  } = props;

  const { shared } = useContext(ChatWithDataContext);

  const { lastReadIndex, listRef, bottomRef, containerRef, lastMessageRef, lastReadMessageRef } =
    useScrollToLastReadMessage({
      chatId,
      messages,
      isLoadingChat,
      enabled: true
    });

  const messageChunks = useMemo(() => groupMessagesByUser(messages.filter(Boolean)), [messages]);

  return (
    <div className={'flex flex-col w-full transition-all flex-1 h-full'}>
      <ResearchChatHeader
        chatId={chatId}
        chatTitle={chatTitle}
        className={classNames(
          'bg-white border-b border-neutral-100',
          'sm:p-4 lg:p-4 p-4 px-8 sm:px-4 lg:px-8'
        )}
      />

      <ParentSize
        className={'flex flex-col flex-1 overflow-y-auto'}
        style={{ scrollbarGutter: 'stable' }}
      >
        {(parent) => (
          <ChatCanvasSize value={parent}>
            <div ref={containerRef} className={'flex flex-col flex-1 w-full'}>
              {isLoadingChat && !messageChunks?.length ? (
                <div className='flex flex-1 items-center justify-center'>
                  <Spinner size={'lg'} />
                </div>
              ) : (
                <div
                  ref={listRef}
                  className='flex flex-1 flex-col gap-3 relative w-full max-w-[800px] sm:max-w-[848px] self-center'
                >
                  <AnimatePresence key={chatId} initial={false}>
                    {messageChunks.length ? (
                      <div className='flex flex-col px-4 sm:px-10 pt-6'>
                        {messageChunks.map((chunk, chunkIndex) => (
                          <div
                            key={chunk.id}
                            style={
                              chunkIndex === messageChunks.length - 1
                                ? { minHeight: `${parent.height - 160}px` }
                                : {}
                            }
                          >
                            {chunk.messages.map((message, index) => (
                              <motion.div
                                key={message.id}
                                data-message-id={message.id}
                                data-message-index={index}
                                ref={
                                  chunkIndex === messageChunks.length - 1 &&
                                  index === chunk.messages.length - 1
                                    ? lastMessageRef
                                    : null
                                }
                                className={classNames(
                                  'pt-2',
                                  message.role !== IChatMessageRole.ASSISTANT
                                    ? 'mb-6'
                                    : message.isUpdating
                                      ? 'mb-2'
                                      : 'mb-8'
                                )}
                                initial={{ opacity: 0, translateY: '20px' }}
                                animate={{
                                  opacity: 1,
                                  translateY: 0,
                                  transition: { delay: 0.2 }
                                }}
                              >
                                <ChatMessage
                                  chatId={chatId}
                                  shared={shared}
                                  message={message}
                                  chatState={chatState}
                                  isLast={
                                    chunkIndex === messageChunks.length - 1 &&
                                    index === chunk.messages.length - 1
                                  }
                                  selectSuggestion={selectSuggestion}
                                  onResponseRegenerate={regenerateResponse}
                                  onResponseClick={reportBadResponse}
                                />
                                {index === lastReadIndex ? (
                                  <div ref={lastReadMessageRef} className='h-0 opacity-0' />
                                ) : null}
                              </motion.div>
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <EmptyChat selectSuggestion={selectSuggestion} />
                    )}
                  </AnimatePresence>
                </div>
              )}

              {shared ? null : (
                <div
                  className={classNames(
                    'flex shrink-0 flex-col items-center justify-center w-full ',
                    'sticky bottom-0 z-30'
                  )}
                  ref={bottomRef}
                >
                  <div
                    className={classNames(
                      'w-full h-2 shrink-0',
                      'bg-gradient-to-t from-white via-white to-transparent from-0% via-10% to-100%'
                    )}
                  />
                  <div className={'w-full bg-white p-4 pt-0 px-4 sm:px-10 shrink-0'}>
                    <div className={'w-full max-w-3xl m-auto'}>
                      <ChatInputForm
                        first={messages.length === 0}
                        message={inputMessage}
                        setMessage={setInputMessage}
                        onSendMessage={sendMessage}
                        isMessageComplete={isMessageComplete}
                        disabled={isLoadingChat}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ChatCanvasSize>
        )}
      </ParentSize>

      <style global jsx>{`
        .intercom-app,
        .intercom-lightweight-app,
        .intercom-namespace div,
        .intercom-namespace frame {
          display: none !important;
        }
      `}</style>
    </div>
  );
}
