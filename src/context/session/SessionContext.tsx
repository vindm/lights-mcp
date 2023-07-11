import React, {ReactNode, useEffect} from "react";
import cognitoUserPool from "./cognitoUserPool.tsx";
import {cbWrapper} from "../../utils/cbWrapper.tsx";
import backendHttpClient from "../../api/backendHttpClient.tsx";
import {CognitoUserAttribute, CognitoUserSession} from "amazon-cognito-identity-js";
import {Workspace} from "../../types/Workspace.tsx";

interface SessionContextType {
    user: any | null;
    workspace: Workspace | null;
    setWorkspace: (workspace: Workspace) => void;
    setUser: (user: any) => void;
    setCognitoUser: (user: any) => void;
    setCognitoSession: (session: any) => void;
    cognitoSession: any | null;
    cognitoUser: any | null;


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

function getWorkspaceFromLocalStorage() {
    const item = localStorage.getItem("workspace")
    try {
        if (item) {
            return JSON.parse(item)
        }
    } catch (e) {
        return null
    }
    return null;
}

const SessionProvider: React.FC<{ children: ReactNode | ReactNode[] }> = ({children}) => {
    const [loading, setLoading] = React.useState<boolean>(false);
    const [user, setUser] = React.useState<any | null>(null);
    const [workspace, setWorkspace] = React.useState<any | null>(getWorkspaceFromLocalStorage())
    const [cognitoSession, setCognitoSession] = React.useState<any | null>(null);
    const [cognitoUser, setCognitoUser] = React.useState<any | null>(cognitoUserPool.getCurrentUser());


    useEffect(() => {
        (async function () {
            const cognitoUser = cognitoUserPool.getCurrentUser();
            if (cognitoUser) {
                const s = await cbWrapper<CognitoUserSession>(cognitoUser.getSession.bind(cognitoUser))
                if (s?.isValid()) {
                    backendHttpClient.addAuthentificationHeaders(cognitoUser)
                    setCognitoSession(s)
                    const attributes = cbWrapper<CognitoUserAttribute[]>(cognitoUser.getUserAttributes.bind(cognitoUser))
                    console.log(s, attributes)
                } else {
                    cognitoUser.signOut()
                }
            }
            setLoading(true)
        })()
    }, [])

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