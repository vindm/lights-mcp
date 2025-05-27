import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useRef } from 'react';
import { toast } from 'react-toastify';
import { IChat } from '#/packages/ai-copilot/types';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export const useReportChats = (reportId: string | undefined) => {
  const queryClient = useQueryClient();

  const query = useQuery<IChat[]>({
    queryKey: ['report-chats', reportId],
    queryFn: () => backendHttpClient.get(`/adgen/copilot/chats/report/${reportId}`),
    enabled: Boolean(reportId),
    select: (chats) =>
      chats.map((chat) => ({
        ...chat,
        createdAt: chat.created_at,
        updatedAt: chat.updated_at
      }))
  });

  const addChatOptimistically = (chat: IChat) => {
    queryClient.setQueryData(['report-chats', reportId], (old: IChat[] = []) => {
      return [chat, ...old];
    });
  };

  const isChatInList = (chatId: string) => {
    return queryClient
      .getQueryData<IChat[]>(['report-chats', reportId])
      ?.some((chat) => chat.id === chatId);
  };

  const updateChatTitle = (chatId: string, title: string) => {
    queryClient.setQueryData(['report-chats', reportId], (old: IChat[] = []) => {
      return old.map((chat) => (chat.id === chatId ? { ...chat, title } : chat));
    });
  };

  return {
    ...query,
    addChatOptimistically,
    isChatInList,
    updateChatTitle
  };
};
