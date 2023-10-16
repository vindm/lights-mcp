import CreateAccountRequest from "../types/CreateAccountRequest";
import {ISignUpResult} from "amazon-cognito-identity-js";
import {useCallback} from "react";
import {useSessionUser} from "./useSessionUser";
import backendHttpClient from "#/src/api/backendHttpClient";
import {Auth} from "aws-amplify";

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
    return Auth.signUp({
        username: data.email,
        password: data.password,
        attributes: {
            email: data.email, // optional
            given_name: firstName, // optional - E.164 number convention
            family_name: lastName
        },
    })
}


