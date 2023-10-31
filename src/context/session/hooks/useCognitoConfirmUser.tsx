import {CognitoUserSession} from "amazon-cognito-identity-js";
import {useCallback, useState} from "react";
import {useSessionUser} from "./useSessionUser";
import {Auth} from "aws-amplify";
import {useSetCognitoUser} from "#/src/context/session/hooks/useSetCognitoUser";
import {useSetCognitoSession} from "#/src/context/session/hooks/useSetCognitoSession";

export default function useCognitoConfirmUser(): (code: string) => Promise<CognitoUserSession|undefined > {
    const user = useSessionUser()[0];
    const setCognitoUser = useSetCognitoUser()
    const setSession = useSetCognitoSession()
    return useCallback(
        (code: string) =>
            Auth.confirmSignUp(user.username, code)
                .then(async () => {
                    setCognitoUser(await Auth.signIn({username: user.username, password: user.password}));
                    const session = await Auth.currentSession()
                    setSession(session)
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

