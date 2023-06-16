import {Navigate, Outlet} from "react-router-dom";
import {useCognitoSession} from "../../context/session/hooks/useCognitoSession.tsx";
import {useCognitoUser} from "../../context/session/hooks/useCognitoUser.tsx";

export default function Authentication() {
    const cognitoUser = useCognitoUser()
    const cognitoSession = useCognitoSession()
    if (cognitoUser == null) {
        return <Outlet/>
    }
    if(cognitoSession == null){
        return <div>Loading...</div>
    }
    return (
        <Navigate to="/home"/>
    )
}