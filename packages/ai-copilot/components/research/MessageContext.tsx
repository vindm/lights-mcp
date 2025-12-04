import React, { useMemo } from 'react';
import { IChatMessage } from '#/packages/ai-copilot/types';

export type Artifact = {
  id: string;
  title?: string;
  summary?: string;
  result?: {
    isError?: boolean;
    result?: any;
  };
};

export const MessageContext = React.createContext<{
  message: IChatMessage;
  artifactsMap: Map<string, Artifact>;
}>(null);

export const MessageContextProvider = ({ children, message }) => {
  const artifactsMap = useMemo(() => {
    return new Map<string, Artifact>(
      (message?.artifacts || []).filter(Boolean).map((art) => [art.id, art])
    );
  }, [message]);

  const finalValue = {
    message,
    artifactsMap
  };

  return <MessageContext.Provider value={finalValue}>{children}</MessageContext.Provider>;
};
