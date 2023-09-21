'use client'
import {Dialog, Transition} from "@headlessui/react";
import {Fragment} from "react";
import {XMarkIcon} from "@heroicons/react/24/outline";
import {Control, Controller, ControllerFieldState, ControllerRenderProps, FieldValues} from "react-hook-form";
import {useQuery} from "@tanstack/react-query";

declare let FB: any;

export interface FacebookAdAccount {
    accountId: string,
    accountStatus: string,
    age: number,
    amountSpent: number,
    business: string,
    businessName: string,
    name: string,
    type: string,
}

function fetchAdAccounts(): Promise<{ data: FacebookAdAccount[] }> {
    return new Promise((resolve, reject) => (
        FB.api("/me/adaccounts?fields=account_id,account_status,age,amount_spent,business,business_name,name",
            (response: any) => {
                console.log(response)
                if (response.error) {
                    reject(response.error)
                }
                resolve(response.data.map((data: any) => ({
                    accountId: data.account_id,
                    accountStatus: data.account_status,
                    age: data.age,
                    amountSpent: data.amount_spent,
                    business: data.business,
                    businessName: data.business_name,
                    name: data.name,
                    type: "META"
                })))
            }))
    )
}


interface ConnectWithFacebookModalProps {
    show: boolean,
    setOpen: (open: boolean) => void,
    control: Control,
    accessToken?: string,

}

export function ConnectWithFacebookModal(props: ConnectWithFacebookModalProps) {

    const {isLoading, isSuccess, data} = useQuery({
        queryKey: ["fetchFacebookPages"],
        queryFn: fetchAdAccounts
    })


    return <Transition.Root show={props.show} as={Fragment}>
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
                            <div className="sm:flex sm:items-start">
                                <div className="mt-3 text-center w-full sm:mt-0 sm:text-left">
                                    <Dialog.Title as="h3"
                                                  className="text-base font-semibold leading-6 text-gray-900">
                                        Connect with Facebook
                                    </Dialog.Title>
                                    <div className="">
                                        {isLoading && <div>Loading...</div>}
                                        {isSuccess && <Controller
                                            render={({
                                                         field,
                                                         fieldState,
                                                     }) => (
                                                <AdAccountsTable adAccounts={data}
                                                                 setOpen={props.setOpen}
                                                                 accessToken={props.accessToken}
                                                                 field={field}
                                                                 fieldState={fieldState}
                                                />
                                            )}
                                            name="adAccounts"
                                            control={props.control}
                                            rules={{validate: (value) => value?.length > 0 || "Please select at least one ad account"}}
                                        />}
                                    </div>
                                </div>
                            </div>
                        </Dialog.Panel>
                    </Transition.Child>
                </div>
            </div>
        </Dialog>
    </Transition.Root>
}

function insertOrReplaceItem<V>(list: V[], newItem: V, idMapper: (v: V) => any): V[] {
    const newList = [...list];
    const index = newList.findIndex(item => idMapper(item) === idMapper(newItem));

    if (index === -1) {
        // Item doesn't exist in the list, so insert it
        newList.push(newItem);
    } else {
        // Item already exists in the list, so replace it
        newList[index] = newItem;
    }
    return newList;
}


interface AdAccountsTableProps {
    adAccounts: FacebookAdAccount[],
    field: ControllerRenderProps<FieldValues, any>,
    fieldState: ControllerFieldState,
    accessToken?: string,
    setOpen: (open: boolean) => void
}
function AdAccountsTable(props: AdAccountsTableProps) {
    const {onChange, value /*, onBlur, name, ref*/} = props.field;
    //const {invalid, isTouched, isDirty, error} = props.fieldState;
    const onChangeHandler = (adAccount: FacebookAdAccount) => {
        return () => {
            onChange(insertOrReplaceItem(value || [], {
                ...adAccount,
                accessToken: props.accessToken
            }, (item: FacebookAdAccount) => item.type))
            props.setOpen(false)
        }
    }
    return <ul role="list" className="divide-y divide-gray-100">

        <table className="min-w-full divide-y divide-gray-300">
            <thead>
            <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-0">
                    Name
                </th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Id
                </th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-0">
                    <span className="sr-only">Edit</span>
                </th>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
            {(props.adAccounts || []).map((adAccount: FacebookAdAccount) => (
                <tr key={adAccount.accountId}>
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-0">
                        {adAccount.name}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{adAccount.accountId}</td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-0">
                        <button
                            type="button"
                            className="rounded bg-indigo-500 px-2 py-1 text-xs font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                            onClick={onChangeHandler(adAccount)}
                        >
                            Select
                        </button>
                    </td>
                </tr>
            ))}
            </tbody>
        </table>
    </ul>
}