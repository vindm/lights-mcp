import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';
import { getChatHistoryQueryKey, useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import { IChat, IChatState } from '#/packages/ai-copilot/types';

export const useChatState = (props) => {
  const { chatId, enabled, shared } = props;

  const { data: selectedChat, isLoading } = useChatHistory(chatId, {
    shared,
    enabled: Boolean(chatId) && enabled
  });

  const queryClient = useQueryClient();
  const chatState = useMemo<IChatState>(
    () => selectedChat?.state || ({} as IChatState),
    [selectedChat]
  );
  const setChatState = useCallback(
    (setter: IChatState | ((prev: IChatState) => IChatState)) =>
      queryClient.setQueryData<IChat>(
        getChatHistoryQueryKey(chatId, shared),
        (prev) =>
          ({
            ...prev,
            state: typeof setter === 'function' ? setter(prev?.state || ({} as IChatState)) : setter
          }) as IChat
      ),
    [chatId]
  );

  return {
    chatState,
    setChatState,
    isLoading
  };
};
