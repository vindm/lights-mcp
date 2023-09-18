import React, {ReactNode, useEffect} from "react";
import cognitoUserPool from "./cognitoUserPool.tsx";
import {cbWrapper} from "../../utils/cbWrapper.tsx";
import backendHttpClient from "../../api/backendHttpClient.tsx";
import {
    CognitoUser,
    CognitoUserAttribute,
    CognitoUserSession,
    ICognitoUserData,
    ICognitoUserSessionData
} from "amazon-cognito-identity-js";
import {Workspace} from "../../types/Workspace.tsx";
import {getWorkspaceFromLocalStorage, useSetWorkspaceFromLocalStorageEffect} from "../../api/workspace.tsx";

interface SessionContextType {
    user: any | null;
    workspace: Workspace | null;
    setWorkspace: (workspace: Workspace) => void;
    setUser: (user: any) => void;
    setCognitoUser: (user: any) => void;
    setCognitoSession: (session: any) => void;
    cognitoSession: CognitoUserSession | null;
    cognitoUser: CognitoUser | null;


}

export const SessionContext = React.createContext<SessionContextType | null>({
    user: null,
    workspace: null,
    setWorkspace: (workspace) => {
        console.log(workspace)
    },
    setUser: (user) => {
        console.log(user)
    },
    cognitoUser: null,
    setCognitoUser: (user) => {
        console.log(user)
    },
    setCognitoSession: (user) => {
        console.log(user)
    },
    cognitoSession: null

});



const SessionProvider: React.FC<{ children: ReactNode | ReactNode[] }> = ({children}) => {
    const [user, setUser] = React.useState<any | null>(null);
    const [workspace, setWorkspace] = React.useState<any | null>(null)
    const [cognitoSession, setCognitoSession] = React.useState<any | null>(null);
    const [cognitoUser, setCognitoUser] = React.useState<any | null>(cognitoUserPool.getCurrentUser());



    useEffect(() => {
        (async function () {
            // set authentication header
            const cognitoUser = cognitoUserPool.getCurrentUser();
            if (cognitoUser) {
                const s = await cbWrapper<CognitoUserSession>(cognitoUser.getSession.bind(cognitoUser))
                if (s?.isValid()) {
                    setCognitoSession(s)
                    const attributes = cbWrapper<CognitoUserAttribute[]>(cognitoUser.getUserAttributes.bind(cognitoUser))
                    console.log(s, attributes)
                } else {
                    cognitoUser.signOut()
                }
            }

            // get workspace
        })()
    }, [])

    useSetWorkspaceFromLocalStorageEffect();

    return (
        <SessionContext.Provider value={{
            user,
            workspace,
            setWorkspace,
            setUser,
            cognitoSession: cognitoSession,
            cognitoUser,
            setCognitoSession,
            setCognitoUser
        }}>
            {children}
        </SessionContext.Provider>
    );
};
export {SessionProvider};