import { AdjustmentsHorizontalIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useMemo, useState } from 'react';
import { uuidv7 } from 'uuidv7';
import {
  Badge,
  Button,
  SidebarCloseButton,
  SidebarHeader,
  SidebarHeading,
  classNames
} from '#/packages/ui';
import { ChatEmpty } from '#/src/components/ChatWithData/ChatEmpty';
import { ChatInputForm } from '#/src/components/ChatWithData/ChatInputForm';
import { ChatMessage } from '#/src/components/ChatWithData/ChatMessage';
import { Suggestion } from '#/src/components/ChatWithData/ChatSuggestions';
import { useChatMessages } from '#/src/components/ChatWithData/hooks/useChatMessages';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
import { useScrollToLastReadMessage } from '#/src/components/ChatWithData/hooks/useScrollToLastReadMessage';
import { MessageDisplay } from '#/src/components/ChatWithData/MessageDisplay';
import { PromptTemplatesModal } from '#/src/components/ChatWithData/PromptTemplatesModal';
import { IChatMessageRole } from '#/src/components/ChatWithData/types';
import { ChatList } from './ChatList';
import { useChatHistory } from './hooks/useChatHistory';
import { useReportChats } from './hooks/useReportChats';

interface ChatWithDataWidgetProps {
  onClose: () => void;
  className?: string;
  reportId: string;
}

export const bgClass = 'bg-primary-50';
export const borderClass = 'border-primary-1';

export function ChatWithDataWidget({ onClose }: ChatWithDataWidgetProps) {
  const [chatId, setChatId] = useState<string>(() => uuidv7());
  const [showPromptTemplates, setShowPromptTemplates] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const { templates, model } = useChatWithDataContext();
  const reportId = model?.id;
  const { data: selectedChat, isLoading: isLoadingChat } = useChatHistory(selectedChatId);

  const initialMessages = useMemo(() => selectedChat?.messages || [], [selectedChat]);
  const {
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
    resetChat
  } = useChatMessages({
    chatId: selectedChatId || chatId,
    initialMessages
  });

  const isAdmin = useFlag('superads.is-admin');

  const { lastReadIndex, containerRef, lastReadMessageRef } = useScrollToLastReadMessage({
    messages
  });

  const lastMessage = messages[messages.length - 1];

  const canShowSuggestions = () => {
    const hasHints = lastMessage?.hints?.length;
    const hasActions = (lastMessage?.actions?.length ?? 0) > 0;
    const hasAppliedActions = lastMessage?.hasAppliedActions;
    return hasHints && (!hasActions || hasAppliedActions);
  };

  const handleNewChat = () => {
    const newChatId = uuidv7();
    setSelectedChatId(null);
    setChatId(newChatId);
  };

  return (
    <div
      className={classNames(
        'flex flex-col flex-grow h-full border-l gap-4 w-full',
        bgClass,
        borderClass
      )}
    >
      <PromptTemplatesModal
        show={showPromptTemplates}
        onClose={() => setShowPromptTemplates(false)}
      />
      <SidebarHeader>
        <div className='flex flex-col flex-grow gap-4'>
          <div className='flex flex-row flex-grow justify-between'>
            <div className={'flex items-center gap-2'}>
              <SidebarHeading>AI Copilot</SidebarHeading>
              <Badge
                color={'neutral'}
                type={'rounded'}
                size={'sm'}
                className={'font-semibold shadow-none text-[11px] py-px px-1.5'}
              >
                Beta
              </Badge>
            </div>
            <div className={'flex items-center gap-2'}>
              {isAdmin ? (
                <div className='relative'>
                  <Button
                    icon={AdjustmentsHorizontalIcon}
                    color='neutral'
                    weight={'ghost'}
                    noBorder
                    size='xs'
                    onClick={() => setShowPromptTemplates(true)}
                  />
                  {templates && (
                    <span className='absolute top-0 right-0 h-2 w-2 bg-yellow-500 rounded-full ring ring-neutral-1'></span>
                  )}
                </div>
              ) : null}

              <SidebarCloseButton
                onPress={onClose}
                className={classNames(bgClass, 'text-gray-600')}
              />
            </div>
          </div>
          <ChatList
            reportId={reportId}
            selectedChatId={selectedChatId}
            onChatSelect={setSelectedChatId}
            onNewChat={handleNewChat}
          />
        </div>
      </SidebarHeader>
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
          <div className='flex flex-1 flex-col justify-end gap-6 pt-4 px-3'>
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  data-message-id={message.id}
                  data-message-index={index}
                  className='overflow-hidden'
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 100, height: 'auto' }}
                >
                  <MessageDisplay
                    message={message}
                    isLast={index === messages.length - 1 && isMessageComplete}
                    onActionsApply={applyAction}
                    onActionsRevert={revertAction}
                    onBadResponseClick={reportBadResponse}
                  />
                  {index === lastReadIndex ? (
                    <div ref={lastReadMessageRef} className={'h-0 opacity-0'} />
                  ) : null}
                </motion.div>
              ))}
              {isMessageComplete || lastMessage?.role === 'assistant' ? null : (
                <ChatMessage
                  key={(messages?.length || 0) + 1}
                  loading
                  isLast
                  message={{ role: IChatMessageRole.ASSISTANT }}
                  chatStatus={chatState.status}
                />
              )}
              {messages.length === 0 ? (
                <ChatEmpty
                  key={'empty-state'}
                  onSuggestionSelect={selectSuggestion}
                  suggestions={suggestions}
                />
              ) : null}
              {canShowSuggestions() ? (
                <div className={'flex flex-row flex-wrap justify-center items-center gap-2'}>
                  {lastMessage?.hints?.map((hint: string, i: number) => (
                    <Suggestion
                      key={`${hint}_${i}`}
                      hint={hint}
                      onSelect={selectSuggestion}
                      className={'max-w-[90%]'}
                    />
                  ))}
                </div>
              ) : null}
            </AnimatePresence>
          </div>
        )}
        <ChatInputForm
          message={inputMessage}
          setMessage={setInputMessage}
          onSendMessage={sendMessage}
          isMessageComplete={isMessageComplete}
          className={classNames('sticky bottom-0', bgClass)}
          disabled={isLoadingChat}
        />
      </div>
    </div>
  );
}
