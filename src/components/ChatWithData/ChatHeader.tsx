'use client';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { AdjustmentsHorizontalIcon, PencilSquareIcon, PlusIcon } from '@heroicons/react/24/outline';
import { useFlag } from '@unleash/nextjs';
import { differenceInCalendarDays, format } from 'date-fns';
import React, { useState } from 'react';
import { Button, Select, classNames } from '#/packages/ui';
import { TimeStamp } from '#/packages/ui/src/components/TimeStamp';
import { useChatWithDataContext } from '#/src/components/ChatWithData/hooks/useChatWithDataContext';
import { useReportChats } from '#/src/components/ChatWithData/hooks/useReportChats';
import { PromptTemplatesModal } from '#/src/components/ChatWithData/PromptTemplatesModal';
import { IChat, IChatMessage } from '#/src/components/ChatWithData/types';

interface Chat {
  id: string;
  created_at: string;
  title: string;
}

interface ChatListProps {
  reportId: string;
  selectedChatId: string | null;
  onChatSelect: (chatId: string) => void;
  onNewChat?: () => void;
  className?: string;
}

const groupChatsByDate = (chats: IChat[]) => {
  const now = new Date();
  const groupedByData: Record<string, IChatMessage[]> = chats.map((chat) => {
    let label;

    const dayDiff = differenceInCalendarDays(now, new Date(chat.updatedAt));

    if (dayDiff === 0) {
      label = 'Today';
    } else if (dayDiff === 1) {
      label = 'Yesterday';
    } else if (dayDiff < 8) {
      label = 'Previous 7 Days';
    } else if (dayDiff < 31) {
      label = 'Previous 30 Days';
    } else {
      label = format(new Date(chat.updatedAt), 'MMM');
    }

    return {
      value: chat.id,
      label: (
        <div className={'flex flex-col justify-start items-start'}>
          <p>{chat.title || 'Untitled Chat'}</p>
        </div>
      ),
      group: label
    };
  });

  return groupedByData;
};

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

  const options = groupChatsByDate(chats);

  return (
    <div className={classNames('flex flex-row gap-2 justify-between', className)}>
      <PromptTemplatesModal
        show={showPromptTemplates}
        onClose={() => setShowPromptTemplates(false)}
      />
      <Select
        size={'md'}
        weight={'ghost'}
        color={'neutral'}
        width={'250px'}
        placeholder={isLoading ? 'Loading history...' : 'Untitled chat'}
        buttonProps={{ noBorder: true, className: 'pl-2 pr-1' }}
        withSearch={chats.length > 5}
        searchPlaceholder={'Search chat...'}
        useButtonWidth
        withChevron={false}
        options={options}
        value={selectedChatId || undefined}
        onChange={(value) => onChatSelect(value as string)}
        label={(selectedProperties, { open }) => {
          return isLoading ? (
            'Loading history...'
          ) : (
            <div className={classNames('flex w-full items-center gap-2 truncate')}>
              <span className={'truncate'}>{selectedProperties[0]?.label || 'Untitled chat'}</span>
              <ChevronDownIcon
                className={classNames(
                  'w-4 h-4 text-gray-500 transition-all',
                  open && 'text-black rotate-180'
                )}
              />
            </div>
          );
        }}
      />
      <div className={'flex items-center gap-0.5'}>
        {isAdmin ? (
          <div className='relative'>
            <Button
              icon={AdjustmentsHorizontalIcon}
              color='neutral'
              weight={'ghost'}
              noBorder
              size='lg'
              onClick={() => setShowPromptTemplates(true)}
            />
            {templates && (
              <span className='absolute top-0 right-0 h-2 w-2 bg-yellow-500 rounded-full ring ring-neutral-1'></span>
            )}
          </div>
        ) : null}
        {onNewChat ? (
          <Button
            color={'neutral'}
            noBorder
            weight={'ghost'}
            onClick={onNewChat}
            icon={PencilSquareIcon}
            size='lg'
          />
        ) : null}
      </div>
    </div>
  );
};
