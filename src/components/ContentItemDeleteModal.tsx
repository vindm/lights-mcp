import {useCallback} from "react";
import { useForm} from "react-hook-form";
import {useMutation} from "@tanstack/react-query";
import {updateContentItemNameApi} from "../api/contentItem.tsx";
import {Modal} from "./Modal.tsx";


interface ContentItemDeleteModalProps {
    item: {
        index: number;
        name: string;
        icon: any;
    };
    onClose: () => void;
    onSubmit: (item: any) => void;
}
export function ContentItemDeleteModal(props: ContentItemDeleteModalProps) {

    const {
        handleSubmit,
        formState: {errors, isSubmitting, isSubmitted,}
    } = useForm({
        defaultValues: {id: props.item.index, name: props.item.name, icon: JSON.stringify(props.item.icon)}
    });

    const updateName = useMutation({
        mutationFn: (form: any) => updateContentItemNameApi(form.id, form),
        onSuccess: (content) => {
            props.onClose()
            props.onSubmit(content)
        }
    })

    const formHandler = useCallback((form: any) => {
         updateName.mutateAsync(form).then(v=>{
             console.log("V", v);
         })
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

