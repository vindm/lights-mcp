'use client';
import React, { ReactNode, createContext, useState } from 'react';
import type { Workspace } from '#/packages/workspace/types/Workspace';

interface WorkspaceContextType {
  workspaceId: Workspace['id'] | null;
  setWorkspaceId: (workspaceId: Workspace['id'] | null) => void;
}

export const WorkspaceContext = createContext<WorkspaceContextType>({
  workspaceId: null,
  setWorkspaceId: (workspaceId) => {
    // eslint-disable-next-line no-console
    console.log(workspaceId);
  }
});

export type WorkspaceProviderProps = {
  children: ReactNode | ReactNode[];
  workspaceId?: Workspace['id'];
};

export const WorkspaceProvider: React.FC<WorkspaceProviderProps> = (props) => {
  const { children, workspaceId: initialWorkspaceId } = props;

  const [workspaceId, setWorkspaceId] = useState<Workspace['id'] | null>(
    initialWorkspaceId || null
  );

  return (
    <WorkspaceContext.Provider
      value={{
        workspaceId,
        setWorkspaceId
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};
