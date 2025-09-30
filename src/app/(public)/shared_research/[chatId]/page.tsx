import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import type { Metadata, ResolvingMetadata } from 'next';
import { notFound } from 'next/navigation';
import {
  getChatHistoryQueryKey,
  getChatHistoryQueryUrl,
  normalizeChat
} from '#/packages/ai-copilot/hooks/useChatHistory';
import { serverFetch } from '#/src/libs/api/serverFetch';
import { getQueryClient } from '#/src/libs/queryClient/getQueryClient';
import Content from './content';

type PageProps = {
  params: Promise<{
    chatId: string;
  }>;
};

export async function generateMetadata(
  props: PageProps,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props?.params;
  const id = params?.chatId;

  const previousTitle = (await parent)?.title?.absolute || '';
  const chat = await serverFetch(getChatHistoryQueryUrl(id, true));

  return {
    title: [chat.title, previousTitle].filter(Boolean).join(' | ')
  };
}

export default async function Page(props: PageProps) {
  const queryClient = getQueryClient();

  const params = await props.params;
  const chatId = params.chatId;

  const thread = await queryClient.fetchQuery({
    queryKey: getChatHistoryQueryKey(chatId, true),
    queryFn: async ({ queryKey }) => {
      const chat = await serverFetch(getChatHistoryQueryUrl(queryKey[1], true));

      return normalizeChat(chat);
    }
  });

  if (!thread?.publicKey) {
    return notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Content chatId={chatId} />
    </HydrationBoundary>
  );
}
