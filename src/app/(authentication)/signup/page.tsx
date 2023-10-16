"use client"
import AuthenticationLayout from "../../../components/AuthenticationLayout";
import Link from "next/link"
import {useRouter} from "next/navigation"
import {ISignUpResult} from "amazon-cognito-identity-js";
import {SignupForm} from "#/src/components/SignupForm";

export default function Page() {

    const bottomText = <>Already a member?{' '}
        <Link href="/login" className="font-semibold leading-6 text-primary-4 hover:text-primary-5">
            Sign in here
        </Link></>

    const navigate = useRouter()

    function onSuccess(result: ISignUpResult | undefined) {
        if (result?.userConfirmed) {
            navigate.replace('/')
        } else {
            navigate.replace('/confirm')
        }
    }

    return (
        <AuthenticationLayout bottomText={bottomText} header="Create a Superside Ads account">
            <SignupForm onSuccess={onSuccess}/>
        </AuthenticationLayout>

    )
}
