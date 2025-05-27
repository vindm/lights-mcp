import { useQuery, useQueryClient } from '@tanstack/react-query';
import { IChat } from '#/packages/ai-copilot/types';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export const useAdChats = (adId: string | undefined) => {
  const queryClient = useQueryClient();

  const query = useQuery<IChat[]>({
    queryKey: ['ad-chats', adId],
    queryFn: () => backendHttpClient.get(`/adgen/copilot/chats/ad/${adId}`),
    enabled: Boolean(adId),
    select: (chats) =>
      chats.map((chat) => ({
        ...chat,
        createdAt: chat.created_at,
        updatedAt: chat.updated_at
      }))
  });

  const addChatOptimistically = (chat: IChat) => {
    queryClient.setQueryData(['ad-chats', adId], (old: IChat[] = []) => {
      return [chat, ...old];
    });
  };

  const isChatInList = (chatId: string) => {
    return queryClient
      .getQueryData<IChat[]>(['ad-chats', adId])
      ?.some((chat) => chat.id === chatId);
  };

  const updateChatTitle = (chatId: string, title: string) => {
    queryClient.setQueryData(['ad-chats', adId], (old: IChat[] = []) => {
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
