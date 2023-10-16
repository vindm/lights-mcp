"use client"
import Link from 'next/link'
import {useRouter} from 'next/navigation'
import AuthenticationLayout from "../../../components/AuthenticationLayout";
import {CognitoUser} from 'amazon-cognito-identity-js';
import {LoginForm} from "#/src/components/LoginForm";

function Page() {

    const navigate = useRouter()
    const onSuccess = (user: CognitoUser) => {
        if (user) {
            navigate.replace('/')
        }
    }


    const bottomText = <>Not a member?{' '}
        <Link href="/signup" className="font-semibold leading-6 text-primary-4 hover:text-primary-5">
            Start a free account here
        </Link></>



    return (
        <AuthenticationLayout bottomText={bottomText} header="Page to Superside Ads v0.1">
            <LoginForm onSuccess={onSuccess}/>
        </AuthenticationLayout>

    )
}


export default Page
