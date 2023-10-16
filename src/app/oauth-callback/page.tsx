'use client'
import {Hub} from "aws-amplify"
import {useEffect, useState} from "react";
import {useSaveOrCreateUser} from "#/src/api/user/useSaveOrCreateUser";
import Navigate from "#/src/components/Navigate";

export default function Page(props) {
    const [error, setError] = useState()
    const [customState, setCustomState] = useState<any>()
    useEffect(() => {
        const unsubscribe = Hub.listen("auth", ({payload: {event, data}}) => {
            console.log("e", event, data)
            switch (event) {
                case "customOAuthState":
                    setCustomState(JSON.parse(data));
            }
        });
        return unsubscribe;
    }, []);
    const saveOrCreateUser = useSaveOrCreateUser();

    if (saveOrCreateUser.isSuccess) {
        console.log("CS", customState)
        if (customState) {
            return <Navigate to={customState.nextUrl || "/"}/>
        }
        return <Navigate to={"/"}/>
    }
    //await saveOrCreateUser(user)
    return <div>Redirecting...</div>

}