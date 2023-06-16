import {CognitoUser, CognitoUserSession, CookieStorage} from "amazon-cognito-identity-js";
import {useSessionUser} from "./useSessionUser.tsx";
import {useCallback} from "react";
import cognitoUserPool from "../cognitoUserPool.tsx";
import awsCognitoConfig from "../../../config/awsCognitoConfig.tsx";

export default function useCognitoConfirmUserResend(): () => Promise<any > {
    const user = useSessionUser()[0];
    return useCallback(
        () =>
            cognitoConfirmUserResend(user.username)
        , [user])
}

export function cognitoConfirmUserResend(username: string): Promise<any> {


    const cognitoUser = new CognitoUser({
        Username: username,
        Pool: cognitoUserPool,
        Storage: new CookieStorage(awsCognitoConfig.cookieStorageConfig)
    });
    return new Promise((resolve, reject) => {
        cognitoUser.resendConfirmationCode( function (err, result) {
            if (err) {
                reject(err)
            } else {
                resolve(result)
            }
        });
    })

}