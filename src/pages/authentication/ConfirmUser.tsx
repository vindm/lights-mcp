import {useCallback, useState} from 'react'
import '../application/Application.css'
import AuthenticationLayout from "../../components/AuthenticationLayout.tsx";
import {useForm} from "react-hook-form";
import {useCreateAccount} from "../../context/session/hooks/useCreateAccount.tsx";
import {useNavigate} from "react-router-dom";
import useCognitoConfirmUser from "../../context/session/hooks/useCognitoConfirmUser.tsx";

export default function ConfirmUser() {

    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting, isSubmitted,}
    } = useForm();




    const confirmUser = useCognitoConfirmUser()
    const navigate = useNavigate()
    const onSubmit = useCallback(async (data) => {
        const result = await confirmUser(data.code);
        navigate('/home')

    },[confirmUser])

    return (
        <AuthenticationLayout header="Confirm your email">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>

                <div>
                    <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900">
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
                    {errors.code && <div className="text-sm mt-1">Required</div>}
                </div>
                <div>
                    <button
                        type="submit"
                        className="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold leading-6 text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                    >
                        Continue
                    </button>
                </div>
            </form>
        </AuthenticationLayout>

    )
}

const SignupForm = (props) => {


}