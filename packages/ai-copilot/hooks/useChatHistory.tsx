import { DefinedUseQueryResult, useQuery } from '@tanstack/react-query';
import { IChat } from '#/packages/ai-copilot/types';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export const getChatHistoryQueryKey = (chatId: string, shared?: boolean) => [
  shared ? 'public-chat' : 'chat',
  chatId
];

export const getChatHistoryQueryUrl = (chatId: string, shared?: boolean) =>
  shared ? `/adgen/copilot/chats/public/${chatId}` : `/adgen/copilot/chats/${chatId}`;

export const normalizeChat = (rawChat) => {
  const { public_key = null, ...chat } = rawChat;
  return {
    ...chat,
    publicKey: public_key,
    messages: chat.messages.map(
      ({
        has_applied_actions,
        is_bad_response,
        related_topics,
        research_started_time,
        research_completed_time,
        ...message
      }) => {
        let context = {};

        try {
          context = JSON.parse(message.context || '{}');
        } catch (e) {
          context = {};
        }

        return {
          ...message,
          context,
          relatedTopics: related_topics,
          researchStartedTime: research_started_time,
          researchCompletedTime: research_completed_time,
          hasAppliedActions: has_applied_actions,
          hasAppliedInPast: has_applied_actions,
          isBadResponse: is_bad_response
        };
      }
    )
  };
};

export const useChatHistory = (
  chatId: string,
  opts?: { shared?: boolean } & DefinedUseQueryResult<IChat, Error>
) => {
  const { shared, ...restOpts } = opts || {};

  return useQuery<IChat>({
    queryKey: getChatHistoryQueryKey(chatId, shared),
    queryFn: async () => {
      const chat = await backendHttpClient.get(getChatHistoryQueryUrl(chatId, shared));

      return normalizeChat(chat);
    },
    enabled: Boolean(chatId),
    ...restOpts
  });
};
