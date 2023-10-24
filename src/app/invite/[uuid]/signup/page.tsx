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

    const header = <span className="flex justify-center items-center gap-1">
        <span>Accept <span className="text-primary-light-4">Superads</span></span>
        <div
            className="text-sm px-2 py-1 inline-block border text-primary-light-6 border-primary-light-6 rounded-xl bg-primary-light-2">beta</div>
        invite and join {data?.workspace.name}
        </span>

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
        <AuthenticationLayout header={header}>
            <SignupForm onSuccess={onSuccess} nextUrl={nextUrl}/>
        </AuthenticationLayout>

    )
}

