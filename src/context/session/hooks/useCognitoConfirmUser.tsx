import {CognitoUserSession} from "amazon-cognito-identity-js";
import {useCallback, useState} from "react";
import {useSessionUser} from "./useSessionUser";
import {Auth} from "aws-amplify";
import {useSetCognitoUser} from "#/src/context/session/hooks/useSetCognitoUser";
import {useSetCognitoSession} from "#/src/context/session/hooks/useSetCognitoSession";
import {useTemporaryCredentials} from "#/src/context/session/hooks/useTemporaryCredentials";
import backendHttpClient from "#/src/api/backendHttpClient";

export default function useCognitoConfirmUser(email: string): (code: string) => Promise<CognitoUserSession | undefined> {
    const user = useSessionUser()[0];
    const temporaryCredentials = useTemporaryCredentials()[0]!
    const setCognitoUser = useSetCognitoUser()
    const setSession = useSetCognitoSession()
    return useCallback(
        (code: string) =>
            Auth.confirmSignUp(email, code)
                .then(async () => {
                    setCognitoUser(await Auth.signIn({username: temporaryCredentials.email, password: temporaryCredentials.password}));
                    const session = await Auth.currentSession()
                    setSession(session)
                    await backendHttpClient.get("/user/me")
                    return session
                })
        , [user])
}

export function useCognitoResendConfirm(email: string): [boolean, () => Promise<void>] {
    const [canSend, setCanSend] = useState(true)
    return [canSend, useCallback(
        () => Auth.resendSignUp(email).then(() => {
            setCanSend(false)
            setTimeout(() => {
                setCanSend(true)
            }, 10000)
        })
        , [])
    ]
}

