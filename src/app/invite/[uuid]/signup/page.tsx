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

    const header = <span className="text-center">
        <span className="ml-2 mr-2 inline-flex grow-0 items-center gap-1">
        <span className="text-primary-light-4">Superads</span>
        <div
            className="text-sm px-2 py-1 inline-block border text-primary-light-6 border-primary-light-6 rounded-xl bg-primary-light-2">beta</div>
        </span>
        <br/>
        Join workspace {data?.workspace.name}
        </span>

    function onSuccess(result: ISignUpResult | undefined) {
        if (result?.userConfirmed) {
            navigate.replace(nextUrl)
        } else {
            navigate.replace(`/confirm?next=${encodeURIComponent(nextUrl)}&email=${encodeURIComponent(result!.user.getUsername())}`)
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
            <SignupForm onSuccess={onSuccess} defaultValues={{email: data!.email}} nextUrl={nextUrl}/>
        </AuthenticationLayout>

    )
}

