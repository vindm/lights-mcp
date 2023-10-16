'use client'
import {Controller, FieldValues, useForm} from "react-hook-form";
import {useWorkspace} from "../context/session/hooks/useWorkspace";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createWorkspace} from "#/src/api/workspace";
import {forwardRef, useCallback, useImperativeHandle} from "react";
import {classNames} from "../utils/classNames";
import {ExclamationCircleIcon} from "@heroicons/react/20/solid";
import {AdAccountListController} from "./CreateWorkspaceModal/AdAccountListController";
import Button from "./Button";

const cleanFormState = {name: "", adAccounts: [], website: ""}

interface CreateWorkspaceFormProps{
    onSuccess: ()=>void
}
export const CreateWorkspaceForm = forwardRef((props: CreateWorkspaceFormProps, ref)=> {
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting}
    } = useForm();

    useImperativeHandle(ref, () => ({
        reset() {
            reset(cleanFormState)
        }
    }));

    const setWorkspace = useWorkspace()[1]
    const queryClient = useQueryClient()
    const createWorkspaceMutation = useMutation({
        mutationFn: createWorkspace,
        onSuccess: (workspace) => {
            queryClient.invalidateQueries({queryKey: ['getWorkspaces']})
            setWorkspace(workspace)
            if (props.onSuccess) {
                props.onSuccess()
            }
        }
    })

    const formHandler = useCallback((form: FieldValues) => {
        return createWorkspaceMutation.mutateAsync(form)
    }, [createWorkspaceMutation])


    return <form onSubmit={handleSubmit(formHandler)}>
        <div className="sm:flex sm:items-start">
            <div className="mt-3 text-center sm:ml-4 w-full sm:mt-0 sm:text-left">
                <div className="">
                    <label htmlFor="name"
                           className="block mt-3 text-sm font-medium leading-6 text-gray-900">
                        Name:
                    </label>
                    <div className="relative mt-2 rounded-md shadow-sm">
                        <input
                            type="text"
                            id="name"
                            className={classNames("w-full rounded-md border-0 py-1.5 pr-10 ring-1 sm:leading-6", errors.name ? "text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm" : "ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm")}
                            placeholder="E.g. Coca Cola"
                            aria-invalid="true"
                            aria-describedby="email-error"
                            {...register("name", {required: true})}
                        />
                        {errors.name && <div
                            className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                            <ExclamationCircleIcon className="h-5 w-5 text-red-500"
                                                   aria-hidden="true"/>
                        </div>}
                    </div>
                    {errors.name &&
                        <p className="mt-2 text-sm text-red-600" id="email-error">
                            Please type in a workspace name
                        </p>}

                    <label htmlFor="name"
                           className="block mt-3 text-sm font-medium leading-6 text-gray-900">
                        Website:
                    </label>
                    <div className="relative mt-2 rounded-md shadow-sm">
                        <input
                            type="text"
                            id="website"
                            className={classNames("w-full rounded-md border-0 py-1.5 pr-10 ring-1 sm:leading-6", errors.name ? "text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm" : "ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm")}
                            placeholder="E.g. www.coca-cola.com"
                            aria-invalid="true"
                            aria-describedby="email-error"
                            {...register("website", {required: true})}
                        />
                        {errors.website && <div
                            className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                            <ExclamationCircleIcon className="h-5 w-5 text-red-500"
                                                   aria-hidden="true"/>
                        </div>}
                    </div>
                    {errors.website &&
                        <p className="mt-2 text-sm text-red-600" id="email-error">
                            Please type in a website
                        </p>}

                    <label htmlFor="adAccounts"
                           className="block mt-3 text-sm font-medium leading-6 text-gray-900">
                        Connect your ad accounts:
                    </label>
                    <div className="relative mt-2 rounded-md shadow-sm">
                        <Controller
                            name="adAccounts"
                            control={control}
                            render={({field}) => (
                                <AdAccountListController
                                    className={classNames("w-full rounded-md border-0 py-1.5 ring-1 sm:leading-6", errors.adAccounts ? "text-red-900 ring-inset ring-red-300 placeholder:text-red-300 focus:ring-2 focus:ring-inset focus:ring-red-500 sm:text-sm" : "ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm")}
                                    control={control}
                                    {...field}
                                />)}
                        />

                    </div>
                    {errors.adAccounts &&
                        <p className="mt-2 text-sm text-red-600" id="email-error">
                            Please connect with an ad account
                        </p>}

                </div>
            </div>
        </div>
        <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
            <Button type="submit" size="sm" color="primary" isLoading={isSubmitting}>
                {isSubmitting ? "Creating..." : "Create"}
            </Button>
        </div>
    </form>

})