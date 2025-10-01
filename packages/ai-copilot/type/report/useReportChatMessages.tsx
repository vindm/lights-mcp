import { useChatMessages } from '#/packages/ai-copilot/hooks/useChatMessages';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useReportChats } from '#/packages/ai-copilot/type/report/useReportChats';

export const useReportChatMessages = (props) => {
  const { reportId, ...rest } = props;

  const { reportChatState, setReportChatState } = useChatWithDataContext();

  const {
    addChatOptimistically: addReportChatOptimistically,
    isChatInList: isReportChatInList,
    updateChatTitle: updateReportChatTitle
  } = useReportChats(reportId);

  return useChatMessages({
    ...rest,
    chatState: reportChatState,
    setChatState: setReportChatState,
    addChatOptimistically: addReportChatOptimistically,
    isChatInList: isReportChatInList,
    updateChatTitle: updateReportChatTitle
  });
};
