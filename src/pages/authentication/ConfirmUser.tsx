import {useCallback} from 'react'
import '../application/Application.css'
import AuthenticationLayout from "../../components/AuthenticationLayout.tsx";
import {FieldValues, useForm} from "react-hook-form";
import {useNavigate} from "react-router-dom";
import useCognitoConfirmUser from "../../context/session/hooks/useCognitoConfirmUser.tsx";
import {AlertComponent} from "../../components/AlertComponent.tsx";
import Button from "../../components/Button.tsx";

export default function ConfirmUser() {

    const {
        register,
        handleSubmit,
        setError,
        formState: {errors, isSubmitting}
    } = useForm();


    const confirmUser = useCognitoConfirmUser()
    const navigate = useNavigate()
    const onSubmit = useCallback(async (data: FieldValues ) => {
        try {
            await confirmUser(data.code);
            navigate('/home')
        }catch(e:any){
            setError("root.apiError", e)
        }
    }, [confirmUser])

    return (
        <AuthenticationLayout header="Confirm your email">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                You just received an code on email.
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
                {errors.root?.apiError && <AlertComponent>{errors?.root?.apiError?.message?.toString()}</AlertComponent>}
                <div>
                    <div>
                        <Button size="md" color="primary" type="submit" isLoading={isSubmitting} wFull>
                            {isSubmitting ? "Submitting..." : "Submit"}
                        </Button>
                    </div>
                </div>
            </form>
        </AuthenticationLayout>

    )
}

