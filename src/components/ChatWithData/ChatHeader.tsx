'use client';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { AdjustmentsHorizontalIcon, PencilSquareIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import React, { useState } from 'react';
import { Button, Select, Spinner, classNames } from '#/packages/ui';
import { useChatsGroupedByDate } from '#/src/components/ChatWithData/hooks/useChatsGroupedByDate';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
import { useReportChats } from '#/src/components/ChatWithData/hooks/useReportChats';
import { PromptTemplatesModal } from '#/src/components/ChatWithData/PromptTemplatesModal';

interface ChatListProps {
  reportId: string;
  selectedChatId: string | null;
  onChatSelect: (chatId: string) => void;
  onNewChat?: () => void;
  className?: string;
}

export const ChatHeader: React.FC<ChatListProps> = ({
  reportId,
  selectedChatId,
  onChatSelect,
  onNewChat,
  className
}) => {
  const isAdmin = useFlag('superads.is-admin');
  const { templates } = useChatWithDataContext();
  const [showPromptTemplates, setShowPromptTemplates] = useState(false);

  const { data: chats = [], isLoading } = useReportChats(reportId);
  const options = useChatsGroupedByDate(chats);

  return (
    <div className={classNames('flex flex-row gap-4 justify-between', className)}>
      <PromptTemplatesModal
        show={showPromptTemplates}
        onClose={() => setShowPromptTemplates(false)}
      />
      <Select
        size={'md'}
        weight={'ghost'}
        color={'neutral'}
        dropdownMenuClassName={'min-w-[250px] max-w-[350px] truncate'}
        placeholder={isLoading ? 'Loading history...' : 'Untitled chat'}
        buttonProps={{ noBorder: true, className: 'pl-2 pr-1 truncate' }}
        withSearch={chats.length > 5}
        searchPlaceholder={'Search chat...'}
        emptyList={'Empty chats history'}
        useButtonWidth
        withChevron={false}
        options={options}
        value={selectedChatId || undefined}
        onChange={(value) => onChatSelect(value as string)}
        label={(selectedProperties, { open }) => {
          return (
            <div
              className={classNames(
                'flex w-full items-center gap-2 truncate',
                open
                  ? 'text-gray-800'
                  : isLoading || !selectedProperties[0]
                    ? 'text-placeholder'
                    : 'text-gray-800',
                isLoading ? 'font-medium' : 'font-bold'
              )}
            >
              <span className={'truncate tracking-wide'}>
                {isLoading
                  ? 'Loading chat history...'
                  : selectedProperties[0]?.label || 'Untitled chat'}
              </span>
              {isLoading ? (
                <Spinner size={'sm'} className={'mr-2 shrink-0'} />
              ) : (
                <ChevronDownIcon
                  className={classNames(
                    'w-4 h-4 text-gray-500 transition-all shrink-0',
                    open && 'text-black rotate-180'
                  )}
                />
              )}
            </div>
          );
        }}
      />
      <div className={'flex items-center gap-2'}>
        {isAdmin ? (
          <div className={classNames('relative', onNewChat ? '' : 'pr-1')}>
            <Button
              icon={AdjustmentsHorizontalIcon}
              color={'primary'}
              weight={'outline'}
              noBorder
              size='sm'
              tip={'Edit prompts - Admin only'}
              onClick={() => setShowPromptTemplates(true)}
            />
            {templates && (
              <span className='absolute top-0 right-0 h-2 w-2 bg-yellow-500 rounded-full ring ring-neutral-1'></span>
            )}
          </div>
        ) : null}
        {onNewChat ? (
          <Button
            color={'primary'}
            weight={'outline'}
            onClick={onNewChat}
            icon={PencilSquareIcon}
            tip={'Create new chat'}
            size='sm'
          >
            New chat
          </Button>
        ) : null}
      </div>
    </div>
  );
};
