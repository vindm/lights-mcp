'use client';
import { useQuery } from '@tanstack/react-query';
import { use } from 'react';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { AdgenChat, FlowState } from '../../AdgenChat';

const getChatData = async (chatId: string) => {
  const response = await fetch(`/api/adgen/chats/${chatId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch chat data');
  }
  return response.json();
};
export default function Page(props: { params: Promise<{ chatId: string }> }) {
  const params = use(props.params);
  const {
    data: chatData,
    isFetching,
    error
  } = useQuery({
    queryKey: ['adgen-chat', params.chatId],
    queryFn: () => getChatData(params.chatId),
    refetchOnMount: 'always',
    staleTime: 0
  });

  if (isFetching) return <div>Loading...</div>;
  if (error) return <div>An error occurred: {error.message}</div>;

  const adDetailsHaveNullValues = chatData.details
    ? Object.values(chatData.details).some((value) => value === null)
    : true;

  const flowState = adDetailsHaveNullValues ? FlowState.Answer : FlowState.Chat;

  return (
    <>
      <PageHeader title={chatData.title} />
      <AdgenChat
        chatId={params.chatId}
        initialMessages={chatData.messages}
        initialAdDetails={chatData.details}
        initialFlowState={flowState}
        activeBrandId={chatData.brand_id}
      />
    </>
  );
}
