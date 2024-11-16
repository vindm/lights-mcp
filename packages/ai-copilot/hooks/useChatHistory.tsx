import { useQuery } from '@tanstack/react-query';
import { IChat } from '#/packages/ai-copilot/types';
import backendHttpClient from '#/src/api/backendHttpClient';

export const useChatHistory = (chatId: string, enabled: boolean) => {
  return useQuery<IChat>({
    queryKey: ['chat-history', chatId],
    queryFn: () => backendHttpClient.get(`/adgen/chat-with-data/chats/${chatId}`),
    enabled,
    select: (chat) => {
      chat.messages = chat.messages.map((message) => ({
        ...message,
        hasAppliedActions: message.has_applied_actions,
        hasAppliedInPast: message.has_applied_actions,
        isBadResponse: message.is_bad_response
      }));
      return chat;
    }
  });
};
