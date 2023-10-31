import {useCreateAccount} from "#/src/context/session/hooks/useCreateAccount";
import CreateAccountRequest from "#/src/context/session/types/CreateAccountRequest";
import Button from "#/src/components/Button";
import facebook from "#/src/assets/facebook.png";
import {AlertComponent} from "#/src/components/AlertComponent";
import {ISignUpResult} from "amazon-cognito-identity-js";
import {FieldValues, useForm} from "react-hook-form";
import {useCallback} from "react";
import {Auth} from "aws-amplify";

interface SignupFormProps {
    nextUrl?: string
    defaultValues?: { email: string }
    onSuccess(result: ISignUpResult | undefined): void
}

export function SignupForm(props: SignupFormProps) {
    const createAccount = useCreateAccount()
    const {
        register,
        handleSubmit,
        setError,
        formState: {errors, isSubmitting}
    } = useForm({
        defaultValues: props.defaultValues
    });
    const onSubmit = useCallback(async (data: FieldValues) => {
        try {
            const result = await createAccount(data as CreateAccountRequest);
            props.onSuccess(result)

        } catch (e: any) {
            console.error(e);
            setError("root.apiError", {message: e.message})
        }

    }, [])

    return <div>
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
                <span className="text-sm font-semibold leading-6 text-gray-800">Sign up with Facebook</span>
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
                    Email
                </label>
                <div className="mt-2">
                    <input
                        id="email"
                        type="email"
                        {...register("email", {
                            required: true,
                            pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
                        })} // register() is a function from the useForm hook
                        autoComplete="email"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />
                </div>
                {errors.email?.type == "required" && <div className="text-sm mt-1">Email is required</div>}
                {errors.email?.type == "pattern" && <div className="text-sm mt-1">Not an email</div>}
            </div>
            <div>
                <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
                    Name
                </label>
                <div className="mt-2">
                    <input
                        id="name"
                        {...register("name", {
                            required: true,
                            pattern: /^[^\s]+(\s[^\s]+){1,}$/
                        })} // register() is a function from the useForm hook
                        type="text"
                        autoComplete="name"
                        className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />
                </div>
                {errors.name && <div className="text-sm mt-1">Require first and last name</div>}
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
                {errors.password?.type == "required" && <div className="text-sm mt-1">Password is required</div>}
                {errors.password?.type == "minLength" && <div className="text-sm mt-1">Min length is 8</div>}
            </div>
            {errors?.root?.apiError && <AlertComponent>{errors?.root?.apiError?.message?.toString()}</AlertComponent>}
            <div>
                <Button size="md" color="primary" type="submit" isLoading={isSubmitting} wFull>
                    {isSubmitting ? "Creating..." : "Create account"}
                </Button>
            </div>
        </form>


    </div>
}