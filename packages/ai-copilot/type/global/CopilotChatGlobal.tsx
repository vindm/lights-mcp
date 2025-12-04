'use client';

import { usePathname } from 'next/navigation';
import React, { useCallback, useContext, useEffect, useMemo } from 'react';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { ResearchChat } from '#/packages/ai-copilot/components/research/ResearchChat';
import { useResearchChatMessages } from '#/packages/ai-copilot/components/research/useResearchChatMessages';
import { useGlobalChats } from '#/packages/ai-copilot/type/global/useGlobalChats';
import { IChatMessage } from '#/packages/ai-copilot/types';
import { useSubscription } from '#/packages/subscription/hooks/useSubscription';
import { SubscriberStatus } from '#/packages/subscription/types/Checkout';
import { UserPreferencesContext } from '#/src/libs/session/user/UserPreferencesProvider';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const useCopilotPayload = () => {
  const [workspace] = useWorkspace();
  const { subscription } = useSubscription();
  const { adsAccountIds, researchEffort } = useContext(UserPreferencesContext);

  const pathname = usePathname();
  const currentReportId = /report\/(.*)/.exec(pathname)?.[1];
  const currentBoardId = /board\/(.*)/.exec(pathname)?.[1];

  const contextPayload = useMemo(() => {
    return {
      account_ids: adsAccountIds,
      research_effort: researchEffort,
      current_board_id: currentBoardId,
      current_report_id: currentReportId,
      workspace: {
        id: workspace?.id,
        name: workspace?.name,
        active_subscription: subscription?.status === SubscriberStatus.ACTIVE
      }
    };
  }, [adsAccountIds, currentBoardId, currentReportId, workspace, researchEffort, subscription]);

  const buildMessagePayload = useCallback(
    (payload: { chat_id: string; subscription: any; messages: IChatMessage[] }) => {
      return {
        ...contextPayload,
        chat_id: payload.chat_id,
        msg_id: payload.msg_id,
        messages: payload.messages
      };
    },
    [contextPayload]
  );

  return {
    contextPayload,
    buildMessagePayload
  };
};

export const CopilotChatGlobal = (props) => {
  const { onUpdateMessages, ...rest } = props;

  const { addChatOptimistically, isChatInList, updateChatTitle } = useGlobalChats();
  const { shared } = useContext(ChatWithDataContext);

  const { buildMessagePayload } = useCopilotPayload();

  const chatMessagesState = useResearchChatMessages({
    chatId: props.chatId,
    isChatInList,
    updateChatTitle,
    onUpdateMessages,
    buildMessagePayload,
    addChatOptimistically
  });

  useEffect(() => {
    if (props.chatId && props.chatId !== chatMessagesState.chatId) {
      chatMessagesState.selectChat(props.chatId);
    }
  }, [props.chatId]);

  const [expanded, setExpanded] = React.useState(false);

  const startNewChat = useCallback(() => {
    chatMessagesState.startNewChat();

    const url = new URL(window.location.href);
    url.pathname = `/research`;
    window.history.pushState(null, '', url);
  }, [chatMessagesState.selectChat]);

  return (
    <>
      <style global jsx>{`
        .intercom-app,
        .intercom-lightweight-app,
        .intercom-namespace div,
        .intercom-namespace frame {
          display: none !important;
        }
      `}</style>
      <ResearchChat
        key={'chat'}
        {...rest}
        {...chatMessagesState}
        shared={shared}
        expanded={expanded}
        setExpanded={setExpanded}
        startNewChat={startNewChat}
      />
    </>
  );
};
