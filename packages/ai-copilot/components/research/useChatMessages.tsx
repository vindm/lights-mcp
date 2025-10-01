import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';
import { getChatHistoryQueryKey, useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import { IChat, IChatMessage } from '#/packages/ai-copilot/types';

export const useChatMessages = (props) => {
  const { chatId, enabled, shared } = props;

  const { data: selectedChat, isLoading } = useChatHistory(chatId, {
    shared,
    enabled: Boolean(chatId) && enabled
  });

  const queryClient = useQueryClient();
  const messages = useMemo<IChatMessage[]>(() => selectedChat?.messages || [], [selectedChat]);
  const setMessages = useCallback(
    (setter: IChatMessage[] | ((prev: IChatMessage[]) => IChatMessage[])) =>
      queryClient.setQueryData<IChat>(
        getChatHistoryQueryKey(chatId, shared),
        (prev) =>
          ({
            ...prev,
            messages:
              typeof setter === 'function'
                ? setter(prev?.messages || ([] as IChatMessage[]))
                : setter
          }) as IChat
      ),
    [chatId]
  );

  return {
    messages,
    setMessages,
    isLoading
  };
};
