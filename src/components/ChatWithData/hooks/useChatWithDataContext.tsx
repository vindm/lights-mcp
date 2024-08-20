import { useContext } from 'react';
import { ChatWithDataContext } from '#/src/components/ChatWithData/ChatWithDataContext';

export const useChatWithDataContext = () => {
  const context = useContext(ChatWithDataContext);
  if (context === undefined) {
    throw new Error('useChatWithDataContext must be used within a ChatWithDataProvider');
  }
  return context;
};
