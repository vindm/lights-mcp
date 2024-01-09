'use client';
import React, { ReactNode, useEffect, useState } from 'react';
import { CognitoUser, CognitoUserSession } from 'amazon-cognito-identity-js';
import { getWorkspaceFromLocalStorage } from '#/src/api/workspace';
import { Workspace } from '#/src/types/Workspace';
import { Auth } from 'aws-amplify';
import { useAnalytics } from '#/src/app/analytics';

export interface Credentials {
  email: string;
  password: string;
}

interface SessionContextType {
  loading?: boolean;
  user: any | null;
  workspace: Workspace | null;
  setWorkspace: (workspace: Workspace) => void;
  setUser: (user: any) => void;
  setCognitoUser: (user: any) => void;
  setCognitoSession: (session: any) => void;
  setTemporaryCredentials: (v: Credentials | null) => void;
  temporaryCredentials: Credentials | null;
  cognitoSession: CognitoUserSession | null;
  cognitoUser: CognitoUser | null;
}

export const SessionContext = React.createContext<SessionContextType | null>({
  user: null,
  loading: true,
  workspace: null,
  temporaryCredentials: null,
  setWorkspace: (workspace) => {
    console.log(workspace);
  },
  setUser: (user) => {
    console.log(user);
  },
  setTemporaryCredentials: (v) => null,
  cognitoUser: null,
  setCognitoUser: (user) => {
    console.log(user);
  },
  setCognitoSession: (user) => {
    console.log(user);
  },
  cognitoSession: null
});

const SessionProvider: React.FC<{
  children: ReactNode | ReactNode[];
}> = (props) => {
  const { children } = props;
  const [user, setUser] = React.useState<any | null>(null);
  const [workspace, setWorkspace] = React.useState<any | null>(null);
  const [cognitoSession, setCognitoSession] = React.useState<any | null | undefined>(undefined);
  const [cognitoUser, setCognitoUser] = React.useState<any | null | undefined>(undefined);
  const [temporaryCredentials, setTemporaryCredentials] = React.useState<{
    email: string;
    password: string;
  } | null>(null);
  const analytics = useAnalytics();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async function () {
      // set authentication header
      const cognitoUser = await Auth.currentUserPoolUser().catch(() => null);
      const s = await Auth.currentSession().catch(() => null);
      if (s?.isValid()) {
        setCognitoUser(cognitoUser);
        setCognitoSession(s);
        const userAttributes = await Auth.currentUserInfo();
        analytics.identify(userAttributes.attributes.sub, {
          lastName: userAttributes.attributes.family_name,
          firstName: userAttributes.attributes.given_name,
          email: userAttributes.attributes.email
        });
        //const attributes = cbWrapper<CognitoUserAttribute[]>(cognitoUser.getUserAttributes.bind(cognitoUser))
        const workspace = await getWorkspaceFromLocalStorage();
        if (workspace) {
          setWorkspace(workspace);
          analytics.group(workspace.id, { name: workspace.name });
        }
      } else {
        await Auth.signOut();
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
