'use client'
import {useCognitoSession} from "../../context/session/hooks/useCognitoSession";
import {useCognitoUser} from "../../context/session/hooks/useCognitoUser";
import ApplicationShell from "../../components/ApplicationShell/ApplicationShell";
import {useWorkspace} from "../../context/session/hooks/useWorkspace";
import {useEffect, useState} from "react";
import SelectWorkspaceScreen from "../../components/ApplicationScreen/SelectWorkspaceScreen";
import ReconnectAdAccountsScreen from "../../components/ApplicationScreen/ReconnectAdAccountsScreen";
import Navigate from "../../components/Navigate";

export default function Layout(props) {
    const cognitoUser = useCognitoUser()
    const cognitoSession = useCognitoSession()
    const fbAccount = useGetFacebookAccount()
    const [reconnectFb, setReconnectFb] = useState<boolean | undefined>(undefined)
    const [workspace] = useWorkspace()

    useEffect(() => {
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
    if (!cognitoSession || reconnectFb === undefined) {
        return <div/>
    }

    if (!workspace) {
        return <SelectWorkspaceScreen/>
    }

    if (reconnectFb) {
        return <ReconnectAdAccountsScreen/>
    }


    return (
        <ApplicationShell>
            {props.children}
        </ApplicationShell>
    )
}

function useGetFacebookAccount() {
    const workspace = useWorkspace()[0]
    const facebookAdAccount = workspace?.adsAccount?.find((adAccount) => adAccount.type === "META")
    return facebookAdAccount
}