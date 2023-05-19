import {Fragment, useCallback, useEffect, useRef, useState} from 'react'
import {Dialog, Transition} from '@headlessui/react'
import {ExclamationTriangleIcon, HomeIcon, UserCircleIcon, UsersIcon, XMarkIcon} from '@heroicons/react/24/outline'
import {ExclamationCircleIcon} from "@heroicons/react/20/solid";
import {Controller, useForm} from "react-hook-form";
import metaIcon from "../../assets/meta.svg";
import tiktokIcon from "../../assets/tiktok.svg";
import {ConnectWithFacebookModal} from "./ConnectWithFacebookModal.tsx";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createWorkspace} from "../../api/workspace.tsx";
import {useWorkspace} from "../../context/SessionContext.tsx";

const cleanFormState = {name: "", adAccounts: []}
export default function CreateWorkspaceModal(props) {

    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting, isSubmitted,}
    } = useForm();


    const [workspace, setWorkspace] = useWorkspace()
    const queryClient = useQueryClient()
    const createWorkspaceMutation = useMutation({
        mutationFn: createWorkspace,
        onSuccess: (workspace) => {
            props.setOpen(false)
            queryClient.invalidateQueries({ queryKey: ['getWorkspaces'] })
            setWorkspace(workspace)
        }
    })

    const formHandler = useCallback((form) => {
        console.log("FORM",form)
        return createWorkspaceMutation.mutateAsync(form)
    }, [createWorkspaceMutation])


    useEffect(() => {
        reset(cleanFormState)
    }, [props.show])

    return (
        <Transition.Root show={props.show} as={Fragment}>
            <Dialog as="div" className="relative z-20" onClose={() => props.setOpen(false)}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"/>
                </Transition.Child>


                <div className="fixed inset-0 z-20 overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                            enterTo="opacity-100 translate-y-0 sm:scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                        >
                            <Dialog.Panel
                                className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                                <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
                                    <button
                                        type="button"
                                        className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                        onClick={() => props.setOpen(false)}
                                    >
                                        <span className="sr-only">Close</span>
                                        <XMarkIcon className="h-6 w-6" aria-hidden="true"/>
                                    </button>
                                </div>
                                <form onSubmit={handleSubmit(formHandler)}>
                                    <div className="sm:flex sm:items-start">
                                        <div
                                            className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center bg-green-100 rounded-full sm:mx-0 sm:h-10 sm:w-10">
                                            <UsersIcon className="h-6 w-6 text-green-600" aria-hidden="true"/>
                                        </div>
                                        <div className="mt-3 text-center sm:ml-4 w-full sm:mt-0 sm:text-left">
                                            <Dialog.Title as="h3"
                                                          className="text-base font-semibold leading-6 text-gray-900">
                                                Create workspace
                                            </Dialog.Title>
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

                                                <label htmlFor="adAccounts"
                                                       className="block mt-3 text-sm font-medium leading-6 text-gray-900">
                                                    Connect your ad accounts:
                                                </label>
                                                <div className="relative mt-2 rounded-md shadow-sm">
                                                    <Controller
                                                        name="adAccounts"
                                                        control={control}
                                                        render={({field}) => (
                                                            <AdAccountList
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
                                        <button
                                            type="submit"
                                            className="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-800 sm:ml-3 sm:w-auto"
                                        >
                                            Create
                                        </button>
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition.Root>
    )
}


function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}


type Platform = "FACEBOOK" | "TIKTOK"
type AdModals = Map<Platform, boolean>
type AdAccessToken= Map<Platform, string>

function AdAccountList(props) {

    console.log(props)
    const [adModals, setAdModals] = useState<AdModals>(new Map())
    const setAdModal = (key: Platform, value:boolean) => setAdModals(prev => prev.set(key, value))
    const [accessTokens, setAccessTokens] = useState<AdAccessToken>(new Map())
    const setAccessToken= (key: Platform, value:string) => setAccessTokens(prev => prev.set(key, value))


    const fbLogin = useCallback((e) => {
        e.preventDefault()
        FB.login(function (response) {
            console.log(response)
            if (response.status === 'connected') {
                setAdModal("FACEBOOK", true)
                setAccessToken("FACEBOOK", response.authResponse.accessToken)
                console.log('Logged in.');
            } else {
                console.log('Not logged in.');
            }
        }, {config_id: "6829127700436591"});
    }, [])

    const adAccounts = [
        {name: 'Meta', key: "FACEBOOK", icon: metaIcon, onClick: fbLogin},
        {name: 'Tiktok', key: "TIKTOK", icon: tiktokIcon, onClick: () => setAdModal("TIKTOK", true)},
    ]


    return (
        <>
            {adModals.get(  "FACEBOOK") &&
                <ConnectWithFacebookModal show={true}
                                          setOpen={(state:boolean) => setAdModal("FACEBOOK", state)}
                                          accessToken={accessTokens.get("FACEBOOK")}
                                          setAccessToken={(token:string) => setAccessToken("FACEBOOK", token)}
                                          control={props.control}
                />}
            <div className={classNames("flex flex-1 flex-col", props.className)} aria-label="Sidebar">
                <ul role="list" className="ml-1 w-full">
                    {adAccounts.map((item) => {
                        const connected = (props.value || []).findIndex(it => it.type == item.key) != -1;
                        return <li key={item.name}
                                   className={ classNames( "w-full",  connected && "bg-gray-200")}>
                            <button
                                type="button"
                                onClick={item.onClick}
                                className={classNames(
                                    item.current ? 'bg-gray-50 text-indigo-600' : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50',
                                    'group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold'
                                )}
                            >
                                <img
                                    src={item.icon}
                                    className={classNames(
                                        item.current ? 'text-indigo-600' : 'text-gray-400 group-hover:text-indigo-600',
                                        'h-6 w-6 shrink-0'
                                    )}
                                    aria-hidden="true"
                                />
                                {item.name}
                                {connected ? (
                                    <span
                                        className="ml-auto w-9 min-w-max whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 text-center text-xs font-medium leading-5 text-gray-600 ring-1 ring-inset ring-gray-200"
                                        aria-hidden="true"
                                    >
                                    Connected
                                    </span>
                                ) : null}
                            </button>
                        </li>
                    })}
                </ul>
            </div>
        </>
    )
}
