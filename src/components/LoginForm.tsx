import {useSetCognitoUser} from "#/src/context/session/hooks/useSetCognitoUser";
import {useSetCognitoSession} from "#/src/context/session/hooks/useSetCognitoSession";
import Button from "#/src/components/Button";
import facebook from "#/src/assets/facebook.png";
import {AlertComponent} from "#/src/components/AlertComponent";
import {CognitoUser} from "amazon-cognito-identity-js";
import {useForm} from "react-hook-form";
import {useCallback} from "react";
import {Auth} from "aws-amplify";
import Link from "next/link";
import {useRouter} from "next/navigation";

interface LoginFormProps {
    nextUrl?: string
    defaultValues?: { email: string }
    onSuccess(cognitoUser: CognitoUser): void
}

export function LoginForm(props: LoginFormProps) {
    const setCognitoUser = useSetCognitoUser()
    const setSession = useSetCognitoSession()
    const navigate = useRouter()
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors, isSubmitting}
    } = useForm({defaultValues: props.defaultValues}
    );
    const onSubmit = useCallback(async (data: any) => {
        try {
            const user = await Auth.signIn({
                username: data.email,
                password: data.password
            })
            setCognitoUser(user);
            setSession(await Auth.currentSession())
        } catch (e: any) {
            if (e.code == "UserNotConfirmedException") {
                // redirect to confirm
                navigate.push(`/confirm?next=${encodeURIComponent(props.nextUrl) || "/"}&email=${encodeURIComponent(data.email)}&resend=1`)
            } else {
                setError("root.apiError", {message: e.message})
            }
        }

    }, [])
    return <>
        <div className="">
            <Button
                color="default"
                wFull
                className="flex justify-center"
                onClick={() => {
                    Auth.federatedSignIn({provider: 'Facebook', customState: JSON.stringify({nextUrl: props.nextUrl})})
                }}
            >
                <img src={facebook.src} className="w-4 h-4"/>
                <span className="text-sm font-semibold leading-6 text-gray-800">Sign in with Facebook</span>
            </Button>
        </div>
        <div className="relative mt-5 mb-5">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-gray-200"/>
            </div>
            <div className="relative flex justify-center text-sm font-medium leading-6">
                <span className="bg-white px-6 text-gray-900">Or continue with</span>
            </div>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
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


            <div>
                <label htmlFor="password" className="block text-sm font-medium leading-6 text-gray-900">
                    Password
                </label>
                <div className="mt-2">
                    <input
                        id="password"
                        type="password"
                        {...register("password", {
                            required: true,
                            minLength: 8
                        })} // register() is a function from the useForm hook
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="text-sm leading-6">
                    <Link href="/forgot-password" className="font-semibold text-primary-4 hover:text-primary-5">
                        Forgot password?
                    </Link>
                </div>
            </div>
            {errors.root?.apiError && <AlertComponent>{errors?.root?.apiError?.message?.toString()}</AlertComponent>}

            <div>
                <Button size="md" color="primary" type="submit" isLoading={isSubmitting} wFull>
                    {isSubmitting ? "Signing in..." : "Sign in"}
                </Button>
            </div>
        </form>
    </>

}