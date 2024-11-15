import { PlusIcon } from '@heroicons/react/24/outline';
import React from 'react';
import { Button, Select, classNames } from '#/packages/ui';
import { useReportChats } from '#/src/components/ChatWithData/hooks/useReportChats';

interface ChatListProps {
  reportId: string | undefined;
  selectedChatId: string | null;
  onChatSelect: (chatId: string) => void;
  onNewChat: () => void;
}

export const ChatList: React.FC<ChatListProps> = ({
  reportId,
  selectedChatId,
  onChatSelect,
  onNewChat
}) => {
  const { data: chats = [], isLoading } = useReportChats(reportId);
  const options = chats.map((chat) => ({
    value: chat.id,
    label: (
      <div>
        <p>{chat.title || 'Untitled Chat'}</p>
        <p>{new Date(chat.createdAt).toLocaleDateString()}</p>
      </div>
    )
  }));

  return (
    <div className='flex flex-row gap-2 justify-between'>
      <Button onClick={onNewChat} icon={PlusIcon} size='sm'>
        New Chat
      </Button>
      <Select
        options={options}
        value={selectedChatId || undefined}
        onChange={(value) => onChatSelect(value as string)}
        placeholder={isLoading ? 'Loading...' : 'Select a chat'}
        disabled={isLoading}
      />
    </div>
  );
};
