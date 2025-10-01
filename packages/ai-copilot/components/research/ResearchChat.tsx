'use client';

import { ParentSize } from '@visx/responsive';
import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useMemo } from 'react';
import { ChatCanvasSize } from '#/packages/ai-copilot/components/research/ChatCanvasSize';
import { ChatInputForm } from '#/packages/ai-copilot/components/research/ChatInputForm';
import { EmptyChat } from '#/packages/ai-copilot/components/research/EmptyChat';
import { ResearchChatHeader } from '#/packages/ai-copilot/components/research/ResearchChatHeader';
import { ChatMessage } from '#/packages/ai-copilot/components/research/ResearchChatMessage';
import { useScrollOnResponseUpdate } from '#/packages/ai-copilot/components/research/useScrollOnResponseUpdate';
import { ChatMessagesState } from '#/packages/ai-copilot/hooks/useChatMessages';
import { IChatMessageRole } from '#/packages/ai-copilot/types';
import { Spinner, classNames } from '#/packages/ui';
import { groupMessagesByUser } from '../../utils';

interface ResearchChatProps {
  shared?: boolean;
  onClose?: () => void;
  chatTitle?: string;
  className?: string;
}

export const ResearchChat = memo((props: ResearchChatProps & ChatMessagesState) => {
  const {
    shared,
    chatId,
    chatState,
    chatTitle,
    isNewChat,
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

  const messageChunks = useMemo(
    () =>
      groupMessagesByUser(
        messages.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp)).filter(Boolean)
      ),
    [messages]
  );

  const { containerRef, isAtBottom, scrollToEnd } = useScrollOnResponseUpdate({
    message: messageChunks[messageChunks.length - 1]?.messages[1],
    shared
  });

  return (
    <div className={'flex flex-col w-full transition-all flex-1 h-screen'}>
      <ResearchChatHeader
        chatId={chatId}
        shared={shared}
        chatTitle={chatTitle}
        className={classNames(
          'bg-white border-b border-neutral-100',
          'sm:p-4 lg:p-4 p-4 px-8 sm:px-4 lg:px-8'
        )}
      />

      <div className={'flex flex-col flex-1 w-full overflow-hidden'}>
        <ParentSize>
          {(parent) => (
            <ChatCanvasSize value={parent}>
              <div
                ref={containerRef}
                style={{ scrollbarGutter: 'stable' }}
                className={classNames(
                  'flex flex-1 w-full h-full overflow-y-auto',
                  shared ? 'flex-col' : 'flex-col-reverse'
                )}
              >
                {shared ? null : (
                  <ResearchChatInputForm
                    isNewChat={isNewChat}
                    first={messages.length === 0}
                    message={inputMessage}
                    setMessage={setInputMessage}
                    onSendMessage={sendMessage}
                    isMessageComplete={isMessageComplete}
                    disabled={isLoadingChat}
                    scrollToEnd={isAtBottom ? undefined : scrollToEnd}
                  />
                )}

                {!messageChunks?.length && isLoadingChat ? (
                  <div className='flex flex-1 items-center justify-center'>
                    <Spinner size={'lg'} />
                  </div>
                ) : (
                  <div className='flex flex-1 flex-col gap-3 relative w-full max-w-[800px] sm:max-w-[848px] self-center'>
                    {messageChunks.length ? (
                      <AnimatePresence key={chatId} initial={isNewChat}>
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
                                </motion.div>
                              ))}
                            </div>
                          ))}
                        </div>
                      </AnimatePresence>
                    ) : (
                      <EmptyChat selectSuggestion={selectSuggestion} />
                    )}
                  </div>
                )}
              </div>
            </ChatCanvasSize>
          )}
        </ParentSize>
      </div>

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
});

const ResearchChatInputForm = (props) => {
  const {
    first,
    isNewChat,
    inputMessage,
    setMessage,
    onSendMessage,
    isMessageComplete,
    disabled,
    scrollToEnd
  } = props;

  return (
    <div
      className={classNames(
        'flex shrink-0 flex-col items-center justify-center w-full ',
        'sticky bottom-0 z-30'
      )}
    >
      <div
        className={classNames(
          'w-full h-2 shrink-0',
          'bg-gradient-to-t from-white via-white to-transparent from-0% via-10% to-100%'
        )}
      />
      <motion.div
        className={'w-full bg-white p-4 pt-0 px-4 sm:px-10 shrink-0'}
        initial={isNewChat ? { translateY: '10%', opacity: 0 } : false}
        exit={{ translateY: '10%', opacity: 0 }}
        animate={{
          translateY: '0',
          opacity: 1,
          transition: {
            ease: 'easeIn',
            delay: 0.35,
            duration: 0.35
          }
        }}
      >
        <div className={'w-full max-w-3xl m-auto'}>
          <ChatInputForm
            first={first}
            message={inputMessage}
            setMessage={setMessage}
            onSendMessage={onSendMessage}
            isMessageComplete={isMessageComplete}
            disabled={disabled}
            scrollToEnd={scrollToEnd}
          />
        </div>
      </motion.div>
    </div>
  );
};
