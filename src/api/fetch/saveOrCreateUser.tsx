import environmentConfig from "#/src/config/environmentConfig";
import backendConfig from "#/src/config/environmentConfig";
import {Amplify, Auth} from "aws-amplify";
import amplifyConfig from "#/src/config/amplifyConfig";

Amplify.configure({...amplifyConfig, ssr: true})

async function enhancedOptions(options: RequestInit): Promise<RequestInit> {
    const session = await Auth.currentSession()

    if (session) {
        if (backendConfig.isProduction) {
            return {
                ...options,
                headers: {
                    ...options.headers,
                    'Content-Type': 'application/json',
                    'cognito-access-token': session.getAccessToken().getJwtToken(),
                    'cognito-id-token': session.getIdToken().getJwtToken()
                }
            }
        } else {
            const user = await Auth.currentUserInfo()
            console.log(user);
            return {
                ...options,
                headers: {
                    ...options.headers,
                    'Content-Type': 'application/json',
                    'cognito-sub': user.attributes.sub
                }
            }
        }
    }
    return options


}

async function backendFetch(relativeUrl: string, options: RequestInit) {

    const o = await enhancedOptions(options)
    const resp = await fetch(environmentConfig.backendBaseUrl + "/" + relativeUrl, o)
    return resp.json()
}

type SaveOrCreateUserProps = {
    id: string;
}

export async function saveOrCreateUser(props: SaveOrCreateUserProps) {
    const resp = await backendFetch(`user/me?id=${props.id}`, {method: "GET"})
    if (!resp.user) {
        return await backendFetch(`user/me`, {method: "POST", body: JSON.stringify(props)})
    } else {
        return resp.user
    }
}