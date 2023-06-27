import {Menu, Transition} from "@headlessui/react";
import {Fragment, useCallback} from "react";
import {FaceSmileIcon} from "@heroicons/react/24/outline";
import data from '@emoji-mart/data'
import Picker from '@emoji-mart/react'
import {init} from 'emoji-mart'
import {Controller, useForm} from "react-hook-form";
import {useMutation} from "@tanstack/react-query";
import {updateContentItemNameApi} from "../api/contentItem.tsx";
import {ExclamationCircleIcon} from "@heroicons/react/20/solid";
import {classNames} from "../utils/classNames.tsx";
import {Modal} from "./Modal.tsx";

init({data})

function EmojiPickerController({field}) {
    const value = field.value && JSON.parse(field.value)
    const emojiValue = field.value && <em-emoji {...value} class="text-xl"/>

    return <Menu as="div" className="relative inline-block text-left">
        {({close}) => {
            const onChange = v => {
                field.onChange(JSON.stringify(v));
                close();
            }
            return <>
                <div>
                    <Menu.Button
                        className="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm font-semibold leading-6 text-gray-700 hover:bg-gray-50 hover:text-indigo-600">
                        {emojiValue || <FaceSmileIcon className="w-6 h-6 text-gray-400"/>}
                    </Menu.Button>
                </div>

                <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                >
                    <Menu.Items
                        className="absolute top-0 transform divide-y divide-gray-100  left-0 z-10 mt-2 w-56 origin-bottom-left rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <Picker data={data} onEmojiSelect={onChange} theme="light"/>
                    </Menu.Items>
                </Transition>
            </>

        }}

    </Menu>

}

export function ContentItemUpdateModal(props) {

    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: {errors, isSubmitting, isSubmitted,}
    } = useForm({
        defaultValues: {id: props.item.index, name: props.item.name, icon: JSON.stringify(props.item.icon)}
    });

    const updateName = useMutation({
        mutationFn: (form: any) => updateContentItemNameApi(form.id, form),
        onSuccess: (content) => {

            props.onClose()
            props.onSubmit(props.item, {name: content.name, icon: content.icon})
            //update content
        }
    })

    const formHandler = useCallback((form) => {
        return updateName.mutate(form)
    }, [])


    return (
        <Modal show={true} onClose={props.onClose}>
            <form onSubmit={handleSubmit(formHandler)}>
                <div className="sm:flex sm:items-start w-full">
                    <div className="w-full">
                        <input type="hidden" {...register("id")}/>
                        <label htmlFor="icon"
                               className="block mt-3 text-sm font-medium leading-6 text-gray-900">
                            Icon:
                        </label>
                        <div className="">
                            <Controller name="icon"
                                        control={control}
                                        render={props => <EmojiPickerController {...props}/>}
                            />
                        </div>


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
                                Please type in a name
                            </p>}

                    </div>
                </div>
                <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                    <button
                        type="submit"
                        className="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-800 sm:ml-3 sm:w-auto"
                    >
                        Save
                    </button>
                </div>
            </form>
        </Modal>
    )
}
