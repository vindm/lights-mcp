import React, { useMemo } from 'react';
import { IChatMessage } from '#/packages/ai-copilot/types';

type Artifact = {
  id: string;
};

export const MessageContext = React.createContext<{
  message: IChatMessage;
  artifactsMap: Map<string, Artifact>;
}>(null);

export const MessageContextProvider = ({ children, message }) => {
  const artifactsMap = useMemo(() => {
    return new Map<string, Artifact>(
      (message?.tasks || [])
        .map((task) => task.artifacts)
        .flat()
        .filter(Boolean)
        .map((art) => [art.id, art])
    );
  }, [message]);

  const finalValue = {
    message,
    artifactsMap
  };

  return <MessageContext.Provider value={finalValue}>{children}</MessageContext.Provider>;
};
