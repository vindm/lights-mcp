'use client';
import React, { ReactNode, useEffect, useState } from 'react';
import { getWorkspaceFromLocalStorage } from '#/src/api/workspace';
import { Workspace } from '#/src/types/Workspace';
import { useAnalytics } from '#/src/app/analytics';
import { fetchUserAttributes } from 'aws-amplify/auth';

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
  const [workspace, setWorkspace] = React.useState<any | null>(null);
  const analytics = useAnalytics();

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
        if (workspace) {
          analytics.group(workspace.id, { name: workspace.name });
        }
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
        user,
        workspace,
        setWorkspace,
        setUser,
        temporaryCredentials,
        setTemporaryCredentials,
        cognitoSession: cognitoSession,
        cognitoUser,
        setCognitoSession,
        setCognitoUser
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};
export { SessionProvider };
