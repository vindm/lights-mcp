import {CognitoUser, CookieStorage} from "amazon-cognito-identity-js";
import cognitoUserPool from "../cognitoUserPool.tsx";
import {useCallback} from "react";
import awsCognitoConfig from "../../../config/awsCognitoConfig.tsx";


export function useCognitoForgotPassword(): (username: string) => Promise<any> {
    return useCallback(
        (username: string) =>
            cognitoForgotPassword(username)
        , [])
}

export function useCognitoConfirmPassword(): (req: ConfirmPasswordRequest) => Promise<any> {
    return useCallback(
        (req: ConfirmPasswordRequest) =>
            cognitoConfirmPassword(req)
        , [])
}

export function cognitoForgotPassword(username: string): Promise<any> {

    const cognitoUser = new CognitoUser({
        Username: username,
        Pool: cognitoUserPool,
        Storage: new CookieStorage(awsCognitoConfig.cookieStorageConfig)
    });
    return new Promise((resolve, reject) => {
        cognitoUser.forgotPassword({
            onSuccess: data => resolve(data),
            onFailure: (err) => reject(err)
        });
    })
}


export interface ConfirmPasswordRequest {
    username: string;
    code: string;
    newPassword: string;
}

export function cognitoConfirmPassword(req: ConfirmPasswordRequest): Promise<any> {

    const cognitoUser = new CognitoUser({
        Username: req.username,
        Pool: cognitoUserPool,
        Storage: new CookieStorage(awsCognitoConfig.cookieStorageConfig)
    });
    return new Promise((resolve, reject) => {
        cognitoUser.confirmPassword(req.code, req.newPassword, {
            onSuccess: data => resolve(data),
            onFailure: (err) => reject(err)
        });
    })
}