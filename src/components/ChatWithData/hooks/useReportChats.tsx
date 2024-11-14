import { useQuery } from '@tanstack/react-query';
import backendHttpClient from '#/src/api/backendHttpClient';

export const useReportChats = (reportId: string) => {
  return useQuery({
    queryKey: ['report-chats', reportId],
    queryFn: () => backendHttpClient.get(`/adgen/chat-with-data/chats/report/${reportId}`),
    enabled: Boolean(reportId)
  });
};
