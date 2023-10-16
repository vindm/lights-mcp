"use client"
import {ISignUpResult} from "amazon-cognito-identity-js";
import AuthenticationLayout from "../../../../components/AuthenticationLayout";
import {useRouter} from "next/navigation"
import {SignupForm} from "#/src/components/SignupForm";
import {useGetInvite} from "#/src/api/invite";

export default function Page(props) {

    const uuid = props.params.uuid
    const {data, isLoading, isSuccess} = useGetInvite(uuid)


    const navigate = useRouter()
    const nextUrl = `/invite/${uuid}`

    function onSuccess(result: ISignUpResult | undefined) {
        if (result?.userConfirmed) {
            navigate.replace(nextUrl)
        } else {
            navigate.replace(`/confirm?next=${nextUrl}`)
        }
    }

    if (isLoading) {
        return (
            <AuthenticationLayout>
                Fetching invite...
            </AuthenticationLayout>
        )
    }

    return (
        <AuthenticationLayout header={`Sign up to join ${data.workspace.name}`}>
            <SignupForm onSuccess={onSuccess} nextUrl={nextUrl}/>
        </AuthenticationLayout>

    )
}

