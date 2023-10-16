import {AuthenticationDetails, CognitoUser, CognitoUserSession} from "amazon-cognito-identity-js";
import cognitoUserPool from "../cognitoUserPool";
import {useCallback} from "react";
import {useSetCognitoSession} from "./useSetCognitoSession";
import {useSetCognitoUser} from "./useSetCognitoUser";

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