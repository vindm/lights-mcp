import { DefinedUseQueryResult, keepPreviousData, useQuery } from '@tanstack/react-query';
import { IChat } from '#/packages/ai-copilot/types';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export const useChatHistory = (chatId: string, opts?: DefinedUseQueryResult<IChat, Error>) => {
  const { shared, ...restOpts } = opts || {};

  return useQuery<IChat>({
    queryKey: [shared ? 'public-chat' : 'chat', chatId],
    queryFn: async () => {
      const { public_key = null, ...chat } = await backendHttpClient.get(
        shared ? `/adgen/copilot/chats/public/${chatId}` : `/adgen/copilot/chats/${chatId}`
      );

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
          }) => ({
            ...message,
            relatedTopics: related_topics,
            researchStartedTime: research_started_time,
            researchCompletedTime: research_completed_time,
            hasAppliedActions: has_applied_actions,
            hasAppliedInPast: has_applied_actions,
            isBadResponse: is_bad_response
          })
        )
      };
    },
    placeholderData: keepPreviousData,
    enabled: Boolean(chatId),
    ...restOpts
  });
};
