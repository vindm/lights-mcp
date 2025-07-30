import {
  BeakerIcon,
  LightBulbIcon,
  ListBulletIcon,
  PresentationChartBarIcon
} from '@heroicons/react/24/outline';
import React, { useCallback } from 'react';
import { ISuggestion } from '#/packages/ai-copilot/components/ChatSuggestions';
import { ChatWithDataWidget } from '#/packages/ai-copilot/components/ChatWithData';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useReportAICopilotContext } from '#/packages/ai-copilot/type/report/useReportAICopilotContext';
import { useReportChatMessages } from '#/packages/ai-copilot/type/report/useReportChatMessages';
import { IChatMessage } from '#/packages/ai-copilot/types';

const getReportSuggestions = (): ISuggestion[] => [
  { name: 'Analyze performance metrics and trends', icon: LightBulbIcon },
  { name: 'Refine report settings for better insights', icon: PresentationChartBarIcon },
  { name: 'Summarize key insights from report data', icon: ListBulletIcon },
  { name: 'Optimize with tailored recommendations', icon: BeakerIcon }
];
export const CopilotChatWithReport = (props) => {
  const { model, templates } = useChatWithDataContext();

  const reportId = model?.id;

  const {
    adsAccounts,
    modelFields,
    tableData,
    report,
    reportIsLoading,
    tablePagination,
    tableSummary,
    visualizationData,
    onDelayedMessage,
    onPendingUpdate
  } = useReportAICopilotContext({
    model
  });

  const buildMessagePayload = useCallback(
    (payload: { chat_id: string; subscription: any; messages: IChatMessage[] }) => ({
      ...payload,
      model: report,
      fields: modelFields,
      visualization_answer: visualizationData,
      table_answer: tableData,
      table_summary: tableSummary,
      table_pagination: tablePagination,
      ads_accounts: adsAccounts,
      templates
    }),
    [
      templates,
      visualizationData,
      tableData,
      tableSummary,
      tablePagination,
      adsAccounts,
      report,
      modelFields
    ]
  );

  const chatMessagesProps = useReportChatMessages({
    reportId,
    isDataLoading: reportIsLoading,
    getInitialSuggestions: getReportSuggestions,
    buildMessagePayload,
    onDelayedMessage,
    onPendingUpdate
  });

  return <ChatWithDataWidget {...props} {...chatMessagesProps} />;
};
