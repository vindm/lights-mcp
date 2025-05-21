import { Dispatch, SetStateAction, useEffect, useRef } from 'react';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { IChatAction, IChatMessage, IChatState } from '#/packages/ai-copilot/types';
import pusher from '#/src/libs/pusher/pusher';

export const usePusherChatMessages = (props: {
  chatId?: string;
  setMessages: Dispatch<SetStateAction<IChatMessage[]>>;
  setIsMessageComplete: Dispatch<SetStateAction<boolean>>;
  setSuggestions: Dispatch<SetStateAction<ISuggestion[]>>;
  setChatState: Dispatch<SetStateAction<IChatState>>;
  onChatTitleUpdate: (chatId: string, title: string) => void;
  onActionsApply: (message: IChatMessage, actions: IChatAction[]) => void;
  onActionRequest: (requestId: string, data: any) => void;
}) => {
  const {
    chatId,
    setMessages,
    setIsMessageComplete,
    setSuggestions,
    setChatState,
    onChatTitleUpdate,
    onActionsApply,
    onActionRequest
  } = props;

  // Add ref for message deltas
  const messageDeltasRef = useRef<string[]>([]);

  const handleMessageReceived = (data: any) => {
    // Process messages and collect any that need immediate action application
    const immediateActionMessages: IChatMessage[] = [];

    const processedMessages = data.messages.map((message: any) => {
      const processedMessage = { ...message };

      if (processedMessage.actions) {
        immediateActionMessages.push(processedMessage);
        processedMessage.hasAppliedActions = true;
      }

      return processedMessage;
    });

    // Update messages state
    setMessages((prevMessages) => [...prevMessages, ...processedMessages]);

    // Apply immediate actions after state update
    immediateActionMessages.forEach((message) => {
      onActionsApply(message, message.actions!);
    });
  };

  const handleMessageStream = (data: any) => {
    // Add new delta with sequence number
    messageDeltasRef.current[data.seq] = data.delta;

    // Find the longest contiguous sequence from the start
    let combinedMessage = '';
    for (let i = 0; i < messageDeltasRef.current.length; i++) {
      // If the delta is undefined, we've reached the end of available deltas.
      // There might be a gap in the sequence, so we break.
      if (messageDeltasRef.current[i] === undefined) {
        break;
      }

      // If the delta is an empty string, it means we've already processed this delta.
      if (messageDeltasRef.current[i] === '') {
        continue;
      }

      combinedMessage += messageDeltasRef.current[i];

      // Clear processed deltas as we go
      messageDeltasRef.current[i] = '';
    }

    setChatState((prevState) => ({
      ...prevState,
      streamedMessage: (prevState.streamedMessage ?? '') + combinedMessage
    }));
  };

  const handleComplete = () => {
    messageDeltasRef.current = []; // Clear the deltas
    setIsMessageComplete(true);
    setChatState((prevState) => ({ ...prevState, status: null }));
  };

  const handleSuggestions = (data: any) => {
    setSuggestions(data.hints);
  };

  const handleChatStateUpdated = (data: any) => {
    setChatState((prevState) => ({ ...prevState, ...data.state }));
  };

  const handleMessageUpdate = (data: any) => {
    setMessages((prevMessages) => {
      return prevMessages.map((message) => {
        if (message.id === data.message_id) {
          return { ...message, ...data.message, isUpdating: false, status: null };
        }
        return message;
      });
    });
  };

  const handleChatTitleUpdate = (chatId: string, title: string) => {
    onChatTitleUpdate(chatId, title);
  };

  const handleActionRequest = (data: any) => {
    onActionRequest(data.request_id, data.data);
  };

  useEffect(() => {
    if (!chatId) {
      return;
    }

    const channelName = `chatwdata.${chatId}`;

    const channel = pusher.subscribe(channelName);
    channel.bind('chatwdata_message', handleMessageReceived);
    channel.bind('chatwdata_message_stream', handleMessageStream);
    channel.bind('chatwdata_complete', handleComplete);
    channel.bind('chatwdata_state', handleChatStateUpdated);
    channel.bind('chatwdata_hints', handleSuggestions);
    channel.bind('chatwdata_message_update', handleMessageUpdate);
    channel.bind('chatwdata_action_request', handleActionRequest);
    channel.bind('chatwdata_title_update', (data: any) =>
      handleChatTitleUpdate(chatId, data.title)
    );

    return () => {
      channel.unbind('chatwdata_message', handleMessageReceived);
      channel.unbind('chatwdata_message_stream', handleMessageStream);
      channel.unbind('chatwdata_complete', handleComplete);
      channel.unbind('chatwdata_hints', handleSuggestions);
      channel.unbind('chatwdata_state', handleChatStateUpdated);
      channel.unbind('chatwdata_message_update', handleMessageUpdate);
      channel.unbind('chatwdata_action_request', handleActionRequest);
      channel.unbind('chatwdata_title_update', handleChatTitleUpdate);
      pusher.unsubscribe(channelName);
    };
  }, [chatId]);
};
