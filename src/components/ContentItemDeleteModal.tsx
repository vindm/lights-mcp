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



export function ContentItemDeleteModal(props) {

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
            props.onSubmit(props.item)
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
                        Are you sure you want to delete this item?


                    </div>
                </div>
                <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                    <button
                        type="submit"
                        className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-800 sm:ml-3 sm:w-auto"
                    >
                        Yes
                    </button>
                    <button
                        type="submit"
                        className="inline-flex w-full justify-center rounded-md  px-3 py-2 text-sm font-semibold text-gray shadow-sm hover:bg-gray-100 sm:ml-3 sm:w-auto"
                    >
                        No
                    </button>

                </div>
            </form>
        </Modal>
    )
}
