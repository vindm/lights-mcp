import CreateAccountRequest from "../types/CreateAccountRequest";
import { ISignUpResult } from "amazon-cognito-identity-js";
import { useCallback } from "react";
import { useSessionUser } from "./useSessionUser";
import { Auth } from "aws-amplify";
import { useAnalytics } from "#/src/app/analytics";

export function useCreateAccount(): (data: CreateAccountRequest) => Promise<ISignUpResult | undefined> {
  const setUser = useSessionUser()[1]
  const analytics = useAnalytics()
  return useCallback(async (data: CreateAccountRequest) => {
    const [firstName, ...lastNameParts] = data.name.split(" ");
    const lastName = lastNameParts.join(" ");
    const result = await createAccount({
      firstName,
      lastName,
      email: data.email,
      password: data.password
    });

    if (result?.userSub) {
      analytics.identify(result.userSub, {
        lastName: lastName,
        firstName: firstName,
        email: data.email
      })
    }

    //const authenticatedUser = await cognitoAuthenticateUser(data.email, data.password)


    if (result) {
      /* TODO Replace this with Cognito Lambda*/
      setUser({...result.user, password: data.password})
      return result;
    }
    throw Error("Result was empty - should not happen")
    //navigation("/home")
  }, [])
}

function createAccount(data: {
  firstName: string,
  lastName: string,
  email: string,
  password: string
}): Promise<ISignUpResult | undefined> {
  return Auth.signUp({
    username: data.email,
    password: data.password,
    attributes: {
      email: data.email, // optional
      given_name: data.firstName, // optional - E.164 number convention
      family_name: data.lastName
    },
  })
}


