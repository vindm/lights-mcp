'use client';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { PencilSquareIcon } from '@heroicons/react/24/outline';
import React, { useContext, useMemo } from 'react';
import { useAdChats } from '#/packages/ai-copilot/hooks/useAdChats';
import { useChatsGroupedByDate } from '#/packages/ai-copilot/hooks/useChatsGroupedByDate';
import { useCopilotType } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { useReportChats } from '#/packages/ai-copilot/hooks/useReportChats';
import { Button, Select, classNames } from '#/packages/ui';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';

interface ChatListProps {
  reportId?: string;
  adId?: string;
  selectedChatId: string | null;
  onChatSelect: (chatId: string) => void;
  onNewChat?: () => void;
  className?: string;
}

export const ChatHeader: React.FC<ChatListProps> = ({
  reportId,
  adId,
  selectedChatId,
  onChatSelect,
  onNewChat,
  className
}) => {
  const { isAdCopilot, isReportCopilot } = useCopilotType();
  const { data: reportChats = [], isLoading: isReportChatsLoading } = useReportChats(
    isReportCopilot ? reportId : undefined
  );
  const { data: adChats = [], isLoading: isAdChatsLoading } = useAdChats(
    isAdCopilot ? adId : undefined
  );
  const chats = useMemo(() => {
    if (isReportCopilot) {
      return reportChats;
    } else if (isAdCopilot) {
      return adChats;
    }
  }, [isReportCopilot, reportChats, isAdCopilot, adChats]);
  const isLoading = isReportChatsLoading || isAdChatsLoading;

  const options = useChatsGroupedByDate(chats);
  const { rightSidebarWidth } = useContext(LayoutContext);

  return (
    <div className={classNames('flex flex-row gap-4 justify-between', className)}>
      <Select
        size={'sm'}
        weight={'ghost'}
        color={'white'}
        dropdownMenuClassName={`min-w-[360px] truncate`}
        dropdownMenuStyle={{
          maxWidth: rightSidebarWidth ? `${parseInt(rightSidebarWidth - 40)}px` : 'auto'
        }}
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
                (isLoading || !selectedProperties[0]) && !open ? 'text-placeholder' : ''
              )}
            >
              <span className={'truncate tracking-wide'}>
                {isLoading
                  ? 'Loading chat history...'
                  : selectedProperties[0]?.label || 'Untitled chat'}
              </span>
              {isLoading ? null : (
                <ChevronDownIcon
                  className={classNames(
                    'w-4 h-4 text-gray-500 transition-all shrink-0',
                    open && 'text-white rotate-180'
                  )}
                />
              )}
            </div>
          );
        }}
      />
      {onNewChat ? (
        <Button
          size='sm'
          color={'neutral'}
          weight={'ghost'}
          noBorder
          onClick={onNewChat}
          icon={PencilSquareIcon}
          tip={'Create new chat'}
        >
          New chat
        </Button>
      ) : null}
    </div>
  );
};
