"use client"
import {useEffect, useState} from "react";
import Navigate from "#/src/components/Navigate";
import {Hub} from "aws-amplify";

export default function Page() {
    const [user, setUser] = useState<any>()
    const [customState, setCustomState] = useState<{ nextUrl?: string }>()
    useEffect(() => {
        const unsubscribe = Hub.listen("auth", ({payload: {event, data}}) => {
            switch (event) {
                case "customOAuthState":
                    setCustomState(JSON.parse(data));
            }
        });
        return unsubscribe;
    }, []);

    useEffect(() => {
        if (customState) {
            fetch("/api/user/me").then(resp => {
                setUser(resp.json())
            })
        }

    }, [customState]);

    if (user) {
        return <Navigate to={customState?.nextUrl || "/"}/>
    }
    return <div>
    </div>

}
