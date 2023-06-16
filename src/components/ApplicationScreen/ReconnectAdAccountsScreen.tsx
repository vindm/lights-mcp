import AuthenticationLayout from "../AuthenticationLayout.tsx";
import {classNames} from "../../utils/classNames.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import metaIcon from "../../assets/meta.svg";
import tiktokIcon from "../../assets/tiktok.svg";
import {useMutation} from "@tanstack/react-query";
import {reauthenticateAdAccount} from "../../api/workspace.tsx";
import {useEffect, useState} from "react";

declare const FB: any;

const fbGetLoginStatus = () => {
    return new Promise((res, rej) => FB.getLoginStatus((resp: any) => {
        console.log(resp)
        if (resp.status === "connected") {
            res(resp)
        } else {
            rej(resp)
        }
    }))
}


const fbLogin = () => {
    return new Promise((res, rej) => FB.login((resp: any) => {
        if (resp.status === "connected") {
            res(resp)
        } else {
            rej(resp)
        }
    }))
}
export default function ReconnectAdAccountsScreen(props) {
    const [workspace, setWorkspace] = useWorkspace()

    // first try to login with facebook
    const fbAccount = useGetFacebookAccount()
    const [automaticReconnectFbCompleted, setAutomaticReconnectFbCompleted]
        = useState<boolean>(false)
    useEffect(() => {
        if (fbAccount?.expiredSession) {
            // TODO: check if you are admin of the account.
            fbGetLoginStatus().then((resp) => {
                /*
                {
    "authResponse": {
        "accessToken": "EAACqZCxIfCg0BAF3VZCf6UyrRmZB0vG7mDbjZBPeEjZAG5ZCnJ1rX2sDYGhaYlLGDoGEBQdJXklRHG7gZB4YOoBEeeZCoZAoVSYizSdLcUZA6SKWJx8Cy8cWQKTDM9hSFzgFsJQgbUq3ZBM3anbeUkH10LpWi4iEtNtQfFNX0bdWNHZA8fSfSzDYaPvp",
        "userID": "10159108634866436",
        "expiresIn": 4966797,
        "signedRequest": "8qGNnaY05l-xottnL2C2pyjtb-XtMtHQwkpiRYYab9E.eyJ1c2VyX2lkIjoiMTAxNTkxMDg2MzQ4NjY0MzYiLCJjb2RlIjoiQVFBTlFrcVQxcUJOVUtJSmZHOUhPOXM1ajljTC02T1N4U0dkUTFJMEYwQllzRHl2VzhiVXBhX0pJaGd6ZnNjSXFhbXBHZ2EwUWVOSEp4ZGFkanlaaWxuVVppaENoNWJMOVl0djJkU3VuQ3RsaW5ZZTFhclBaVjdoWFc5T25sdm1FVnhBNnRtMHQzY3FKUy1QM05zZUJaRDA4Rm9HdlBNWEFDbjZFS3BpbHgxTXVlMmJ6RmtuclpwdUpIMDh1OTB3a1dzTzhHTUhnZlhEb01lU2lia2drMHBERnFIR2puRlVuVmZOem9hU19lUng2WUg4ZjNtN21uX2VnWGE0cm5NazRnZUZGZG5paFBLNExVUnlBdGJ2TVhUMGxWOUEzM0xyYmZSOHRDaFM0Y1RQZUxvTnpvWjlWX3U5YV9sa2sxUGFYMzAiLCJvYXV0aF90b2tlbiI6IkVBQUNxWkN4SWZDZzBCQUYzVlpDZjZVeXJSbVpCMHZHN21EYmpaQlBlRWpaQUc1WkNuSjFyWDJzRFlHaGFZbExHRG9HRUJRZEpYa2xSSEc3Z1pCNFlPb0JFZWVaQ29aQW9WU1lpelNkTGNVWkE2U0tXSng4Q3k4Y1dRS1RETTloU0Z6Z0ZzSlFnYlVxM1pCTTNhbmJlVWtIMTBMcFdpNGlFdE50UWZGTlgwYmRXTkhaQThmU2ZTekRZYVB2cCIsImFsZ29yaXRobSI6IkhNQUMtU0hBMjU2IiwiaXNzdWVkX2F0IjoxNjg2NzMxODQ2fQ",
        "graphDomain": "facebook",
        "data_access_expiration_time": 1694290697
    },
    "status": "connected"
}
                 */
                // update ad account with new access token
                return reauthenticateAdAccount({
                    workspaceId: workspace.id,
                    type: "FACEBOOK",
                    accessToken: resp.authResponse.accessToken
                })
                    .then((workspace) => {
                        setWorkspace(workspace)
                    });
            }).catch((err) => {
                console.error(err)
                // navigate to login
                setAutomaticReconnectFbCompleted(true)
            })
        }
    }, [fbAccount])


    const reauthenticate = useMutation({
        mutationFn: async (type) => {
            const response: any = await fbLogin()
            await reauthenticateAdAccount({workspaceId: workspace.id, type, accessToken: response.authResponse.accessToken})
        },
        onSuccess: (workspace) => {
            setWorkspace(workspace)
        }
    })
    const adAccounts = [
        {name: 'Meta', key: "FACEBOOK", icon: metaIcon,},
        {name: 'Tiktok', key: "TIKTOK", icon: tiktokIcon},
    ]
    if(!automaticReconnectFbCompleted) {
        return <AuthenticationLayout
            header="Reconnect with your ad accounts"
            description="Your ad account have an expired session, and we need to reconnect"
        >
            Automatic reauthenticating...
        </AuthenticationLayout>

    }
    return <AuthenticationLayout
        header="Reconnect with your ad accounts"
        description="Your ad account have an expired session, and we need to reconnect"
    >
        <ul role="list" className="ml-1 w-full">
            {workspace.adsAccount.map((item) => {
                const adAccountProperty = adAccounts.find(it => it.key == item.type)!
                return <li key={item.name}
                           className={classNames("w-full")}>
                    <div
                        onClick={item.onClick}
                        className={classNames(
                            item.current ? 'bg-gray-50 text-indigo-600' : 'text-gray-700 ',
                            'w-full group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold'
                        )}
                    >
                        <img
                            src={adAccountProperty.icon}
                            className={classNames(
                                item.current ? 'text-indigo-600' : 'text-gray-400 group-hover:text-indigo-600',
                                'h-6 w-6 shrink-0'
                            )}
                            aria-hidden="true"
                        />
                        {adAccountProperty.name}
                        {item.expiredSession && <span className="text-red-600">(Expired session)</span>}
                        {item.expiredSession ? (
                            <button
                                className="hover:text-indigo-600 hover:bg-gray-50 ml-auto w-9 min-w-max whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-center text-xs font-medium leading-5 text-gray-600 ring-1 ring-inset ring-gray-200"
                                aria-hidden="true"
                                onClick={() => reauthenticate.mutate(item.type)}
                            >
                                Re-authenticate
                            </button>
                        ) : null}
                    </div>
                </li>
            })}
        </ul>

    </AuthenticationLayout>
}

function useGetFacebookAccount() {
    const workspace = useWorkspace()[0]
    const facebookAdAccount = workspace?.adsAccount?.find((adAccount) => adAccount.type === "FACEBOOK")
    return facebookAdAccount
}