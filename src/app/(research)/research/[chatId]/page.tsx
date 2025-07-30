import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import Content from '../content';

export default async function Page(props) {
  const queryClient = getQueryClient();

  const params = await props.params;
  const chatId = params.chatId;

  await queryClient.prefetchQuery({
    queryKey: ['chat', chatId],
    queryFn: async ({ queryKey }) => {
      const { public_key, ...chat } = await serverFetch(`/adgen/copilot/chats/${queryKey[1]}`);

      return {
        ...chat,
        publicKey: public_key,
        messages: chat.messages?.map(
          ({
            is_bad_response,
            related_topics,
            research_started_time,
            research_completed_time,
            ...message
          }) =>
            ({
              ...message,
              relatedTopics: related_topics,
              researchStartedTime: research_started_time,
              researchCompletedTime: research_completed_time,
              isBadResponse: is_bad_response
            }) || []
        )
      };
    }
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Content chatId={chatId} />
    </HydrationBoundary>
  );
}
