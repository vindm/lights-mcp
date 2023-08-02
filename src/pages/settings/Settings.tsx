import {Navigate, Outlet} from "react-router-dom";
import {useCognitoSession} from "../../context/session/hooks/useCognitoSession.tsx";
import {useCognitoUser} from "../../context/session/hooks/useCognitoUser.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import SelectWorkspaceScreen from "../../components/ApplicationScreen/SelectWorkspaceScreen.tsx";
import SettingsShell from "../../components/SettingsShell.tsx";

export default function Settings() {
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
            <Outlet/>
        </SettingsShell>
    )
}