import CreateAccountRequest from "../types/CreateAccountRequest.tsx";
import cognitoUserPool from "../cognitoUserPool.tsx";
import {CognitoUserAttribute, ISignUpResult} from "amazon-cognito-identity-js";
import {useCallback} from "react";
import {useSessionUser} from "./useSessionUser.tsx";
import backendHttpClient from "../../../api/backendHttpClient.tsx";

export function useCreateAccount(): (data: CreateAccountRequest) => Promise<ISignUpResult | undefined> {
    const setUser = useSessionUser()[1]
    return useCallback(async (data: CreateAccountRequest) => {
        const result = await createAccount(data);

        //const authenticatedUser = await cognitoAuthenticateUser(data.email, data.password)

        if(result) {
            /* TODO Replace this with Cognito Lambda*/
            const [firstName, ...lastNameParts] = data.name.split(" ");
            const lastName = lastNameParts.join(" ");
            await backendHttpClient.post("/user/me", {...data, firstName, lastName, id: result.userSub})
            setUser({...result.user, password: data.password})
            console.log(result)
            return result;
        }
        throw Error("Result was empty - should not happen")
        //navigation("/home")
    }, [])
}

function createAccount(data: CreateAccountRequest): Promise<ISignUpResult | undefined> {
    const [firstName, ...lastNameParts] = data.name.split(" ");
    const lastName = lastNameParts.join(" ");

    const userAttributes = [
        new CognitoUserAttribute({Name: "email", Value: data.email}),
        new CognitoUserAttribute({Name: "given_name", Value: firstName}),
        new CognitoUserAttribute({Name: "family_name", Value: lastName})

    ]

    return cognitoUserPoolSignup(
        data.email,
        data.password,
        userAttributes,
        []
    )
}


function cognitoUserPoolSignup(username: string, password: string, userAttributes: CognitoUserAttribute[], validationData: CognitoUserAttribute[]): Promise<ISignUpResult | undefined> {
    console.log(validationData)

    return new Promise((resolve, reject) => {
        cognitoUserPool.signUp(username, password, userAttributes, [], (err, result) => {
            if (err) {
                reject(err)
            } else {
                resolve(result)
            }
        })
    })
}

