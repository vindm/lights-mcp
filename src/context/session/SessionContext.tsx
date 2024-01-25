'use client';
import React, { ReactNode, useEffect, useState } from 'react';
import { fetchUserAttributes } from 'aws-amplify/auth';
import { getWorkspaceFromLocalStorage } from '#/src/api/workspace';
import { Workspace } from '#/src/types/Workspace';
import { useAnalytics } from '#/src/app/analytics';

interface SessionContextType {
  loading?: boolean;
  workspace: Workspace | null;
  setWorkspace: (workspace: Workspace | null) => void;
}

export const SessionContext = React.createContext<SessionContextType | null>({
  loading: true,
  workspace: null,
  setWorkspace: (workspace) => {
    console.log(workspace);
  }
});

const SessionProvider: React.FC<{
  children: ReactNode | ReactNode[];
}> = (props) => {
  const { children } = props;
  const [workspace, _setWorkspace] = React.useState<any | null>(null);
  const analytics = useAnalytics();

  const setWorkspace = (workspace: Workspace | null) => {
    _setWorkspace(workspace);
    if (workspace) {
      analytics.group(workspace.id, { name: workspace.name, website: workspace.website });
      localStorage.setItem('workspaceId', workspace.id);
    }
  };

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async function () {
      // set authentication header
      try {
        const userAttributes = await fetchUserAttributes();
        analytics.identify(userAttributes.sub, {
          lastName: userAttributes.family_name,
          firstName: userAttributes.given_name,
          email: userAttributes.email
        });
        const workspace = await getWorkspaceFromLocalStorage();
        setWorkspace(workspace);
      } catch (e) {
        console.log(e);
      }

      setLoading(false);
    })();
  }, []);

  return (
    <SessionContext.Provider
      value={{
        loading,
        workspace,
        setWorkspace
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};
export { SessionProvider };
