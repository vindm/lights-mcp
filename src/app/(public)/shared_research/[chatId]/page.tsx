import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { notFound } from 'next/navigation';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import Content from './content';

export default async function Page(props) {
  const queryClient = getQueryClient();

  const params = await props.params;
  const chatId = params.chatId;

  const thread = await queryClient.fetchQuery({
    queryKey: ['public-chat', chatId],
    queryFn: async ({ queryKey }) => {
      const { public_key, ...chat } = await serverFetch(
        `/adgen/copilot/chats/public/${queryKey[1]}`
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
    }
  });

  if (!thread?.publicKey) {
    return notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Content chatId={chatId} shared />
    </HydrationBoundary>
  );
}
