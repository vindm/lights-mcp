import {
  BeakerIcon,
  LightBulbIcon,
  ListBulletIcon,
  PresentationChartBarIcon
} from '@heroicons/react/24/outline';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { uuidv7 } from 'uuidv7';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { usePusherChatMessages } from '#/packages/ai-copilot/hooks/usePusherChatMessages';
import { useReportAICopilotContext } from '#/packages/ai-copilot/hooks/useReportAICopilotContext';
import { useReportChats } from '#/packages/ai-copilot/hooks/useReportChats';
import {
  IChatAction,
  IChatMessage,
  IChatMessageRole,
  IChatState
} from '#/packages/ai-copilot/types';
import { useAnalytics } from '#/packages/analytics';
import backendHttpClient from '#/src/api/backendHttpClient';

export const useChatMessages = () => {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [chatId, setChatId] = useState<string>(() => uuidv7());
  const [isNewChat, setIsNewChat] = useState(true);
  const analytics = useAnalytics();

  const { data: selectedChat, isLoading: isLoadingChat } = useChatHistory(chatId, !isNewChat);
  const initialMessages = useMemo(() => selectedChat?.messages || [], [selectedChat]);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  const handleNewChat = () => {
    const newChatId = uuidv7();
    setChatId(newChatId);
    setIsNewChat(true);
    resetChat();
    analytics.track('ai-copilot.chat.created');
  };

  const handleChatSelect = (chatId: string) => {
    setChatId(chatId);
    setIsNewChat(false);
    analytics.track('ai-copilot.chat.selected');
  };

  const { model, templates } = useChatWithDataContext();

  const { adsAccounts, modelFields, tableData, tablePagination, tableSummary, visualizationData } =
    useReportAICopilotContext({
      model
    });

  const [inputMessage, setInputMessage] = useState('');
  const [isMessageComplete, setIsMessageComplete] = useState(true);
  const [suggestions, setSuggestions] = useState<ISuggestion[]>([
    { name: 'Analyze performance metrics and trends', icon: LightBulbIcon },
    { name: 'Refine report settings for better insights', icon: PresentationChartBarIcon },
    { name: 'Summarize key insights from report data', icon: ListBulletIcon },
    { name: 'Optimize with tailored recommendations', icon: BeakerIcon }
  ]);
  const [chatState, setChatState] = useState<IChatState>({ status: null });
  const [modelStateHistory, setModelStateHistory] = useState<Map<string, any>>(new Map());

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    analytics.track('ai-copilot.chat.message.sent');

    const newMessages = [
      ...messages,
      { id: uuidv7(), role: IChatMessageRole.USER, content: inputMessage }
    ];
    setMessages(newMessages);
    setInputMessage('');
    sendChatMessage(newMessages);
  };

  const handleSuggestionSelect = (suggestion: string, isStatic) => {
    const newMessages = [
      ...messages,
      { id: uuidv7(), role: IChatMessageRole.USER, content: suggestion }
    ];

    analytics.track('ai-copilot.chat.hint.selected');

    setMessages(newMessages);
    setInputMessage('');
    sendChatMessage(newMessages);
  };

  const { addChatOptimistically, isChatInList, updateChatTitle } = useReportChats(model?.id);

  const handleActionsApply = (message: IChatMessage, actions: IChatAction[]) => {
    setModelStateHistory((prev) =>
      new Map(prev).set(message.id, structuredClone(model?.modelData))
    );

    analytics.track('ai-copilot.chat.action.applied');

    actions.forEach((action) => {
      model[action.name](...action.args);
    });

    // If not all actions were applied, we need to summarize the changes,
    // because the default summary includes all actions.
    // Also, if the message is empty (which can sometimes happen), we need to summarize the changes as well.
    const isSummaryRequired = actions.length !== message.actions?.length || message.content === '';

    if (isSummaryRequired) {
      // Send the actions to the backend to summarize the changes
      sendAppliedActions({ messageId: message.id, actions });

      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === message.id
            ? { ...msg, isUpdating: true, hasAppliedActions: true, status: 'Summarizing changes' }
            : msg
        )
      );
    } else {
      // Send the actions to the backend
      sendHasAppliedActions({ messageId: message.id, hasAppliedActions: true });
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === message.id ? { ...msg, hasAppliedActions: true } : msg
        )
      );
    }
  };

  const handleActionsRevert = (message: IChatMessage) => {
    const previousState = modelStateHistory.get(message.id);
    if (previousState) {
      model.revertToState(previousState);

      analytics.track('ai-copilot.chat.action.reverted');

      // Update message state to remove hasAppliedActions
      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === message.id ? { ...msg, hasAppliedActions: false } : msg
        )
      );

      // Remove the stored state
      setModelStateHistory((prev) => {
        const next = new Map(prev);
        next.delete(message.id);
        return next;
      });
    }

    sendHasAppliedActions({ messageId: message.id, hasAppliedActions: false });
  };

  const handleRegenerateResponse = (message: IChatMessage) => {
    const index = messages.indexOf(message);
    const messagesToRemove = messages.slice(index);

    analytics.track('ai-copilot.chat.response.regenerated');

    const newMessages = messages.slice(0, index);
    setMessages(newMessages);
    sendChatMessage(newMessages);

    // Remove the stored state
    setModelStateHistory((prev) => {
      const next = new Map(prev);
      messagesToRemove.forEach((message) => {
        next.delete(message.id);
      });
      return next;
    });
  };

  const handleReportBadResponse = (message: IChatMessage, isBadResponse = true) => {
    analytics.track('ai-copilot.chat.response.reported', { mark: isBadResponse ? 'bad' : 'good' });

    setMessages((prevMessages) =>
      prevMessages.map((msg) => (msg.id === message.id ? { ...msg, isBadResponse } : msg))
    );
    sendBadResponseReport({ messageId: message.id, isBadResponse });
  };

  const handleChatTitleUpdate = (chatId: string, title: string) => {
    updateChatTitle(chatId, title);
  };

  const resetChat = () => {
    setMessages([]);
    setModelStateHistory(new Map());
    setInputMessage('');
    setIsMessageComplete(true);
  };

  const { mutate: sendAppliedActions } = useMutation({
    mutationFn: ({ messageId, actions }: { messageId: string; actions: IChatAction[] }) => {
      return backendHttpClient.post(`/adgen/chat-with-data/${chatId}/messages/${messageId}`, {
        actions: actions.map((action) => ({
          name: action.name,
          args: action.args
        })),
        ads_accounts: adsAccounts
          ?.filter((acc) => !acc.deletedAt)
          .map((acc) => ({
            id: acc.id,
            name: acc.adsAccountName,
            type: acc.type,
            currency: acc.currency
          })),
        model: { id: model.id, adsAccounts: model?.adsAccounts, modelData: model?.modelData },
        fields: modelFields,
        messages: messages.map((message) => {
          return { id: message.id, role: message.role, content: message.content };
        })
      });
    },
    onError: (error) => {
      console.error('Error sending applied actions:', error);
    }
  });

  const { mutate: sendBadResponseReport } = useMutation({
    mutationFn: ({ messageId, isBadResponse }: { messageId: string; isBadResponse: boolean }) => {
      return backendHttpClient.post(`/adgen/chat-with-data/${chatId}/messages/${messageId}`, {
        is_bad_response: isBadResponse
      });
    },
    onError: (error) => {
      console.error('Error reporting bad response:', error);
    }
  });

  const { mutate: sendHasAppliedActions } = useMutation({
    mutationFn: ({
      messageId,
      hasAppliedActions
    }: {
      messageId: string;
      hasAppliedActions: boolean;
    }) => {
      return backendHttpClient.post(`/adgen/chat-with-data/${chatId}/messages/${messageId}`, {
        has_applied_actions: hasAppliedActions
      });
    }
  });

  const { mutate: sendChatMessage } = useMutation({
    onMutate: (newMessages: typeof messages) => {
      setIsMessageComplete(false);

      // If this is the first message in a new chat, add it to the chat list
      if (isNewChat && !isChatInList(chatId)) {
        addChatOptimistically({
          id: chatId,
          title: 'Untitled chat',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          messages: []
        });
      }
    },
    mutationFn: (newMessages: typeof messages) => {
      return backendHttpClient.post('/adgen/chat-with-data', {
        chat_id: chatId,
        vis_data: visualizationData,
        table_data: tableData,
        table_summary: tableSummary,
        table_pagination: tablePagination,
        ads_accounts: adsAccounts
          ?.filter((acc) => !acc.deletedAt)
          .map((acc) => ({
            id: acc.id,
            name: acc.adsAccountName,
            type: acc.type,
            currency: acc.currency
          })),
        model: { id: model.id, adsAccounts: model?.adsAccounts, modelData: model?.modelData },
        fields: modelFields,
        templates,
        messages: newMessages.map((message) => {
          return { id: message.id, role: message.role, content: message.content };
        })
      });
    },
    onError: (error) => {
      console.error('Error sending message:', error);
      setIsMessageComplete(true);
    }
  });

  usePusherChatMessages({
    chatId,
    setMessages,
    setIsMessageComplete,
    setSuggestions,
    setChatState,
    onActionsApply: handleActionsApply,
    onChatTitleUpdate: handleChatTitleUpdate
  });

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
    sendChatMessage,
    applyAction: handleActionsApply,
    revertAction: handleActionsRevert,
    canRevert: (messageId: string) => modelStateHistory.has(messageId),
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
