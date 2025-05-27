'use client';
import cookie from 'js-cookie';
import React, { ReactNode, createContext, useState } from 'react';
import type { Workspace } from '#/packages/workspace/types/Workspace';
import {
  workspaceBelongsToUserCookieName,
  workspaceCreatedAtCookieName,
  workspaceIdCookieName
} from '#/src/libs/session/consts';

interface WorkspaceContextType {
  workspaceId: Workspace['id'] | null;
  setWorkspaceId: (workspaceId: Workspace['id'] | null) => void;
  setWorkspaceCreatedAt: (workspaceCreatedAt: number | null) => void;
  setWorkspaceBelongsToUser: (workspaceBelongsToUser: boolean) => void;
}

export const WorkspaceContext = createContext<WorkspaceContextType>({
  workspaceId: null,
  setWorkspaceId: (workspaceId) => {
    // eslint-disable-next-line no-console
    console.log(workspaceId);
  },
  setWorkspaceCreatedAt: (workspaceCreatedAt: number | null) => {
    // eslint-disable-next-line no-console
    console.log(workspaceCreatedAt);
  },
  setWorkspaceBelongsToUser: (workspaceBelongsToUser: boolean | null) => {
    // eslint-disable-next-line no-console
    console.log(workspaceBelongsToUser);
  }
});

export type WorkspaceProviderProps = {
  children: ReactNode | ReactNode[];
  workspaceId?: Workspace['id'];
};

export const setWorkspaceIdCookie = (workspaceId: Workspace['id'] | null) => {
  if (workspaceId) {
    cookie.set(workspaceIdCookieName, workspaceId);
  } else {
    cookie.remove(workspaceIdCookieName);
  }
};

export const setWorkspaceCreatedAtCookie = (workspaceCreatedAt: number | null) => {
  if (workspaceCreatedAt) {
    cookie.set(workspaceCreatedAtCookieName, workspaceCreatedAt.toString());
  } else {
    cookie.remove(workspaceCreatedAtCookieName);
  }
};

export const setWorkspaceBelongsToUserCookie = (workspaceBelongsToUser: boolean) => {
  cookie.set(workspaceBelongsToUserCookieName, workspaceBelongsToUser ? '1' : '0');
};

export const WorkspaceProvider: React.FC<WorkspaceProviderProps> = (props) => {
  const { children, workspaceId: initialWorkspaceId } = props;

  const [workspaceId, _setWorkspaceId] = useState<Workspace['id'] | null>(
    initialWorkspaceId || null
  );

  const setWorkspaceId = (workspaceId: Workspace['id'] | null) => {
    setWorkspaceIdCookie(workspaceId);
    _setWorkspaceId(workspaceId);
  };

  return (
    <WorkspaceContext.Provider
      value={{
        workspaceId,
        setWorkspaceId,
        setWorkspaceCreatedAt: setWorkspaceCreatedAtCookie,
        setWorkspaceBelongsToUser: setWorkspaceBelongsToUserCookie
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};
