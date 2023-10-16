"use client"

import AuthenticationLayout from "#/src/components/AuthenticationLayout";
import {useEffect} from "react";
import {useAcceptInvite, useGetInvite} from "#/src/api/invite";
import {useRouter} from "next/navigation";
import {useCognitoUser} from "#/src/context/session/hooks/useCognitoUser";

export default function Page(props) {
    const uuid = props.params.uuid

    const {data, isLoading, isSuccess} = useGetInvite(uuid)
    const router = useRouter()
    const cognitoUser = useCognitoUser()
    const acceptInvite = useAcceptInvite()
    useEffect(() => {
        if (isSuccess) {
            // check if user is logged in
            if (cognitoUser) {
                acceptInvite.mutateAsync(uuid)
                    .then(() => {
                        router.push("/")
                    })
            } else {
                // user not logged in,
                if (data.existingUser) {
                    return router.replace(`/invite/${uuid}/login`)
                } else {
                    return router.replace(`/invite/${uuid}/signup`)
                }
            }

        }

    }, [isSuccess, data, cognitoUser]);

    return <AuthenticationLayout>
        Fetching invite...
    </AuthenticationLayout>

}

