'use client'
import {useCognitoSession} from "../../context/session/hooks/useCognitoSession";
import {useCognitoUser} from "../../context/session/hooks/useCognitoUser";
import Navigate from "#/src/components/Navigate";

type LayoutProps = {
    children: React.ReactNode;
}
export default function Layout(props: LayoutProps) {
    const cognitoUser = useCognitoUser()
    const cognitoSession = useCognitoSession()
    if (cognitoUser == null) {
        return props.children
    }
    if(cognitoSession == null){
        return <div>Loading...</div>
    }
    return (
        <Navigate to="/"/>
    )
}