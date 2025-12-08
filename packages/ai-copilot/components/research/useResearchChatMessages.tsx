import { useCallback, useContext, useEffect, useState } from 'react';
import { uuidv7 } from 'uuidv7';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { useChatMessages } from '#/packages/ai-copilot/components/research/useChatMessages';
import { useChatState } from '#/packages/ai-copilot/components/research/useChatState';
import { usePusherChatMessages } from '#/packages/ai-copilot/components/research/usePusherResearcherChatMessages';
import { useSendMessage } from '#/packages/ai-copilot/components/research/useSendResearchMessage';
import { useChatBadResponse } from '#/packages/ai-copilot/hooks/useChatBadResponse';
import { useChatEventHandlers } from '#/packages/ai-copilot/hooks/useChatEventHandlers';
import { useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import {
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

  const resetChat = useCallback(() => {
    setInputMessage('');
  }, [setInputMessage]);

  const handleNewChat = useCallback(() => {
    const newChatId = uuidv7();
    setChatId(newChatId);

    setIsNewChat(true);
    resetChat();
    analytics.track('ai-copilot.research.chat.created');
  }, [setIsNewChat, resetChat, analytics]);

  const handleChatSelect = useCallback(
    (chatId: string) => {
      setChatId(chatId);
      setIsNewChat(false);
      analytics.track('ai-copilot.research.chat.selected');
    },
    [setIsNewChat, analytics]
  );

  const { shared } = useContext(ChatWithDataContext);
  const { data: selectedChat, isLoading: isLoadingChat } = useChatHistory(chatId, {
    shared,
    enabled: Boolean(chatId) && !isNewChat
  });

  const { messages, setMessages } = useChatMessages({
    chatId,
    shared,
    enabled: Boolean(chatId) && !isNewChat
  });

  const { chatState, setChatState } = useChatState({
    chatId,
    shared,
    enabled: Boolean(chatId) && !isNewChat
  });

  const msgIdPostfix = `_msg_${messages.length + 1}`;

  const {
    responseMessage,
    isMessageComplete,
    start: startResponse,
    handle: streamResponse,
    complete: stopResponse
  } = useChatEventHandlers({
    chatId,
    msgId: [chatId.slice(0, chatId.length - msgIdPostfix.length), msgIdPostfix].join(''),
    setChatState,
    setMessages,
    setIsNewChat,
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
    onUpdateMessages?.({ messages });
  }, [messages, onUpdateMessages]);

  const chatTitle = selectedChat?.title;

  return {
    chatId,
    isNewChat,
    isLoadingChat,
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
    startNewChat: handleNewChat,
    selectChat: handleChatSelect,
    regenerateResponse: handleRegenerateResponse
  };
};
