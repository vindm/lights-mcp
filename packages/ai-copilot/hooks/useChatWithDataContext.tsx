import { useContext } from 'react';
import { ChatWithDataContext } from '#/packages/ai-copilot/components/ChatWithDataContext';

export const useChatWithDataContext = () => {
  const context = useContext(ChatWithDataContext);
  if (context === undefined) {
    throw new Error('useChatWithDataContext must be used within a ChatWithDataProvider');
  }
  return context;
};
