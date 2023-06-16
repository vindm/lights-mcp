import {useCognitoUser} from "./useCognitoUser.tsx";
import {useCallback} from "react";
import {useSetCognitoUser} from "./useSetCognitoUser.tsx";
import {useSetCognitoSession} from "./useSetCognitoSession.tsx";

export function useCognitoLogout(){
    const cognitoUser = useCognitoUser();
    const setCognitoUser = useSetCognitoUser();
    const setCognitoSession = useSetCognitoSession();
    return useCallback(()=>{
        cognitoUser.signOut();
        setCognitoSession(null);
        setCognitoUser(null);
    }, [cognitoUser])
}