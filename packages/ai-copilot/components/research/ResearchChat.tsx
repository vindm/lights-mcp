'use client';

import { BookOpenIcon, PlusCircleIcon } from '@heroicons/react/24/outline';
import { ParentSize } from '@visx/responsive';
import { AnimatePresence, motion } from 'framer-motion';
import React, { memo, useContext, useMemo, useState } from 'react';
import { ChatCanvasSize } from '#/packages/ai-copilot/components/research/ChatCanvasSize';
import { ChatHeader } from '#/packages/ai-copilot/components/research/ChatHeader';
import { ChatInputForm } from '#/packages/ai-copilot/components/research/ChatInputForm';
import { ChatMessage } from '#/packages/ai-copilot/components/research/ChatMessage';
import { RelatedTopicsGroups } from '#/packages/ai-copilot/components/research/RelatedTopics';
import { useScrollOnResponseUpdate } from '#/packages/ai-copilot/components/research/useScrollOnResponseUpdate';
import { ChatMessagesState } from '#/packages/ai-copilot/hooks/useChatMessages';
import { IChatMessageRole } from '#/packages/ai-copilot/types';
import { AnimatedTyping, Button, Spinner, classNames } from '#/packages/ui';
import { ResearchContentItems } from '#/src/app/(dashboard)/(reporting)/research/MenuContentItems';
import { PageMainSizeContext } from '#/src/components/Page/PageLayout/PageMain';
import { groupMessagesByUser } from '../../utils';

interface ResearchChatProps {
  shared?: boolean;
  onClose?: () => void;
  chatTitle?: string;
  className?: string;
  isNewChat?: boolean;
  startNewChat: () => void;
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
    regenerateResponse,
    startNewChat,
    expanded,
    setExpanded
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

  const [parentDone, setParentDone] = useState(false);

  const isEmptyChat = !isLoadingChat && !messageChunks.length;

  const { width } = useContext(PageMainSizeContext);

  const isSmallScreen = width < 800;

  return (
    <motion.div
      key={`layout`}
      className={'flex items-center'}
      initial={{ paddingLeft: 0 }}
      animate={expanded ? { paddingLeft: isSmallScreen ? 0 : 300 } : { paddingLeft: 0 }}
    >
      <motion.div
        key={`layout-sidebar`}
        className={classNames(
          'flex flex-col h-full absolute z-50 left-0 top-0',
          expanded ? 'border-r bg-secondary-50' : null,
          isSmallScreen && expanded ? 'shadow-2xl' : ''
        )}
        initial={{ width: 120, height: 64, opacity: 1 }}
        animate={
          expanded
            ? { width: 300, height: '100%', opacity: 1 }
            : { width: 120, height: 64, opacity: 1 }
        }
      >
        <div className={'flex flex-col h-full  overflow-x-hidden overflow-y-auto scrollbar'}>
          <div className={'flex items-center justify-between p-4 pb-2'}>
            <Button
              size={'md'}
              noBorder
              className={'leading-6 h-8 py-1.5'}
              weight={'ghost'}
              color={'neutral'}
              isActive={expanded}
              icon={BookOpenIcon}
              onClick={() => setExpanded(!expanded)}
            >
              Library
            </Button>
            {isNewChat ? null : (
              <Button
                size={'md'}
                noBorder
                icon={PlusCircleIcon}
                className={classNames(
                  'leading-6 h-8 py-1.5 transition-opacity',
                  expanded ? 'opacity-100' : 'opacity-0'
                )}
                weight={'ghost'}
                color={'neutral'}
                onClick={() => {
                  startNewChat();
                  setExpanded(false);
                }}
              />
            )}
          </div>
          {expanded ? (
            <motion.div
              initial={{ height: 0, opacity: 0, visibility: 'hidden', display: 'none' }}
              animate={{
                height: 'auto',
                opacity: 1,
                visibility: 'visible',
                display: 'block',
                transition: {
                  delayChildren: 0.3,
                  staggerChildren: 0.2
                }
              }}
              exit={{ height: 0, opacity: 0, visibility: 'hidden', transition: { delay: 0 } }}
            >
              <ResearchContentItems
                className={'px-4 py-1.5'}
                selectChat={props.selectChat}
                chatId={chatId}
              />
            </motion.div>
          ) : null}
        </div>
      </motion.div>

      {expanded && isSmallScreen ? (
        <motion.div
          className={'absolute z-40 inset-0 backdrop-blur-sm bg-black/5 cursor-pointer'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setExpanded(false)}
        />
      ) : null}

      <div className={'flex flex-col w-full flex-1 h-screen overflow-hidden'}>
        <ChatHeader
          chatId={chatId}
          shared={shared}
          chatTitle={chatTitle}
          isHistoryShown={expanded}
          showHistory={() => setExpanded(!expanded)}
          startNewChat={startNewChat}
          className={classNames(
            'bg-white border-b border-neutral-100',
            'p-4 py-4 h-16',
            expanded ? '' : 'pl-[100px]'
          )}
        />

        <div className={'flex flex-col flex-1 w-full overflow-hidden'}>
          <ParentSize>
            {(parent) => (
              <ChatCanvasSize value={parent}>
                <div
                  key={chatId}
                  ref={containerRef}
                  style={{ scrollbarGutter: 'stable' }}
                  className={classNames(
                    'flex w-full overflow-y-auto overflow-x-hidden relative',
                    shared ? 'flex-col' : 'flex-col-reverse',
                    'h-full'
                  )}
                >
                  {isEmptyChat ? (
                    <div
                      className={
                        'flex flex-1 flex-col gap-4 pt-8 w-full max-w-[800px] sm:max-w-[848px] self-center'
                      }
                    >
                      <div className={'px-8 sm:px-10 w-full'}>
                        <RelatedTopicsGroups selectSuggestion={selectSuggestion} />
                      </div>
                    </div>
                  ) : null}

                  {shared ? null : (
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
                        className={classNames(
                          'w-full bg-white px-4 sm:px-10 shrink-0',
                          isEmptyChat ? '' : 'pb-4'
                        )}
                        initial={isNewChat ? { scaleY: 0 } : false}
                        exit={{ scaleY: 0 }}
                        animate={{
                          scaleY: 1,
                          transition: {
                            duration: 0.5
                          }
                        }}
                        onAnimationComplete={() => setParentDone(true)}
                      >
                        <div className={'w-full max-w-3xl m-auto'}>
                          <ChatInputForm
                            rows={messageChunks.length ? 2 : 3}
                            isNewChat={isNewChat}
                            animating={!parentDone}
                            first={messages.length === 0}
                            message={inputMessage}
                            setMessage={setInputMessage}
                            onSendMessage={sendMessage}
                            isMessageComplete={isMessageComplete}
                            scrollToEnd={isAtBottom || isNewChat ? undefined : scrollToEnd}
                          />
                        </div>
                      </motion.div>
                    </div>
                  )}

                  {isLoadingChat ? (
                    <div className='flex flex-1 items-center justify-center'>
                      <Spinner size={'lg'} />
                    </div>
                  ) : (
                    <div className='flex flex-1 flex-col gap-3 relative w-full max-w-[800px] sm:max-w-[848px] self-center '>
                      {messageChunks.length ? (
                        <AnimatePresence key={chatId}>
                          <div className='flex flex-1 flex-col px-4 sm:px-10 pt-6'>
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
                                    key={index}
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
                        <motion.div
                          className={
                            'flex flex-1 flex-col self-center items-center justify-end gap-3  pointer-events-none relative z-10 pb-12 px-4 sm:px-10'
                          }
                        >
                          <div className={'flex items-center gap-3'}>
                            <AnimatedTyping
                              Component={'h1'}
                              className={
                                'text-center text-[32px] leading-9 font-medium text-dark-900'
                              }
                              speed={100}
                              delay={600}
                              text={'What would you like to ask your data?'}
                            />
                          </div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              </ChatCanvasSize>
            )}
          </ParentSize>
        </div>
      </div>
    </motion.div>
  );
});
