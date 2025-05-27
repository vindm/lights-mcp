import { useMutation } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { uuidv7 } from 'uuidv7';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { useChatActions } from '#/packages/ai-copilot/hooks/useChatActions';
import { useChatBadResponse } from '#/packages/ai-copilot/hooks/useChatBadResponse';
import { useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import { usePusherChatMessages } from '#/packages/ai-copilot/hooks/usePusherChatMessages';
import { useSendMessage } from '#/packages/ai-copilot/hooks/useSendMessage';
import {
  IChatAction,
  IChatMessage,
  IChatMessageRole,
  IChatState
} from '#/packages/ai-copilot/types';
import { useAnalytics } from '#/packages/analytics';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export interface ChatMessagesState {
  messages: IChatMessage[];
  suggestions: ISuggestion[];
  chatState: IChatState;
  inputMessage: string;
  setInputMessage: (message: string) => void;
  isMessageComplete: boolean;
  applyAction: (message: IChatMessage, actions: IChatAction[]) => void;
  selectSuggestion: (suggestion: string) => void;
  sendMessage: (newMessages: IChatMessage[]) => void;
  revertAction: (message: IChatMessage) => void;
  reportBadResponse: (message: IChatMessage, isBadResponse?: boolean) => void;
  chatId: string;
  startNewChat: () => void;
  selectChat: (chatId: string) => void;
  isLoadingChat: boolean;
  regenerateResponse: (message: IChatMessage) => void;
}

export const useChatMessages = (props): ChatMessagesState => {
  const {
    chatState,
    setChatState,
    isDataLoading,
    buildMessagePayload,
    onDelayedMessage,
    onPendingUpdate,
    getInitialSuggestions = () => [],
    addChatOptimistically = () => undefined,
    isChatInList = () => false,
    updateChatTitle = () => undefined
  } = props;

  const analytics = useAnalytics();

  const [chatId, setChatId] = useState<string>(() => uuidv7());
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [isNewChat, setIsNewChat] = useState(true);

  const [inputMessage, setInputMessage] = useState('');
  const [isMessageComplete, setIsMessageComplete] = useState(true);
  const [suggestions, setSuggestions] = useState<ISuggestion[]>(getInitialSuggestions());

  const { data: selectedChat, isLoading: isLoadingChat } = useChatHistory(chatId, !isNewChat);
  const initialMessages = useMemo(() => selectedChat?.messages || [], [selectedChat]);

  const {
    applyAction: handleActionsApply,
    revertAction: handleActionsRevert,
    canRevert,
    resetActions,
    regenerateChatActions
  } = useChatActions({
    chatId,
    messages,
    setMessages
  });

  const resetChat = useCallback(() => {
    setMessages([]);
    resetActions();
    setInputMessage('');
    setIsMessageComplete(true);
    setChatState({ status: null });
  }, [setMessages, setInputMessage, resetActions, setIsMessageComplete, setChatState]);

  const handleNewChat = useCallback(() => {
    const newChatId = uuidv7();
    setChatId(newChatId);
    setIsNewChat(true);
    resetChat();
    analytics.track('ai-copilot.chat.created');
  }, [setChatId, setIsNewChat, resetChat, analytics]);

  const handleChatSelect = useCallback(
    (chatId: string) => {
      setChatId(chatId);
      setIsNewChat(false);
      analytics.track('ai-copilot.chat.selected');
    },
    [setChatId, setIsNewChat, analytics]
  );

  const { sendMessage } = useSendMessage({
    chatId,
    isNewChat,
    messages,
    isMessageComplete,
    setIsMessageComplete,
    chatState,
    setChatState,
    isDataLoading,
    buildMessagePayload,
    addChatOptimistically,
    isChatInList,
    onDelayedMessage
  });

  const handleSendMessage = useCallback(() => {
    if (!inputMessage.trim()) return;

    analytics.track('ai-copilot.chat.message.sent');

    const newMessages = [
      ...messages,
      { id: uuidv7(), role: IChatMessageRole.USER, content: inputMessage }
    ];
    setMessages(newMessages);
    setInputMessage('');
    sendMessage(newMessages);
  }, [inputMessage, messages, sendMessage, setInputMessage, setMessages, analytics]);

  const handleSuggestionSelect = useCallback(
    (suggestion: string) => {
      const newMessages = [
        ...messages,
        { id: uuidv7(), role: IChatMessageRole.USER, content: suggestion }
      ];

      analytics.track('ai-copilot.chat.hint.selected');

      setMessages(newMessages);
      setInputMessage('');
      sendMessage(newMessages);
    },
    [messages, setMessages, setInputMessage, sendMessage, analytics]
  );

  const { reportBadResponse: handleReportBadResponse } = useChatBadResponse({
    chatId,
    messages,
    setMessages
  });

  const handleRegenerateResponse = useCallback(
    (message: IChatMessage) => {
      const index = messages.indexOf(message);

      analytics.track('ai-copilot.chat.response.regenerated');

      const newMessages = messages.slice(0, index);
      setMessages(newMessages);
      sendMessage(newMessages);

      regenerateChatActions(message);
    },
    [messages, sendMessage, setMessages, regenerateChatActions, analytics]
  );

  const handleActionRequest = (requestId: string, data: any) => {
    if (data.type === 'edit') {
      handleActionsApply(data.message, data.message.actions!);
      setTimeout(() => {
        onPendingUpdate?.(requestId);
      }, 1000);
    }
  };

  usePusherChatMessages({
    chatId,
    setMessages,
    setIsMessageComplete,
    setSuggestions,
    setChatState,
    onActionsApply: handleActionsApply,
    onChatTitleUpdate: updateChatTitle,
    onActionRequest: handleActionRequest
  });

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  useEffect(() => {
    if (selectedChat?.state) {
      setChatState(selectedChat.state);
    }
  }, [selectedChat]);

  // Reset the chat when the component unmounts
  useEffect(() => () => resetChat(), []);

  return {
    messages,
    suggestions,
    chatState,
    inputMessage,
    isMessageComplete,
    setMessages,
    setSuggestions,
    setInputMessage,
    setIsMessageComplete,
    sendChatMessage: sendMessage,
    applyAction: handleActionsApply,
    revertAction: handleActionsRevert,
    canRevert,
    selectSuggestion: handleSuggestionSelect,
    sendMessage: handleSendMessage,
    reportBadResponse: handleReportBadResponse,
    chatId,
    isNewChat,
    isLoadingChat,
    startNewChat: handleNewChat,
    selectChat: handleChatSelect,
    regenerateResponse: handleRegenerateResponse,
    onActionRequest: handleActionRequest
  };
};
