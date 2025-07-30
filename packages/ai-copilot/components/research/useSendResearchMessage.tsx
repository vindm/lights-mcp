import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { Dispatch, SetStateAction, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { Envelope } from '#/packages/ai-copilot/hooks/useChatEventHandlers';
import { useCopilotType } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { IChatMessage, IChatState } from '#/packages/ai-copilot/types';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { config } from '#/src/config';
import { useWorkspaceId } from '#/src/libs/session/workspace/useWorkspace';

export const useSendMessage = (props: {
  chatId: string;
  isNewChat?: boolean;
  isDataLoading?: boolean;
  messages: IChatMessage[];
  setMessages: Dispatch<SetStateAction<IChatMessage[]>>;
  setChatState: Dispatch<React.SetStateAction<IChatState>>;
}) => {
  const {
    chatId,
    isNewChat,
    messages,
    isMessageComplete,
    setChatState,
    isDataLoading,
    buildMessagePayload,
    addChatOptimistically,
    isChatInList,
    onDelayedMessage,
    startResponse,
    streamResponse,
    stopResponse,
    responseMessage
  } = props;

  const { copilotApiSlug } = useCopilotType();
  const { subscription } = useSubscription();
  const workspaceId = useWorkspaceId();

  const fetchAbortController = useRef<AbortController | null>(null);
  const streamReader = useRef<ReadableStreamDefaultReader | null>(null);

  const abortStream = () => {
    if (streamReader.current) {
      streamReader.current.cancel();
      streamReader.current = null;
    }

    if (fetchAbortController.current) {
      fetchAbortController.current.abort();
      fetchAbortController.current = null;
    }
  };

  // Reset the chat when the component unmounts
  useEffect(() => {
    return () => {
      abortStream();

      if (pendingMessageTimerRef.current) {
        clearTimeout(pendingMessageTimerRef.current);
        pendingMessageTimerRef.current = null;
      }
    };
  }, []);

  const sendMessage = (newMessages: typeof messages) => {
    // If metrics are loading for ad copilot or report data, store the message and wait
    if (isDataLoading) {
      startResponse();
      pendingMessageRef.current = newMessages;

      // Set timeout when storing pending message
      pendingMessageTimerRef.current = setTimeout(() => {
        toast.error(`Data has been loading for too long, please try again later`);
        stopResponse();
        pendingMessageRef.current = null;
        pendingMessageTimerRef.current = null;
      }, 90000); // 90 seconds

      return;
    }

    setChatState((prevState) => ({ ...prevState, streamedMessage: undefined }));

    // Otherwise, proceed with the mutation
    sendMessageMutation.mutate(newMessages);
  };

  const pendingMessageRef = useRef<typeof messages | null>(null);
  const pendingMessageTimerRef = useRef<NodeJS.Timeout | null>(null);

  const queryClient = useQueryClient();

  const isHttpStream = copilotApiSlug === 'global' && config.copilotStreamChannel === 'http';

  const sendMessageMutation = useMutation({
    onMutate: (newMessages: typeof messages) => {
      fetchAbortController.current?.abort();

      const responseMessage = startResponse();

      // If this is the first message in a new chat, add it to the chat list
      if (addChatOptimistically && isNewChat && (!isChatInList || !isChatInList(chatId))) {
        addChatOptimistically({
          id: chatId,
          title: '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          messages: [...newMessages, responseMessage]
        });
      }
    },
    mutationFn: async (newMessages: typeof messages) => {
      const payload = buildMessagePayload({
        chat_id: chatId,
        msg_id: responseMessage?.id,
        workspace_id: workspaceId,
        subscription,
        messages: newMessages.map((message) => {
          return { id: message.id, role: message.role, content: message.content };
        })
      });

      fetchAbortController.current = new AbortController();

      const response = await fetch(`/api/adgen/copilot/${copilotApiSlug}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          duplex: 'half',
          channel: isHttpStream ? 'stream' : 'pusher'
        },
        body: JSON.stringify(payload),
        signal: fetchAbortController.current.signal
      });

      if (!response.ok || !response.body) {
        console.error(response);
        throw new Error(`HTTP error: ${response}`);
      }

      if (!isHttpStream) {
        return response;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      streamReader.current = reader;

      while (!isMessageComplete) {
        const { value } = await reader.read();

        if (value) buffer += decoder.decode(value, { stream: true });

        let nlIndex: number;

        while ((nlIndex = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, nlIndex).trim();
          buffer = buffer.slice(nlIndex + 1);

          // HEARTBEAT or empty line
          if (!line || line.startsWith(':')) continue;

          let envelope: Envelope;
          try {
            envelope = JSON.parse(line);
          } catch {
            // ignore malformed line, or log if you want
            // console.warn("Bad NDJSON line:", line);
            continue;
          }

          streamResponse(envelope);
        }
      }
    },
    // onSuccess: () => {
    //   setMessages((prev) =>
    //     prev.map((m) =>
    //       m.id === responseMessageId && m.status !== 'completed'
    //         ? {
    //             ...m,
    //             status: 'completed'
    //           }
    //         : m
    //     )
    //   );
    //
    //   queryClient.invalidateQueries({ queryKey: ['global-chats'] });
    // },
    onError: (error) => {
      toast.error(`Something went wrong. Please try again later`);
      console.error('Error sending message:', error);
      stopResponse();
      pendingMessageRef.current = null; // Clear pending message on error

      if (isHttpStream) {
        return queryClient.invalidateQueries({ queryKey: ['global-chats'] });
      }
    }
  });

  // Effect to handle delayed message sending
  useEffect(() => {
    if (pendingMessageRef.current && !isDataLoading) {
      // Clear timeout since we're now sending the message
      if (pendingMessageTimerRef.current) {
        clearTimeout(pendingMessageTimerRef.current);
        pendingMessageTimerRef.current = null;
      }

      const messages = pendingMessageRef.current;
      pendingMessageRef.current = null;

      setChatState((prevState) => ({ ...prevState, streamedMessage: undefined }));
      sendMessageMutation.mutate(messages);
    }

    if (!isDataLoading) {
      onDelayedMessage?.();
    }
  }, [isDataLoading, sendMessageMutation]);

  return {
    sendMessage
  };
};
