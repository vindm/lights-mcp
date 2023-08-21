import {useCallback} from "react";
import { useForm} from "react-hook-form";
import {useMutation} from "@tanstack/react-query";
import {updateContentItemNameApi, useDeleteContentItemMutation} from "../api/contentItem.tsx";
import {Modal} from "./Modal.tsx";
import Button from "./Button.tsx";


interface ContentItemDeleteModalProps {
    item: {
        index: string;
        name: string;
        icon: any;
    };
    onClose: () => void;
    onSubmit: (item: any) => void;
}
export function ContentItemDeleteModal(props: ContentItemDeleteModalProps) {

    console.log("PR", props);
    const {
        handleSubmit,
        formState: {errors, isSubmitting}
    } = useForm({
        defaultValues: {id: props.item.index}
    });

    const deleteItem = useDeleteContentItemMutation()

    const formHandler = useCallback((form: any) => {
        console.log(form);
         deleteItem.mutateAsync(props.item.index).then(()=>{
             props.onClose();
         })
    }, [props.item])


    return (
        <Modal show={true} onClose={props.onClose}>
            <form onSubmit={handleSubmit(formHandler)}>
                <div className="sm:flex sm:items-start w-full">
                    <div className="w-full text-sm">
                        Are you sure you want to delete this item?


                    </div>
                </div>
                <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse gap-2">
                    <Button color="primary" size="md" type="submit" isLoading={isSubmitting}>Delete</Button>
                    <Button color="default" size="md" type="button" onClick={props.onClose}>Cancel</Button>

                </div>
            </form>
        </Modal>
    )
}

