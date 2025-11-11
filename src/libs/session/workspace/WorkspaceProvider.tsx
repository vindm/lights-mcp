'use client';
import React, { ReactNode, createContext, useState } from 'react';
import type { Workspace } from '#/packages/workspace/types/Workspace';

interface WorkspaceContextType {
  workspaceId: Workspace['id'] | null;
  setWorkspaceId: (workspaceId: Workspace['id'] | null) => void;
  organizationId: string | null;
  setOrganizationId: (organizationId: string | null) => void;
}

export const WorkspaceContext = createContext<WorkspaceContextType>({
  workspaceId: null,
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setWorkspaceId: () => {},
  organizationId: null,
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setOrganizationId: () => {}
});

export type WorkspaceProviderProps = {
  children: ReactNode | ReactNode[];
  workspaceId?: Workspace['id'];
  organizationId?: string | null;
};

export const WorkspaceProvider: React.FC<WorkspaceProviderProps> = (props) => {
  const {
    children,
    workspaceId: initialWorkspaceId,
    organizationId: initialOrganizationId
  } = props;

  const [workspaceId, setWorkspaceId] = useState<Workspace['id'] | null>(
    initialWorkspaceId || null
  );

  const [organizationId, setOrganizationId] = useState<string | null>(
    initialOrganizationId || null
  );

  return (
    <WorkspaceContext.Provider
      value={{
        workspaceId,
        organizationId,
        setWorkspaceId,
        setOrganizationId
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};
