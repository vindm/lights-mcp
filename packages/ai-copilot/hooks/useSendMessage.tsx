import { useMutation } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import { useCopilotType } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export const useSendMessage = (props) => {
  const {
    chatId,
    isNewChat,
    messages,
    setIsMessageComplete,
    setChatState,
    isDataLoading,
    buildMessagePayload,
    addChatOptimistically = () => undefined,
    isChatInList = () => false,
    onDelayedMessage
  } = props;

  const { copilotApiSlug } = useCopilotType();
  const { subscription } = useSubscription();

  // Reset the chat when the component unmounts
  useEffect(() => {
    return () => {
      if (pendingMessageTimerRef.current) {
        clearTimeout(pendingMessageTimerRef.current);
        pendingMessageTimerRef.current = null;
      }
    };
  }, []);

  const sendMessage = (newMessages: typeof messages) => {
    // If metrics are loading for ad copilot or report data, store the message and wait
    if (isDataLoading) {
      setIsMessageComplete(false);
      pendingMessageRef.current = newMessages;

      // Set timeout when storing pending message
      pendingMessageTimerRef.current = setTimeout(() => {
        toast.error(`Data has been loading for too long, please try again later`);
        setIsMessageComplete(true);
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

  const sendMessageMutation = useMutation({
    onMutate: () => {
      setIsMessageComplete(false);

      // If this is the first message in a new chat, add it to the chat list
      if (isNewChat && !isChatInList(chatId)) {
        addChatOptimistically({
          id: chatId,
          temp: true,
          title: 'Untitled chat',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          messages: []
        });
      }
    },
    mutationFn: (newMessages: typeof messages) => {
      const payload = buildMessagePayload({
        chat_id: chatId,
        subscription: subscription,
        messages: newMessages.map((message) => {
          return { id: message.id, role: message.role, content: message.content };
        })
      });

      return backendHttpClient.post(`/adgen/copilot/${copilotApiSlug}`, payload);
    },
    onError: (error) => {
      toast.error(`Something went wrong. Please try again later`);
      console.error('Error sending message:', error);
      setIsMessageComplete(true);
      pendingMessageRef.current = null; // Clear pending message on error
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
