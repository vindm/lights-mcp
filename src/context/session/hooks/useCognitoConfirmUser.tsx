import {AuthenticationDetails, CognitoUser, CognitoUserSession, CookieStorage} from "amazon-cognito-identity-js";
import cognitoUserPool from "../cognitoUserPool.tsx";
import {useCallback} from "react";
import {useSessionUser} from "./useSessionUser.tsx";
import useAuthenticateUser, {cognitoAuthenticateUser} from "./useAuthenticateUser.tsx";
import awsCognitoConfig from "../../../config/awsCognitoConfig.tsx";
import {useSetCognitoSession} from "./useSetCognitoSession.tsx";
import {useSetCognitoUser} from "./useSetCognitoUser.tsx";

interface ConfirmUserRequest {
    username: string;
    code: string;
}

export default function useCognitoConfirmUser(): (code: string) => Promise<CognitoUserSession|undefined > {
    const user = useSessionUser()[0];
    const cognitoAuthenticateUser = useAuthenticateUser()
    return useCallback(
        (code: string) =>
            cognitoConfirmUser({username: user.username, code})
                .then(()=>cognitoAuthenticateUser({username: user.username, password: user.password}))
        , [user])
}

export function cognitoConfirmUser(req: ConfirmUserRequest): Promise<any> {

    const {username, code} = req

    const cognitoUser = new CognitoUser({
        Username: username,
        Pool: cognitoUserPool,
        Storage: new CookieStorage(awsCognitoConfig.cookieStorageConfig)
    });
    return new Promise((resolve, reject) => {
        cognitoUser.confirmRegistration(code, true, function (err, result) {
            if (err) {
                reject(err)
            } else {
                resolve(result)
            }
        });
    })

}