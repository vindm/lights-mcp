import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useRef } from 'react';
import { ChatEmpty } from '#/packages/ai-copilot/components/ChatEmpty';
import { ChatInputForm } from '#/packages/ai-copilot/components/ChatInputForm';
import { ChatMessage } from '#/packages/ai-copilot/components/ChatMessage';
import { ISuggestion, Suggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { MessageDisplay } from '#/packages/ai-copilot/components/MessageDisplay';
import { ChatMessagesState } from '#/packages/ai-copilot/hooks/useChatMessages';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useScrollToLastReadMessage } from '#/packages/ai-copilot/hooks/useScrollToLastReadMessage';
import { IChatMessageRole } from '#/packages/ai-copilot/types';
import { Badge, SidebarHeader, SidebarHeading, classNames } from '#/packages/ui';
import { ChatHeader } from './ChatHeader';

export const borderClass = 'border-neutral-100';

export enum AICopilotReportFlows {
  CUSTOM_DIMENSION = 'CUSTOM_DIMENSION'
}

interface ChatWithDataWidgetProps {
  onClose?: () => void;
  className?: string;
}

export function ChatWithDataWidget(
  props: ChatWithDataWidgetProps &
    ChatMessagesState & {
      flow?: { id: AICopilotReportFlows };
      getInitialSuggestions?: () => ISuggestion[];
    }
) {
  const {
    flow,
    messages,
    suggestions,
    chatState,
    inputMessage,
    setInputMessage,
    isMessageComplete,
    applyAction,
    selectSuggestion,
    sendMessage,
    revertAction,
    reportBadResponse,
    chatId,
    startNewChat,
    selectChat,
    isLoadingChat,
    regenerateResponse,
    onClose
  } = props;

  const { model, ad } = useChatWithDataContext();
  const reportId = model?.id;
  const adId = ad?.id;

  const reportIdRef = useRef(reportId);
  useEffect(() => {
    // When a new report is selected, start a new chat
    if (reportId && reportIdRef.current !== reportId) {
      startNewChat();
    }
    reportIdRef.current = reportId;
  }, [reportId, startNewChat]);

  const adIdRef = useRef(adId);
  useEffect(() => {
    // When a new ad is selected, start a new chat
    if (adId && adIdRef.current !== adId && adIdRef.current !== undefined) {
      startNewChat();
    }
    adIdRef.current = adId;
  }, [adId, startNewChat]);

  const { lastReadIndex, listRef, bottomRef, containerRef, lastMessageRef, lastReadMessageRef } =
    useScrollToLastReadMessage({
      chatId: chatId,
      messages,
      isLoadingChat
    });

  const lastMessage = messages[messages.length - 1];

  const canShowSuggestions = () => {
    const hasHints = lastMessage?.hints?.length;
    const hasActions = (lastMessage?.actions?.length ?? 0) > 0;
    const hasAppliedActions = lastMessage?.hasAppliedActions;
    return hasHints && (!hasActions || hasAppliedActions);
  };

  return (
    <div
      className={classNames(
        'flex flex-col flex-grow h-full border-l w-full bg-neutral-10',
        borderClass
      )}
    >
      <div className={'bg-neutral-50'}>
        <SidebarHeader>
          <div className='flex flex-col flex-grow gap-4'>
            <div className='flex flex-row flex-grow justify-between mb-2'>
              <div className={'flex items-center gap-2'}>
                <SidebarHeading data-test-id={'ask-ai-sidebar-heading'}>Ask AI</SidebarHeading>
                <Badge
                  color={'neutral'}
                  type={'rounded'}
                  size={'sm'}
                  className={'font-semibold shadow-none text-[11px] py-px px-1.5'}
                >
                  Beta
                </Badge>
              </div>
              <div className='flex items-center'>
                <ChatHeader
                  reportId={reportId}
                  adId={adId}
                  selectedChatId={chatId}
                  onChatSelect={selectChat}
                  onNewChat={messages.length ? startNewChat : undefined}
                  onClose={onClose}
                />
              </div>
            </div>
          </div>
        </SidebarHeader>
      </div>
      <div
        ref={containerRef}
        className={classNames(
          'flex flex-col flex-1 flex-grow overflow-y-auto border-t',
          borderClass
        )}
        style={{ scrollbarGutter: 'stable' }}
      >
        {isLoadingChat ? (
          <div className='flex flex-1 items-center justify-center'>
            <div className='animate-pulse text-gray-500'>Loading chat...</div>
          </div>
        ) : (
          <div ref={listRef} className='flex flex-1 flex-col justify-end gap-3 relative'>
            {messages.length === 0 ? (
              <ChatEmpty
                key={'empty-state'}
                onSuggestionSelect={selectSuggestion}
                suggestions={suggestions}
              />
            ) : null}

            {messages.length ? (
              <div className='flex flex-col justify-end px-3 pt-6'>
                <AnimatePresence key={chatId}>
                  {messages.map((message, index) => (
                    <motion.div
                      ref={index === messages.length - 1 ? lastMessageRef : null}
                      key={index}
                      data-message-id={message.id}
                      data-message-index={index}
                      className='overflow-hidden pt-2'
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 100 }}
                    >
                      <MessageDisplay
                        message={message}
                        isLast={index === messages.length - 1 && isMessageComplete}
                        onActionsApply={applyAction}
                        onActionsRevert={revertAction}
                        onResponseRegenerate={regenerateResponse}
                        onResponseClick={reportBadResponse}
                        Component={ChatMessage}
                      />
                      {index === lastReadIndex ? (
                        <div ref={lastReadMessageRef} className={'h-0 opacity-0'} />
                      ) : null}
                    </motion.div>
                  ))}

                  {isMessageComplete || lastMessage?.role === 'assistant' ? null : (
                    <motion.div
                      key={messages?.length || 0}
                      className={'overflow-hidden pt-2'}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 100 }}
                    >
                      <ChatMessage
                        key={(messages?.length || 0) + 1}
                        loading
                        isLast
                        message={{ role: IChatMessageRole.ASSISTANT }}
                        chatStatus={chatState.status}
                        chatState={chatState}
                        isMessageComplete={isMessageComplete}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : null}

            <AnimatePresence>
              {canShowSuggestions() ? (
                <div
                  className={'flex flex-row flex-wrap justify-center items-center gap-2 mt-4 mx-3'}
                >
                  <AnimatePresence>
                    {lastMessage?.hints?.map((hint: string, i: number) => (
                      <Suggestion
                        key={`${hint}_${i}`}
                        hint={hint}
                        onSelect={selectSuggestion}
                        className={'max-w-[90%]'}
                        initial={{ translateY: '10%', opacity: 0 }}
                        animate={{
                          translateY: '0%',
                          opacity: 1,
                          transition: {
                            ease: 'easeIn',
                            delay: 0.65 + i * 0.2,
                            duration: 0.35
                          }
                        }}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ) : null}
            </AnimatePresence>
          </div>
        )}
        <div className={classNames('sticky bottom-0 bg-neutral-10')} ref={bottomRef}>
          <ChatInputForm
            message={inputMessage}
            setMessage={setInputMessage}
            onSendMessage={sendMessage}
            isMessageComplete={isMessageComplete}
            disabled={isLoadingChat}
          />
        </div>
      </div>
    </div>
  );
}
