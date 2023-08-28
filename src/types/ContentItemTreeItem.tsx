import {TreeItemIndex} from "react-complex-tree";

export interface ContentItemTreeItem {
    index: string,
    canMove: boolean,
    canRename: boolean,
    isFolder: boolean,
    isRoot: boolean,
    children: TreeItemIndex[],
    data: {
        icon: any,
        name: string,
        current: boolean
    },
    hash: number,
    actions: {
        [prop: string]: (...args: any[]) => any
    }
}