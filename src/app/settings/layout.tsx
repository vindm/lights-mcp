'use client'
import {useCognitoSession} from "../../context/session/hooks/useCognitoSession";
import {useCognitoUser} from "../../context/session/hooks/useCognitoUser";
import {useWorkspace} from "../../context/session/hooks/useWorkspace";
import SelectWorkspaceScreen from "../../components/ApplicationScreen/SelectWorkspaceScreen";
import SettingsShell from "../../components/SettingsShell";
import Navigate from "#/src/components/Navigate";

export default function Layout(props) {
    const cognitoUser = useCognitoUser()
    const cognitoSession = useCognitoSession()
    const [workspace] = useWorkspace()

    if (!cognitoUser) {
        return <Navigate to="/login"/>
    }
    if (!cognitoSession) {
        return <div>Loading...</div>
    }

    if (!workspace) {
        return <SelectWorkspaceScreen/>
    }

    return (
        <SettingsShell>
            {props.children}
        </SettingsShell>
    )
}