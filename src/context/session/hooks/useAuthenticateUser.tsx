import {
    AuthenticationDetails,
    CognitoUser,
    CognitoUserSession,
    CookieStorage
} from "amazon-cognito-identity-js";
import cognitoUserPool from "../cognitoUserPool.tsx";
import {useCallback} from "react";
import awsCognitoConfig from "../../../config/awsCognitoConfig.tsx";
import {useSetCognitoSession} from "./useSetCognitoSession.tsx";
import {useSetCognitoUser} from "./useSetCognitoUser.tsx";
import backendHttpClient from "../../../api/backendHttpClient.tsx";

interface AuthenticateUserRequest {
    username: string;
    password: string;
}

export default function useAuthenticateUser(): (req: AuthenticateUserRequest) => Promise<CognitoUserSession | undefined> {
    const setCognitoSession = useSetCognitoSession()
    const setCognitoUser = useSetCognitoUser()
    return useCallback((req: AuthenticateUserRequest) =>
            cognitoAuthenticateUser(req)
                .then((result: CognitoUserSession | undefined) => {
                    const cognitoUser = cognitoUserPool.getCurrentUser()!
                    cognitoUser.setSignInUserSession(result!)
                    console.log("here", cognitoUser)
                    //backendHttpClient.addAuthentificationHeaders(cognitoUser)
                    setCognitoSession(result)
                    setCognitoUser(cognitoUser)

                    return result
                })
        , [setCognitoSession])
}

export function cognitoAuthenticateUser(req: AuthenticateUserRequest): Promise<CognitoUserSession | undefined> {

    const {username, password} = req

    const cognitoUser = new CognitoUser({
        Username: username,
        Pool: cognitoUserPool,
        Storage: new CookieStorage(awsCognitoConfig.cookieStorageConfig)
    });
    const authenticationDetails = new AuthenticationDetails({
        Username: username,
        Password: password
    });
    return new Promise((resolve, reject) => {
        cognitoUser.authenticateUser(authenticationDetails, {
            onSuccess: (result) => {
                resolve(result)
            },
            onFailure: (err) => {
                reject(err)
            }
        })
    })
}