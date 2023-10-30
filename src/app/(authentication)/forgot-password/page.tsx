"use client"
import {useCallback, useState} from 'react'
import AuthenticationLayout from "../../../components/AuthenticationLayout";
import {FieldValues, useForm} from "react-hook-form";
import Link from "next/link"
import {useRouter} from "next/navigation"
import {ArrowLeftIcon} from "@heroicons/react/20/solid";
import Button from "../../../components/Button";
import {AlertComponent} from "../../../components/AlertComponent";
import {Auth} from "aws-amplify";
import {useSetCognitoUser} from "#/src/context/session/hooks/useSetCognitoUser";
import {useSetCognitoSession} from "#/src/context/session/hooks/useSetCognitoSession";

export default function Page() {
    const [screen, setScreen] = useState(0)
    const [email, setEmail] = useState<string | undefined>()
    const navigate = useRouter()

    const onSubmitForgotPassword = useCallback((email: string) => {
        setEmail(email)
        setScreen(1)
    }, [])

    const onSubmitConfirmPassword = useCallback(() => {
        navigate.push("/login")
    }, [])

    return (
        <AuthenticationLayout header="Forgot password">
            {(screen === 0) && <ForgotPasswordForm onSubmit={onSubmitForgotPassword}/>}
            {(screen === 1) && <ConfirmPasswordForm email={email!} onSubmit={onSubmitConfirmPassword}/>}


        </AuthenticationLayout>

    )
}

interface ForgotPasswordFormProps {
    onSubmit: (email: string) => void;
}

function ForgotPasswordForm(props: ForgotPasswordFormProps) {
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors, isSubmitting}
    } = useForm();

    const onSubmit = useCallback(async (data: FieldValues) => {
        try {
            await Auth.forgotPassword(data.email)
            props.onSubmit(data.email);
        } catch (e: any) {
            setError("root.apiError", {message: e.message})
        }
    }, [])

    return <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Link href="/login" className="flex items-center text-primary-4 text-sm"><ArrowLeftIcon
            className="h-4 w-4 text-primary-4 hover:text-primary-5" aria-hidden="true"/> Back to login</Link>
        <div>
            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900">
                Email address
            </label>
            <div className="mt-2">
                <input
                    id="email"
                    {...register("email", {required: true})} // register() is a function from the useForm hook
                    type="email"
                    autoComplete="email"
                    required
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
            </div>
        </div>
        {errors.root?.apiError && <AlertComponent>{errors?.root?.apiError?.message?.toString()}</AlertComponent>}
        <div>
            <Button size="md" color="primary" type="submit" isLoading={isSubmitting} wFull>
                {isSubmitting ? "Submitting..." : "Forgot password"}
            </Button>
        </div>
    </form>


}

interface ConfirmPasswordFormProps {
    email: string;
    onSubmit: () => void;
}

function ConfirmPasswordForm(props: ConfirmPasswordFormProps) {
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors, isSubmitting}
    } = useForm();
    const setCognitoUser = useSetCognitoUser()
    const setSession = useSetCognitoSession()

    const onSubmit = useCallback(async (data: FieldValues) => {
        try {
            await Auth.forgotPasswordSubmit(props.email, data.code, data.password)
            const user = await Auth.signIn(props.email, data.password)
            setCognitoUser(user);
            setSession(await Auth.currentSession())

            props.onSubmit();
        } catch (e: any) {
            setError("root.apiError", {message: e.message})
        }
    }, [props.email])

    return <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <Link href="/login" className="flex items-center text-indigo-600 text-sm"><ArrowLeftIcon
            className="h-4 w-4 text-indigo-600" aria-hidden="true"/> Back to login</Link>
        <div>
            <div className="text-sm text-gray-900 mb-2"> Email: {props.email}</div>
            <label htmlFor="code" className="block text-sm font-medium leading-6 text-gray-900">
                Code (<a className="text-primary-4 text-sm" onClick={() => Auth.forgotPassword(props.email)}>Request new
                code</a>)
            </label>
            <div className="mt-2">
                <input
                    id="code"
                    {...register("code", {required: true})} // register() is a function from the useForm hook
                    type="text"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
            </div>
        </div>
        <div>
            <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                New password
            </label>
            <div className="mt-2">
                <input
                    id="password"
                    {...register("password", {required: true})} // register() is a function from the useForm hook
                    type="password"
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
            </div>
        </div>
        {errors.root?.apiError && <AlertComponent>{errors?.root?.apiError?.message?.toString()}</AlertComponent>}

        <div>
            <Button size="md" color="primary" type="submit" isLoading={isSubmitting} wFull>
                {isSubmitting ? "Resetting..." : "Reset password"}
            </Button>
        </div>
    </form>


}


