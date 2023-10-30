"use client"
import React, {ReactNode, useEffect} from "react";
import {cbWrapper} from "../../utils/cbWrapper";
import {CognitoUser, CognitoUserSession,} from "amazon-cognito-identity-js";
import {getWorkspaceFromLocalStorage} from "#/src/api/workspace";
import {Workspace} from "#/src/types/Workspace";
import {Auth} from "aws-amplify";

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


const SessionProvider: React.FC<{
    children: ReactNode | ReactNode[]
}> = (props) => {
    const {children} = props;
    const [user, setUser] = React.useState<any | null>(null);
    const [workspace, setWorkspace] = React.useState<any | null>(null)
    const [cognitoSession, setCognitoSession] = React.useState<any | null | undefined>(undefined);
    const [cognitoUser, setCognitoUser] = React.useState<any | null | undefined>(undefined);


    useEffect(() => {
        (async function () {
            // set authentication header
            const cognitoUser = await Auth.currentUserPoolUser().catch(() => null)
            setCognitoUser(cognitoUser)
            if (cognitoUser) {
                const s = await cbWrapper<CognitoUserSession>(cognitoUser.getSession.bind(cognitoUser))
                if (s?.isValid()) {
                    setCognitoSession(s)
                    //const attributes = cbWrapper<CognitoUserAttribute[]>(cognitoUser.getUserAttributes.bind(cognitoUser))
                    const workspace = await getWorkspaceFromLocalStorage()
                    if (workspace) {
                        setWorkspace(workspace)
                    }
                } else {
                    cognitoUser.signOut()
                }
            }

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