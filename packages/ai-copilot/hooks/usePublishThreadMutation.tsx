import { useMutation, useQueryClient } from '@tanstack/react-query';
import { IChat } from '#/packages/ai-copilot/types';
import httpClient from '#/src/libs/api/backendHttpClient';

export function usePublishThreadMutation(chatId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => {
      return httpClient.post(`/adgen/copilot/chats/${chatId}/publish`, {});
    },
    onSuccess: (v) => {
      queryClient.setQueryData<IChat>(
        ['chat', chatId],
        (prev) => ({ ...prev, publicKey: v.public_key }) as IChat
      );
    }
  });
}

export function useUnpublishThreadMutation(chatId: string | undefined) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => {
      return httpClient.post(`/adgen/copilot/chats/${chatId}/unpublish`, {});
    },
    onSuccess: (v) => {
      queryClient.setQueryData<IChat>(
        ['chat', chatId],
        (prev) => ({ ...prev, publicKey: v.public_key }) as IChat
      );
    }
  });
}
