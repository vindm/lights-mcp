import {
  BeakerIcon,
  LightBulbIcon,
  ListBulletIcon,
  PresentationChartBarIcon
} from '@heroicons/react/24/outline';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { uuidv7 } from 'uuidv7';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import {
  SubscriptionValidationError,
  handleModelAction
} from '#/packages/ai-copilot/handleModelAction';
import { useAdChats } from '#/packages/ai-copilot/hooks/useAdChats';
import { useChatHistory } from '#/packages/ai-copilot/hooks/useChatHistory';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useCopilotType } from '#/packages/ai-copilot/hooks/useCopilotTypeContext';
import { usePusherChatMessages } from '#/packages/ai-copilot/hooks/usePusherChatMessages';
import { useReportAICopilotContext } from '#/packages/ai-copilot/hooks/useReportAICopilotContext';
import { useReportChats } from '#/packages/ai-copilot/hooks/useReportChats';
import {
  CopilotType,
  IChatAction,
  IChatMessage,
  IChatMessageRole
} from '#/packages/ai-copilot/types';
import { useAnalytics } from '#/packages/analytics';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import backendHttpClient from '#/src/api/backendHttpClient';

export const useChatMessages = () => {
  const [messages, setMessages] = useState<IChatMessage[]>([]);
  const [chatId, setChatId] = useState<string>(() => uuidv7());
  const [isNewChat, setIsNewChat] = useState(true);
  const analytics = useAnalytics();
  const { copilotApiSlug, copilotType } = useCopilotType();

  const { data: selectedChat, isLoading: isLoadingChat } = useChatHistory(chatId, !isNewChat);
  const initialMessages = useMemo(() => selectedChat?.messages || [], [selectedChat]);
  const { subscription } = useSubscription();

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  // Reset the chat when the component unmounts
  useEffect(() => {
    return () => {
      resetChat();
      if (pendingMessageTimerRef.current) {
        clearTimeout(pendingMessageTimerRef.current);
        pendingMessageTimerRef.current = null;
      }
    };
  }, []);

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

  const { model, templates, ad, adChatState, reportChatState, setAdChatState, setReportChatState } =
    useChatWithDataContext();

  const chatState = copilotType === CopilotType.AD ? adChatState : reportChatState;
  const setChatState = copilotType === CopilotType.AD ? setAdChatState : setReportChatState;

  useEffect(() => {
    if (selectedChat?.state) {
      setChatState(selectedChat.state);
    }
  }, [selectedChat]);

  const {
    adsAccounts,
    modelFields,
    tableData,
    report,
    reportIsLoading,
    tablePagination,
    tableSummary,
    visualizationData
  } = useReportAICopilotContext({
    model
  });

  const getInitialSuggestions = (): ISuggestion[] => {
    if (copilotType === CopilotType.REPORT) {
      return [
        { name: 'Analyze performance metrics and trends', icon: LightBulbIcon },
        { name: 'Refine report settings for better insights', icon: PresentationChartBarIcon },
        { name: 'Summarize key insights from report data', icon: ListBulletIcon },
        { name: 'Optimize with tailored recommendations', icon: BeakerIcon }
      ];
    } else if (copilotType === CopilotType.AD) {
      return [
        { name: 'Analyze performance of the ad', icon: LightBulbIcon },
        { name: 'Why does the ad perform well?', icon: PresentationChartBarIcon },
        { name: 'Why does the ad perform poorly?', icon: ListBulletIcon },
        { name: 'Compare with the top performers', icon: BeakerIcon }
      ];
    }

    return [];
  };

  const [inputMessage, setInputMessage] = useState('');
  const [isMessageComplete, setIsMessageComplete] = useState(true);
  const [suggestions, setSuggestions] = useState<ISuggestion[]>(getInitialSuggestions());
  const [modelStateHistory, setModelStateHistory] = useState<Map<string, any>>(new Map());

  const sendMessage = (newMessages: typeof messages) => {
    // If metrics are loading for ad copilot or report data, store the message and wait
    if (
      (copilotType === CopilotType.AD && ad?.isLoading) ||
      (copilotType === CopilotType.REPORT && reportIsLoading)
    ) {
      setIsMessageComplete(false);
      pendingMessageRef.current = newMessages;

      // Set timeout when storing pending message
      pendingMessageTimerRef.current = setTimeout(() => {
        toast.error(
          `${copilotType === CopilotType.AD ? 'Ad' : 'Report'} data has been loading for too long, please try again later`
        );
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

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    analytics.track('ai-copilot.chat.message.sent');

    const newMessages = [
      ...messages,
      { id: uuidv7(), role: IChatMessageRole.USER, content: inputMessage }
    ];
    setMessages(newMessages);
    setInputMessage('');
    sendMessage(newMessages);
  };

  const handleSuggestionSelect = (suggestion: string) => {
    const newMessages = [
      ...messages,
      { id: uuidv7(), role: IChatMessageRole.USER, content: suggestion }
    ];

    analytics.track('ai-copilot.chat.hint.selected');

    setMessages(newMessages);
    setInputMessage('');
    sendMessage(newMessages);
  };

  const {
    addChatOptimistically: addReportChatOptimistically,
    isChatInList: isReportChatInList,
    updateChatTitle: updateReportChatTitle
  } = useReportChats(copilotType === CopilotType.REPORT ? model?.id : undefined);

  const {
    addChatOptimistically: addAdChatOptimistically,
    isChatInList: isAdChatInList,
    updateChatTitle: updateAdChatTitle
  } = useAdChats(copilotType === CopilotType.AD ? ad?.id : undefined);

  const addChatOptimistically =
    copilotType === CopilotType.REPORT
      ? addReportChatOptimistically
      : copilotType === CopilotType.AD
        ? addAdChatOptimistically
        : () => undefined;

  const isChatInList =
    copilotType === CopilotType.REPORT
      ? isReportChatInList
      : copilotType === CopilotType.AD
        ? isAdChatInList
        : () => false;

  const updateChatTitle =
    copilotType === CopilotType.REPORT
      ? updateReportChatTitle
      : copilotType === CopilotType.AD
        ? updateAdChatTitle
        : () => undefined;

  const handleActionsApply = (message: IChatMessage, actions: IChatAction[]) => {
    setModelStateHistory((prev) =>
      new Map(prev).set(message.id, structuredClone(model?.modelData))
    );

    analytics.track('ai-copilot.chat.action.applied');

    const appliedActions: IChatAction[] = [];
    let hasErrorDueToPaidSubscription = false;
    actions.forEach((action) => {
      try {
        handleModelAction(model, action, subscription);
        appliedActions.push(action);
      } catch (error) {
        console.error('Error applying action:', error);
        if (error instanceof SubscriptionValidationError) {
          hasErrorDueToPaidSubscription = true;
          toast.error(error.message);
        } else {
          toast.error('Error changing the report');
        }
      }
    });

    // If not all actions were applied, we need to summarize the changes,
    // because the default summary includes all actions.
    // Also, if the message is empty (which can sometimes happen), we need to summarize the changes as well.
    const isSummaryRequired = appliedActions.length !== actions.length || message.content === '';

    if (isSummaryRequired) {
      // Send the actions to the backend to summarize the changes
      sendAppliedActions({
        messageId: message.id,
        actions: appliedActions,
        hasErrorDueToPaidSubscription
      });

      setMessages((prevMessages) =>
        prevMessages.map((msg) =>
          msg.id === message.id
            ? { ...msg, isUpdating: true, hasAppliedActions: true, status: 'Summarizing changes' }
            : msg
        )
      );
    } else {
      // Send the actions to the backend
      if (message.id) {
        sendHasAppliedActions({ messageId: message.id, hasAppliedActions: true });
        setMessages((prevMessages) =>
          prevMessages.map((msg) =>
            msg.id === message.id ? { ...msg, hasAppliedActions: true } : msg
          )
        );
      }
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
    sendMessage(newMessages);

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
    setChatState({ status: null });
  };

  const { mutate: sendAppliedActions } = useMutation({
    mutationFn: ({
      messageId,
      actions,
      hasErrorDueToPaidSubscription
    }: {
      messageId: string;
      actions: IChatAction[];
      hasErrorDueToPaidSubscription: boolean;
    }) => {
      return backendHttpClient.post(`/adgen/copilot/chats/${chatId}/messages/${messageId}`, {
        actions: actions.map((action) => ({
          name: action.name,
          args: action.args
        })),
        model: report,
        fields: modelFields,
        ads_accounts: adsAccounts,
        messages: messages.map((message) => {
          return { id: message.id, role: message.role, content: message.content };
        }),
        has_error_due_to_paid_subscription: hasErrorDueToPaidSubscription
      });
    },
    onError: (error) => {
      console.error('Error sending applied actions:', error);
    }
  });

  const { mutate: sendBadResponseReport } = useMutation({
    mutationFn: ({ messageId, isBadResponse }: { messageId: string; isBadResponse: boolean }) => {
      return backendHttpClient.post(`/adgen/copilot/chats/${chatId}/messages/${messageId}`, {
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
      return backendHttpClient.post(`/adgen/copilot/chats/${chatId}/messages/${messageId}`, {
        has_applied_actions: hasAppliedActions
      });
    }
  });

  const pendingMessageRef = useRef<typeof messages | null>(null);
  const pendingMessageTimerRef = useRef<NodeJS.Timeout | null>(null);
  const pendingReportDataRef = useRef<string | null>(null);

  const sendMessageMutation = useMutation({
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
      let payload = {
        chat_id: chatId,
        model: report,
        fields: modelFields,
        subscription: subscription,
        messages: newMessages.map((message) => {
          return { id: message.id, role: message.role, content: message.content };
        })
      };

      if (copilotType === CopilotType.AD) {
        payload = {
          ...payload,
          ad_info: ad,
          selected_image_url:
            adChatState.adgen_urls?.length && adChatState.selected_adgen_url_index >= 0
              ? adChatState.adgen_urls[adChatState.selected_adgen_url_index]
              : undefined
        };
      } else if (copilotType === CopilotType.REPORT) {
        payload = {
          ...payload,
          visualization_answer: visualizationData,
          table_answer: tableData,
          table_summary: tableSummary,
          table_pagination: tablePagination,
          ads_accounts: adsAccounts,
          templates
        };
      }

      return backendHttpClient.post(`/adgen/copilot/${copilotApiSlug}`, payload);
    },
    onError: (error) => {
      toast.error(`Something went wrong. Please try again later`);
      console.error('Error sending message:', error);
      setIsMessageComplete(true);
      pendingMessageRef.current = null; // Clear pending message on error
    }
  });

  const { mutate: sendFrontendResponse } = useMutation<
    any,
    Error,
    { requestId: string; data: any }
  >({
    mutationFn: ({ requestId, data }) => {
      return backendHttpClient.post(`/adgen/frontend_response/${requestId}`, data);
    },
    onSuccess: () => {
      console.log('Frontend response sent successfully');
    },
    onError: (error) => {
      console.error('Error sending frontend response:', error);
      toast.error('Failed to send response to AI copilot');
    }
  });

  const onActionRequest = (requestId: string, data: any) => {
    if (data.type === 'edit') {
      handleActionsApply(data.message, data.message.actions!);
      setTimeout(() => {
        pendingReportDataRef.current = requestId;
      }, 1000);
    }
  };

  // Effect to handle delayed message sending
  useEffect(() => {
    if (
      pendingMessageRef.current &&
      !(
        (copilotType === CopilotType.AD && ad?.isLoading) ||
        (copilotType === CopilotType.REPORT && reportIsLoading)
      )
    ) {
      // Clear timeout since we're now sending the message
      if (pendingMessageTimerRef.current) {
        clearTimeout(pendingMessageTimerRef.current);
        pendingMessageTimerRef.current = null;
      }

      console.log('Sending pending message');
      const messages = pendingMessageRef.current;
      pendingMessageRef.current = null;

      setChatState((prevState) => ({ ...prevState, streamedMessage: undefined }));
      sendMessageMutation.mutate(messages);
    }

    if (pendingReportDataRef.current && copilotType === CopilotType.REPORT && !reportIsLoading) {
      sendFrontendResponse({
        requestId: pendingReportDataRef.current,
        data: {
          model: report,
          visualization_answer: visualizationData,
          table_answer: tableData,
          table_summary: tableSummary,
          table_pagination: tablePagination,
          ads_accounts: adsAccounts
        }
      });
      pendingReportDataRef.current = null;
    }
  }, [ad?.isLoading, reportIsLoading, copilotType, sendMessageMutation]);

  usePusherChatMessages({
    chatId,
    setMessages,
    setIsMessageComplete,
    setSuggestions,
    setChatState,
    onActionsApply: handleActionsApply,
    onChatTitleUpdate: handleChatTitleUpdate,
    onActionRequest: onActionRequest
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
    sendChatMessage: sendMessage,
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
