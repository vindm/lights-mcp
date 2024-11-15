import { useQuery, useQueryClient } from '@tanstack/react-query';
import backendHttpClient from '#/src/api/backendHttpClient';
import { IChat } from '#/src/components/ChatWithData/types';

export const useReportChats = (reportId: string | undefined) => {
  const queryClient = useQueryClient();

  const query = useQuery<IChat[]>({
    queryKey: ['report-chats', reportId],
    queryFn: () => backendHttpClient.get(`/adgen/chat-with-data/chats/report/${reportId}`),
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
