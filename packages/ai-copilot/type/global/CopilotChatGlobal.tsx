'use client';

import { usePathname } from 'next/navigation';
import React, { useCallback, useContext, useEffect } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';
import { ResearchChat } from '#/packages/ai-copilot/components/research/ResearchChat';
import { useResearchChatMessages } from '#/packages/ai-copilot/components/research/useResearchChatMessages';
import { useGlobalChats } from '#/packages/ai-copilot/type/global/useGlobalChats';
import { IChatMessage } from '#/packages/ai-copilot/types';
import { SubscriberStatus } from '#/packages/subscription/types/Checkout';
import { UserPreferencesContext } from '#/src/libs/session/user/UserPreferencesProvider';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';

export const CopilotChatGlobal = (props) => {
  const { onUpdateMessages, ...rest } = props;

  const [workspace] = useWorkspace();
  const { adsAccountIds, researchEffort } = useContext(UserPreferencesContext);
  const { addChatOptimistically, isChatInList, updateChatTitle } = useGlobalChats();
  const { shared } = useContext(ChatWithDataContext);

  const pathname = usePathname();
  const currentReportId = /report\/(.*)/.exec(pathname)?.[1];
  const currentBoardId = /board\/(.*)/.exec(pathname)?.[1];

  const buildMessagePayload = useCallback(
    (payload: {
      chat_id: string;
      subscription: any;
      account_ids: AdsAccount['id'][];
      messages: IChatMessage[];
    }) => {
      return {
        account_ids: adsAccountIds,
        research_effort: researchEffort,
        current_board_id: currentBoardId,
        current_report_id: currentReportId,
        workspace: {
          id: workspace?.id,
          name: workspace?.name,
          active_subscription: payload.subscription?.status === SubscriberStatus.ACTIVE
        },
        chat_id: payload.chat_id,
        msg_id: payload.msg_id,
        messages: payload.messages
      };
    },
    [adsAccountIds, currentBoardId, currentReportId, workspace, researchEffort]
  );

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
