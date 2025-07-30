import { useMutation } from '@tanstack/react-query';
import { Dispatch, SetStateAction, useCallback, useState } from 'react';
import { toast } from 'react-toastify';
import { ChatMessagesState } from '#/packages/ai-copilot/hooks/useChatMessages';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useReportAICopilotContext } from '#/packages/ai-copilot/type/report/useReportAICopilotContext';
import { IChatAction, IChatMessage } from '#/packages/ai-copilot/types';
import {
  SubscriptionValidationError,
  handleModelAction
} from '#/packages/ai-copilot/utils/handleModelAction';
import { useAnalytics } from '#/packages/analytics';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import backendHttpClient from '#/src/libs/api/backendHttpClient';

export const useChatActions = (props: {
  chatId: string;
  messages: IChatMessage[];
  setMessages: Dispatch<SetStateAction<IChatMessage[]>>;
}): {
  applyAction: ChatMessagesState['applyAction'];
  revertAction: ChatMessagesState['revertAction'];
  canRevert: (messageId: string) => boolean;
  resetActions: () => void;
  regenerateChatActions: (message: IChatMessage) => void;
} => {
  const { chatId, messages, setMessages } = props;

  const analytics = useAnalytics();
  const { model } = useChatWithDataContext();
  const { subscription } = useSubscription();

  const { adsAccounts, modelFields, report } = useReportAICopilotContext({
    model
  });

  const [modelStateHistory, setModelStateHistory] = useState<Map<string, any>>(new Map());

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

  const canRevert = useCallback(
    (messageId: string) => modelStateHistory.has(messageId),
    [modelStateHistory]
  );

  const regenerateChatActions = useCallback(
    (message: IChatMessage) => {
      const index = messages.indexOf(message);
      const messagesToRemove = messages.slice(index); // Remove the stored state

      setModelStateHistory((prev) => {
        const next = new Map(prev);
        messagesToRemove.forEach((message) => {
          next.delete(message.id);
        });
        return next;
      });
    },
    [messages, setModelStateHistory]
  );

  const resetActions = useCallback(() => {
    setModelStateHistory(new Map());
  }, []);

  return {
    applyAction: handleActionsApply,
    revertAction: handleActionsRevert,
    regenerateChatActions,
    resetActions,
    canRevert
  };
};
