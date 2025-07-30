import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { uuidv7 } from 'uuidv7';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { usePusherChatMessages } from '#/packages/ai-copilot/components/research/usePusherResearcherChatMessages';
import { useSendMessage } from '#/packages/ai-copilot/components/research/useSendResearchMessage';
import { useChatBadResponse } from '#/packages/ai-copilot/hooks/useChatBadResponse';
import { useChatEventHandlers } from '#/packages/ai-copilot/hooks/useChatEventHandlers';
import { useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import {
  IChat,
  IChatAction,
  IChatMessage,
  IChatMessageRole,
  IChatState
} from '#/packages/ai-copilot/types';
import { useAnalytics } from '#/packages/analytics';

export interface ChatMessagesState {
  messages: IChatMessage[];
  suggestions: ISuggestion[];
  chatTitle: string;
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
  onUpdateMessages: (messages: IChatMessage[]) => void;
}

export const useResearchChatMessages = (props): ChatMessagesState => {
  const {
    chatId: initialChatId,
    isDataLoading,
    buildMessagePayload,
    onDelayedMessage,
    addChatOptimistically = () => undefined,
    isChatInList = () => false,
    updateChatTitle = () => undefined,
    onUpdateMessages
  } = props;

  const analytics = useAnalytics();

  const [chatId, setChatId] = useState<string>(initialChatId || (() => uuidv7()));
  const [isNewChat, setIsNewChat] = useState(!initialChatId);
  const [inputMessage, setInputMessage] = useState('');

  const { shared } = useContext(ChatWithDataContext);
  const { data: selectedChat, isLoading: isLoadingChat } = useChatHistory(chatId, {
    enabled: Boolean(chatId && !isNewChat),
    shared
  });

  const queryClient = useQueryClient();
  const messages = useMemo<IChatMessage[]>(() => selectedChat?.messages || [], [selectedChat]);
  const setMessages = useCallback(
    (setter: IChatMessage[] | ((prev: IChatMessage[]) => IChatMessage[])) => {
      queryClient.setQueryData<IChat>(['chat', chatId], (prev) => {
        return {
          ...prev,
          messages: typeof setter === 'function' ? setter(prev?.messages || []) : setter
        } as IChat;
      });
    },
    [chatId]
  );

  const chatState = useMemo<IChatState>(
    () => selectedChat?.state || ({} as IChatState),
    [selectedChat]
  );
  const setChatState = useCallback(
    (setter: IChatState | ((prev: IChatState) => IChatState)) => {
      queryClient.setQueryData<IChat>(['chat', chatId], (prev) => {
        return {
          ...prev,
          state: typeof setter === 'function' ? setter(prev?.state || ({} as IChatState)) : setter
        } as IChat;
      });
    },
    [chatId]
  );

  const resetChat = useCallback(() => {
    setMessages([]);
    setInputMessage('');
    setChatState({ status: null });
  }, [setMessages, setInputMessage, setChatState]);

  const handleNewChat = useCallback(() => {
    const newChatId = uuidv7();
    setChatId(newChatId);
    setIsNewChat(true);
    resetChat();
    analytics.track('ai-copilot.research.chat.created');
  }, [setChatId, setIsNewChat, resetChat, analytics]);

  const handleChatSelect = useCallback(
    (chatId: string) => {
      setChatId(chatId);
      setIsNewChat(false);
      analytics.track('ai-copilot.research.chat.selected');
    },
    [setChatId, setIsNewChat, analytics]
  );

  const {
    responseMessage,
    isMessageComplete,
    start: startResponse,
    handle: streamResponse,
    complete: stopResponse
  } = useChatEventHandlers({
    msgId: `msg_${chatId}_${messages.length + 1}`,
    setChatState,
    setMessages,
    onChatTitleUpdate: updateChatTitle
  });

  usePusherChatMessages({
    chatId,
    streamResponse
  });

  const { sendMessage } = useSendMessage({
    chatId,
    messages,
    setMessages,
    startResponse,
    streamResponse,
    stopResponse,
    responseMessage,
    isNewChat,
    isMessageComplete,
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

    analytics.track('ai-copilot.research.chat.message.sent');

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

      analytics.track('ai-copilot.research.hint.selected');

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

      analytics.track('ai-copilot.research.response.regenerated');

      const newMessages = messages.slice(0, index);
      setMessages(newMessages);
      sendMessage(newMessages);
    },
    [messages, sendMessage, setMessages, analytics]
  );

  useEffect(() => {
    if (selectedChat?.state) {
      setChatState(selectedChat.state);
    }
  }, [selectedChat]);

  // Reset the chat when the component unmounts
  useEffect(() => () => resetChat(), []);

  useEffect(() => {
    onUpdateMessages?.({ messages });
  }, [messages, onUpdateMessages]);

  const chatTitle = selectedChat?.title;

  return {
    messages,
    chatState,
    chatTitle,
    inputMessage,
    isMessageComplete,
    setMessages,
    setInputMessage,
    sendChatMessage: sendMessage,
    selectSuggestion: handleSuggestionSelect,
    sendMessage: handleSendMessage,
    reportBadResponse: handleReportBadResponse,
    chatId,
    isNewChat,
    isLoadingChat,
    startNewChat: handleNewChat,
    selectChat: handleChatSelect,
    regenerateResponse: handleRegenerateResponse
  };
};
