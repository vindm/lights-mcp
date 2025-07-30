import { useChatMessages } from '#/packages/ai-copilot/hooks/useChatMessages';
import { useChatWithDataContext } from '#/packages/ai-copilot/hooks/useChatWithDataContext';
import { useAdChats } from '#/packages/ai-copilot/type/ad/useAdChats';

export const useAdChatMessages = (props) => {
  const { adId, ...rest } = props;

  const { adChatState, setAdChatState } = useChatWithDataContext();

  const {
    addChatOptimistically: addAdChatOptimistically,
    isChatInList: isAdChatInList,
    updateChatTitle: updateAdChatTitle
  } = useAdChats(adId);

  return useChatMessages({
    ...rest,
    chatState: adChatState,
    setChatState: setAdChatState,
    addChatOptimistically: addAdChatOptimistically,
    isChatInList: isAdChatInList,
    updateChatTitle: updateAdChatTitle
  });
};
