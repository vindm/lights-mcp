import { useQuery } from '@tanstack/react-query';
import backendHttpClient from '#/src/api/backendHttpClient';
import { IChat } from '#/src/components/ChatWithData/types';

export const useReportChats = (reportId: string | undefined) => {
  return useQuery<IChat[]>({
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
};
