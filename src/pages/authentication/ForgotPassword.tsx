import {useCallback, useState} from 'react'
import '../application/Application.css'
import AuthenticationLayout from "../../components/AuthenticationLayout.tsx";
import {FieldValues, useForm} from "react-hook-form";
import {useCreateAccount} from "../../context/session/hooks/useCreateAccount.tsx";
import {NavLink, useNavigate} from "react-router-dom";
import useAuthenticateUser from "../../context/session/hooks/useAuthenticateUser.tsx";
import {ArrowLeftIcon} from "@heroicons/react/20/solid";
import {
    ConfirmPasswordRequest, useCognitoConfirmPassword,
    useCognitoForgotPassword
} from "../../context/session/hooks/useCognitoForgotPassword.tsx";
import ConfirmUser from "./ConfirmUser.tsx";

export default function ForgotPassword() {
    const [screen, setScreen] = useState(0)
    const [email, setEmail] = useState<string|undefined>()
    const navigate = useNavigate()

    const onSubmitForgotPassword = useCallback((email) => {
        setEmail(email)
        setScreen(1)
    }, [])

    const onSubmitConfirmPassword = useCallback((data: {email: string, password: string})=>{
        navigate("/home")
    }, [])

    return (
        <AuthenticationLayout header="Forgot password">
            {(screen === 0) && <ForgotPasswordForm onSubmit={onSubmitForgotPassword}/>}
            {(screen === 1) && <ConfirmPasswordForm email={email} onSubmit={onSubmitConfirmPassword}/>}



        </AuthenticationLayout>

    )
}

function ForgotPasswordForm(props) {
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting, isSubmitted,}
    } = useForm();

    const forgotPassword = useCognitoForgotPassword()
    const onSubmit = useCallback(async (data: FieldValues) => {
        await forgotPassword(data.email);
        props.onSubmit(data.email);
    }, [])

    return <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <NavLink to="/login" className="flex items-center text-indigo-600 text-sm"><ArrowLeftIcon
            className="h-4 w-4 text-indigo-600" aria-hidden="true"/> Back to login</NavLink>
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
            <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
                Forgot password
            </button>
        </div>
    </form>


}

function ConfirmPasswordForm(props) {
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting, isSubmitted,}
    } = useForm();

    const confirmPassword = useCognitoConfirmPassword()
    const authenticateUser = useAuthenticateUser()
    const onSubmit = useCallback(async (data: FieldValues) => {
        await confirmPassword({username: props.email, code: data.code, newPassword: data.password})
        await authenticateUser({username: props.email, password: data.password})
        props.onSubmit();
    }, [props.email])

    return <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <NavLink to="/login" className="flex items-center text-indigo-600 text-sm"><ArrowLeftIcon
            className="h-4 w-4 text-indigo-600" aria-hidden="true"/> Back to login</NavLink>
        <div>
            <label htmlFor="code" className="block text-sm font-medium leading-6 text-gray-900">
                Code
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

        <div>
            <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
                Forgot password
            </button>
        </div>
    </form>


}


