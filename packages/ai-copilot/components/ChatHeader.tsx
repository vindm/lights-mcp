'use client';
import { ChatBubbleLeftRightIcon, PencilSquareIcon, XMarkIcon } from '@heroicons/react/24/outline';
import React, { useContext, useMemo } from 'react';
import { useAdChats } from '#/packages/ai-copilot/hooks/useAdChats';
import { useChatsGroupedByDate } from '#/packages/ai-copilot/hooks/useChatsGroupedByDate';
import { useCopilotType } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { useReportChats } from '#/packages/ai-copilot/hooks/useReportChats';
import { Button, Select, SidebarCloseButton, classNames } from '#/packages/ui';
import { ChatHistoryIcon } from '#/packages/ui/src/icons/ChatHistoryIcon';
import { LayoutContext } from '#/src/components/Page/PageLayout/PageLayout';

interface ChatListProps {
  reportId?: string;
  adId?: string;
  selectedChatId: string | null;
  onChatSelect: (chatId: string) => void;
  onNewChat?: () => void;
  onClose?: () => void;
  className?: string;
}

export const ChatHeader: React.FC<ChatListProps> = ({
  reportId,
  adId,
  selectedChatId,
  onChatSelect,
  onNewChat,
  onClose,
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
    <div className={classNames('flex flex-row gap-2 justify-between', className)}>
      <Select
        size={'sm'}
        weight={'ghost'}
        color={'white'}
        dropdownMenuClassName={`min-w-[360px] truncate`}
        dropdownMenuStyle={{
          maxWidth: rightSidebarWidth ? `${parseInt(rightSidebarWidth - 40)}px` : 'auto'
        }}
        placeholder={isLoading ? 'Loading history...' : 'Untitled chat'}
        buttonProps={{ noBorder: true, className: 'truncate' }}
        withSearch={chats.length > 5}
        searchPlaceholder={'Search chat...'}
        emptyList={'Empty chats history'}
        useButtonWidth
        withChevron={false}
        placement='bottom end'
        tip={'Chat history'}
        options={options}
        value={selectedChatId || undefined}
        onChange={(value) => onChatSelect(value as string)}
        label={(selectedProperties, { open }) => {
          return <ChatHistoryIcon className='w-4 h-4' />;
        }}
      />

      {onNewChat ? (
        <Button
          className='px-2.5 py-1.5'
          size='sm'
          color={'neutral'}
          weight={'ghost'}
          noBorder
          onClick={onNewChat}
          icon={PencilSquareIcon}
          iconProps={{ className: 'w-4 h-4' }}
          tip={'Create new chat'}
        />
      ) : null}

      {onClose ? (
        <Button
          className='px-2.5 py-1.5'
          size='sm'
          color={'neutral'}
          weight={'ghost'}
          onClick={onClose}
          icon={XMarkIcon}
          iconProps={{ className: 'w-4 h-4' }}
          tip={'Close chat'}
        />
      ) : null}
    </div>
  );
};
