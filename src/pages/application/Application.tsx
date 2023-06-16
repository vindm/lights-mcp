import {Navigate, Outlet} from "react-router-dom";
import {useCognitoSession} from "../../context/session/hooks/useCognitoSession.tsx";
import {useCognitoUser} from "../../context/session/hooks/useCognitoUser.tsx";
import ApplicationShell from "../../components/ApplicationShell/ApplicationShell.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {useEffect, useState} from "react";
import SelectWorkspaceScreen from "../../components/ApplicationScreen/SelectWorkspaceScreen.tsx";
import ReconnectAdAccountsScreen from "../../components/ApplicationScreen/ReconnectAdAccountsScreen.tsx";

declare const FB: any;


export default function Application() {
    const cognitoUser = useCognitoUser()
    const cognitoSession = useCognitoSession()
    const fbAccount = useGetFacebookAccount()
    const [reconnectFb, setReconnectFb] = useState<boolean | undefined>(undefined)
    const [workspace] = useWorkspace()

    useEffect(() => {
        console.log(fbAccount)
        if (fbAccount?.expiredSession) {
            // TODO: check if you are admin of the account.

            setReconnectFb(true)

        } else {
            setReconnectFb(false)
        }
    }, [fbAccount])


    if (!cognitoUser) {
        return <Navigate to="/login"/>
    }
    if (!cognitoSession) {
        return <div>Loading...</div>
    }

    if (!workspace) {
        return <SelectWorkspaceScreen/>
    }

    if (reconnectFb === undefined) {
        return <div>Loading...</div>
    }

    if (reconnectFb) {
        return <ReconnectAdAccountsScreen/>
    }


    return (
        <ApplicationShell>
            <Outlet/>
        </ApplicationShell>
    )
}

function useGetFacebookAccount() {
    const workspace = useWorkspace()[0]
    const facebookAdAccount = workspace?.adsAccount?.find((adAccount) => adAccount.type === "FACEBOOK")
    return facebookAdAccount
}