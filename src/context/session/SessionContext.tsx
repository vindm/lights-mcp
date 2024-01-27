'use client';
import React, { ReactNode, useState } from 'react';
import cookie from 'js-cookie';
import type { Workspace } from '#/src/types/Workspace';

interface SessionContextType {
  workspaceId: Workspace['id'] | null;
  setWorkspaceId: (workspaceId: Workspace['id'] | null) => void;
}

export const SessionContext = React.createContext<SessionContextType>({
  workspaceId: null,
  setWorkspaceId: (workspaceId) => {
    console.log(workspaceId);
  }
});

const SessionProvider: React.FC<{
  children: ReactNode | ReactNode[];
  session?: { workspace: Workspace };
}> = (props) => {
  const { children, session } = props;
  const { workspace } = session || {};

  const [workspaceId, _setWorkspaceId] = useState<Workspace['id'] | null>(workspace?.id || null);

  const setWorkspaceId = (workspaceId: Workspace['id'] | null) => {
    _setWorkspaceId(workspaceId);

    if (workspaceId) {
      cookie.set('workspaceId', workspaceId);
    } else {
      cookie.remove('workspaceId');
    }
  };

  return (
    <SessionContext.Provider
      value={{
        workspaceId,
        setWorkspaceId
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};
export { SessionProvider };
