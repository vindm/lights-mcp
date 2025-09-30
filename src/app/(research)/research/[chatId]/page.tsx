import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import {
  getChatHistoryQueryKey,
  getChatHistoryQueryUrl,
  normalizeChat
} from '#/packages/ai-copilot/hooks/useChatHistory';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import Content from '../content';

export default async function Page(props) {
  const queryClient = getQueryClient();

  const params = await props.params;
  const chatId = params.chatId;

  await queryClient.prefetchQuery({
    queryKey: getChatHistoryQueryKey(chatId),
    queryFn: async ({ queryKey }) => {
      const chat = await serverFetch(getChatHistoryQueryUrl(queryKey[1]));

      return normalizeChat(chat);
    }
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Content chatId={chatId} />
    </HydrationBoundary>
  );
}
