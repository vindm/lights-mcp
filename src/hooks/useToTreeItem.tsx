import {UseMutationResult} from "@tanstack/react-query";
import {ContentItemWithParentId} from "#/src/api/contentItem";
import {ContentItem} from "../types/ContentItem";
import {ContentItemTreeItem} from "../types/ContentItemTreeItem";
import {objectHash} from "../utils/objectHash";
import {useCallback} from "react";
import {usePathname} from "next/navigation";

interface UseToTreeItemProps{
    createContentItem:  UseMutationResult<ContentItemWithParentId, unknown, {isRoot?: boolean, isFolder: boolean, parentId?: string}>
    setOpenRenameModal: (v:ContentItemTreeItem)=>void
    setOpenDeleteModal: (v:ContentItemTreeItem)=>void
}
export function useToTreeItem(props: UseToTreeItemProps){
    const pathname = usePathname()
    return useCallback(function (item: ContentItem): ContentItemTreeItem {
        const val = {
            index: item.id,
            canMove: true,
            canRename: true,
            isFolder: item.isFolder,
            isRoot: item.isRoot,
            children: item.children,
            data: {
                icon: item.icon,
                name: item.name || "Untitled",
                current: `/report/${item.id}` == pathname
            }
        }
        const ret =  {
            ...val,
            hash: objectHash(val),
            actions: {
                addItem(isFolder: boolean) { props.createContentItem.mutateAsync({isFolder, parentId: val.index})},
                openRenameModal(){ props.setOpenRenameModal(ret as ContentItemTreeItem)},
                openDeleteModal () {props.setOpenDeleteModal(ret as ContentItemTreeItem)}
            }
        } as ContentItemTreeItem

        return ret;
    }, [props, pathname])
}