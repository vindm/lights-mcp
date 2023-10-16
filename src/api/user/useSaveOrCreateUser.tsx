import {useQuery} from "@tanstack/react-query";
import {saveOrCreateUser} from "#/src/api/fetch/saveOrCreateUser";
import {AxiosError} from "axios";
import {Auth} from "aws-amplify";
import {useSetCognitoUser} from "#/src/context/session/hooks/useSetCognitoUser";
import cognitoUserPool from "#/src/context/session/cognitoUserPool";
import {useSetCognitoSession} from "#/src/context/session/hooks/useSetCognitoSession";

export function useSaveOrCreateUser() {
    const setCognitoUser = useSetCognitoUser()
    const setCognitoSession = useSetCognitoSession()
    return useQuery({
        queryKey: ['save-or-create'],
        queryFn: async () => {
            const cognitoUser = await Auth.currentUserInfo()
            // TODO: Move to backend, and fetch cognito-user from key
            const params = {
                firstName: cognitoUser.attributes.given_name,
                lastName: cognitoUser.attributes.family_name,
                email: cognitoUser.attributes.email,
                id: cognitoUser.attributes.sub,
            }
            return saveOrCreateUser(params).then(async () => {
                setCognitoUser(cognitoUserPool.getCurrentUser())
                setCognitoSession(await Auth.currentSession());
                return null
            })
        },
        retry: (failureCount: number, error: AxiosError) => {
            if (error.response?.status === 404) return false
            return failureCount < 3
        }
    })
}