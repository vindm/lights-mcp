import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { IChat } from '#/packages/ai-copilot/types';
import { useWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const useGlobalChats = () => {
  const queryClient = useQueryClient();
  const workspaceId = useWorkspaceId();

  const isChatInList = useCallback(
    (chatId: string) => {
      const pagination = queryClient.getQueryData(['global-chats', workspaceId]);

      return pagination?.pages?.some((page) => page.some((chat) => chat.id === chatId));
    },
    [queryClient]
  );

  const addChatOptimistically = useCallback(
    async (chat: IChat) => {
      await queryClient.setQueryData(['chat', chat.id], chat);
      await queryClient.setQueryData(['global-chats', workspaceId], (prev = { pages: [] }) => {
        return {
          ...prev,
          pages: [[chat, ...(prev.pages[0] || [])], ...prev.pages.slice(1)]
        };
      });
    },
    [queryClient]
  );

  const updateChatTitle = useCallback(
    async (chatId: string, title: string) => {
      await queryClient.setQueryData(['chat', chatId], (chat: IChat) => {
        return { ...chat, title };
      });
      await queryClient.setQueryData(['global-chats', workspaceId], (prev) => {
        return {
          ...prev,
          pages: prev.pages.map((page) =>
            page.map((chat) => (chat.id === chatId ? { ...chat, title } : chat))
          )
        };
      });
    },
    [queryClient]
  );

  return {
    addChatOptimistically,
    isChatInList,
    updateChatTitle
  };
};
