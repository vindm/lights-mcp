'use client'
import {Menu, Transition} from "@headlessui/react";
import {Fragment, useCallback} from "react";
import {FaceSmileIcon} from "@heroicons/react/24/outline";
import data from '@emoji-mart/data'
import Picker from '@emoji-mart/react'
import {init} from 'emoji-mart'
import {Controller, FieldValues, useForm} from "react-hook-form";
import {useUpdateContentItemNameAndIconMutation,} from "#/src/api/contentItem";
import {ExclamationCircleIcon} from "@heroicons/react/20/solid";
import {classNames} from "../utils/classNames";
import {Modal} from "./Modal";
import Button from "./Button";
import {ContentItemTreeItem} from "../types/ContentItemTreeItem";

init({data})

interface EmojiPickerControllerProps {
  field: {
    value?: string;
    onChange: (value: string) => void;
  };
}
function EmojiPickerController(props: EmojiPickerControllerProps) {
    const {field} = props;
    const value = field.value
    const emojiValue = field.value && <em-emoji {...value} class="text-xl"/>

    return <Menu as="div" className="relative inline-block text-left">
        {({close}) => {
            const onChange = (v:any) => {
                field.onChange(v);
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

type ContentItemUpdateModalProps = {
    item: ContentItemTreeItem,
    onClose: () => void;
    onSubmit: (item: any, content: any) => void;
}
export function ContentItemUpdateModal(props: ContentItemUpdateModalProps) {

    const {
        register,
        control,
        handleSubmit,
        formState: {errors, isSubmitting}
    } = useForm({
        defaultValues: {id: props.item.index, name: props.item.data.name, icon: props.item.data.icon}
    });

    const updateName = useUpdateContentItemNameAndIconMutation(props.item.index)


    const formHandler = useCallback((form: FieldValues) => {
       return Promise.all([
           updateName.mutateAsync({name: form.name, icon: JSON.stringify(form.icon)}),
       ]).then(it=>{
           props.onClose()
           if (props.onSubmit) {
               props.onSubmit(props.item, {name: form.name, icon: form.icon})
           }
       })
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
                    <Button size={"md"} color="primary" type="submit" wFull
                            isLoading={isSubmitting}>{isSubmitting ? "Saving..." : "Save"}</Button>
                </div>
            </form>
        </Modal>
    )
}
