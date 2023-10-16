import {useCognitoUser} from "./useCognitoUser";
import {useCallback} from "react";
import {useSetCognitoUser} from "./useSetCognitoUser";
import {useSetCognitoSession} from "./useSetCognitoSession";
import {Auth} from "aws-amplify";

export function useCognitoLogout(){
    const cognitoUser = useCognitoUser();
    const setCognitoUser = useSetCognitoUser();
    const setCognitoSession = useSetCognitoSession();
    return useCallback(()=>{
        Auth.signOut()
        setCognitoSession(null);
        setCognitoUser(null);
    }, [cognitoUser])
}