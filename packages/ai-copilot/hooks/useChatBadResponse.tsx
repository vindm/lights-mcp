import { useMutation } from '@tanstack/react-query';
import { Dispatch, SetStateAction } from 'react';
import { IChatMessage } from '#/packages/ai-copilot/types';
import { useAnalytics } from '#/packages/analytics';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export const useChatBadResponse = (props: {
  chatId: string;
  messages: IChatMessage[];
  setMessages: Dispatch<SetStateAction<IChatMessage[]>>;
}) => {
  const { chatId, setMessages } = props;

  const analytics = useAnalytics();

  const handleReportBadResponse = (message: IChatMessage, isBadResponse = true) => {
    analytics.track('ai-copilot.chat.response.reported', { mark: isBadResponse ? 'bad' : 'good' });

    setMessages((prevMessages) =>
      prevMessages.map((msg) => (msg.id === message.id ? { ...msg, isBadResponse } : msg))
    );
    sendBadResponseReport({ messageId: message.id, isBadResponse });
  };

  const { mutate: sendBadResponseReport } = useMutation({
    mutationFn: ({ messageId, isBadResponse }: { messageId: string; isBadResponse: boolean }) => {
      return backendHttpClient.post(`/adgen/copilot/chats/${chatId}/messages/${messageId}`, {
        is_bad_response: isBadResponse
      });
    },
    onError: (error) => {
      console.error('Error reporting bad response:', error);
    }
  });

  return {
    reportBadResponse: handleReportBadResponse
  };
};
