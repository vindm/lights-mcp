"use client"
import {useRouter} from 'next/navigation'
import AuthenticationLayout from "../../../../components/AuthenticationLayout";
import {CognitoUser} from 'amazon-cognito-identity-js';
import {LoginForm} from "#/src/components/LoginForm";
import {useGetInvite} from "#/src/api/invite";

function Page(props) {

    const uuid = props.params.uuid
    const {data, isLoading, isSuccess} = useGetInvite(uuid)

    const navigate = useRouter()
    const nextUrl = `/invite/${uuid}`
    const onSuccess = (user: CognitoUser) => {
        if (user) {
            navigate.replace(nextUrl)
        }
    }

    const header = <span className="flex justify-center items-center gap-1">
        <span>Accept <span className="text-primary-light-4">Superads</span></span>
        <div
            className="text-sm px-2 py-1 inline-block border text-primary-light-6 border-primary-light-6 rounded-xl bg-primary-light-2">beta</div>
        invite and join {data?.workspace.name}
        </span>

    if (isLoading) {
        return (
            <AuthenticationLayout>
                Fetching invite...
            </AuthenticationLayout>
        )
    }

    return (
        <AuthenticationLayout header={header}>
            <LoginForm onSuccess={onSuccess} nextUrl={nextUrl}/>
        </AuthenticationLayout>

    )
}


export default Page



