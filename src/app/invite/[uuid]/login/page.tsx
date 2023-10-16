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

    if (isLoading) {
        return (
            <AuthenticationLayout>
                Fetching invite...
            </AuthenticationLayout>
        )
    }

    return (
        <AuthenticationLayout header={`Log in to join ${data.workspace.name}`}>
            <LoginForm onSuccess={onSuccess} nextUrl={nextUrl}/>
        </AuthenticationLayout>

    )
}


export default Page



